import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import worker from "../cloudflare/worker.js";

test("a queued voucher and payment commit once, including stock and production changes", async (t) => {
  const database = new DatabaseSync(":memory:");
  t.after(() => database.close());
  for (const file of ["0001_app_state", "0002_entity_sync", "0003_unique_sale_voucher", "0004_staff_sessions", "0006_voucher_receipts"]) {
    database.exec(readFileSync(new URL(`../cloudflare/migrations/${file}.sql`, import.meta.url), "utf8"));
  }
  const insert = database.prepare("INSERT INTO app_entities VALUES (?, ?, 0, 10, 0, ?)");
  insert.run("staff", "staff-1", JSON.stringify({ id: "staff-1", name: "Cashier", role: "cashier_expense", password: "fixture" }));
  insert.run("stock", "S-1", JSON.stringify({ id: "stock-1", productCode: "S-1", itemType: "sku", quantityAvailable: 2 }));
  const db = {
    prepare(sql) {
      const statement = database.prepare(sql);
      const bound = (args) => ({
        first: async () => statement.get(...args),
        all: async () => ({ results: statement.all(...args) }),
        run: async () => statement.run(...args),
        execute: () => ({
          results: statement.all(...args),
          meta: { changes: database.prepare("SELECT changes() AS count").get().count },
        }),
      });
      return { ...bound([]), bind: (...args) => bound(args) };
    },
    async batch(statements) {
      database.exec("BEGIN");
      try {
        const result = statements.map((entry) => entry.execute());
        database.exec("COMMIT");
        return result;
      } catch (error) {
        database.exec("ROLLBACK");
        throw error;
      }
    },
  };
  const environment = { DB: db, STAFF_SESSION_AUTH: "true", DURABLE_VOUCHER_QUEUE: "true" };
  const origin = "https://staging.example.test";
  const post = (path, body, cookie = "") => worker.fetch(new Request(origin + path, {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json", Cookie: cookie },
    body: JSON.stringify(body),
  }), environment);
  const session = await post("/api/auth/login", { id: "staff-1", password: "fixture" });
  assert.equal(session.status, 200);
  const cookie = session.headers.get("Set-Cookie").split(";")[0];
  const payload = {
    voucherCommit: { baseCursor: 10, existing: false, revision: "rev-1" },
    patch: { arrays: {
      sales: { upserts: [{ id: "sale-1", voucherNumber: "V-1", syncRevision: "rev-1",
        items: [
          { id: "line-1", type: "sku_stock", stockId: "stock-1", quantity: 1, skuCostAtSale: 1000 },
          { id: "replaced-bouquet", quantity: 1, requiresCode: true },
          { id: "completed-bouquet", quantity: 1, requiresCode: true },
        ],
        payments: [{ id: "payment-1", amount: 5000 }] }] },
      stock: { upserts: [{ id: "stock-1", productCode: "S-1", itemType: "sku", quantityAvailable: 1 }] },
      productionOrders: { upserts: [{ id: "job-1", sourceSaleId: "sale-1", status: "new" }] },
    } },
  };
  const send = (request) => post("/api/sync", request, cookie);
  const overstock = structuredClone(payload);
  const originalLine = overstock.patch.arrays.sales.upserts[0].items[0];
  overstock.patch.arrays.sales.upserts[0].items = [
    { ...originalLine, quantity: 2 },
    { ...originalLine, id: "line-2", quantity: 2 },
  ];
  overstock.patch.arrays.stock.upserts[0].quantityAvailable = 0;
  assert.equal((await send(overstock)).status, 409);
  assert.equal(database.prepare("SELECT COUNT(*) AS count FROM voucher_save_receipts").get().count, 0);

  const first = await send(payload);
  assert.equal(first.status, 200, await first.clone().text());
  assert.deepEqual(await first.json(), { savedRevision: "rev-1", verifiedPaymentCount: 1 });
  const stock = () => database.prepare("SELECT json_extract(data,'$.quantityAvailable') AS qty FROM app_entities WHERE section='stock'").get().qty;
  assert.equal(stock(), 1);
  assert.equal(database.prepare("SELECT COUNT(*) AS count FROM app_entities WHERE section='productionOrders'").get().count, 1);

  // A changed receipt payload and a new voucher with stale stock must not modify any rows.
  const different = structuredClone(payload);
  different.patch.arrays.sales.upserts[0].payments[0].amount = 7000;
  assert.equal((await send(different)).status, 409);
  const stale = structuredClone(payload);
  stale.voucherCommit.revision = "rev-2";
  Object.assign(stale.patch.arrays.sales.upserts[0], { id: "sale-2", voucherNumber: "V-2", syncRevision: "rev-2" });
  stale.patch.arrays.productionOrders.upserts[0].sourceSaleId = "sale-2";
  assert.equal((await send(stale)).status, 409);
  assert.equal(stock(), 1);
  assert.equal(database.prepare("SELECT COUNT(*) AS count FROM app_entities WHERE section='sales'").get().count, 1);

  const version = database.prepare("SELECT version FROM sync_meta WHERE id=1").get().version;
  const replay = await send(payload);
  assert.deepEqual(await replay.json(), { savedRevision: "rev-1", verifiedPaymentCount: 1 });
  assert.equal(database.prepare("SELECT version FROM sync_meta WHERE id=1").get().version, version);
  assert.equal(database.prepare("SELECT COUNT(*) AS count FROM voucher_save_receipts").get().count, 1);

  const edit = structuredClone(payload);
  edit.voucherCommit = { baseCursor: version, existing: true, revision: "rev-3" };
  const editedSale = edit.patch.arrays.sales.upserts[0];
  editedSale.syncRevision = "rev-3";
  editedSale.items = editedSale.items.filter((item) => item.id === "line-1");
  editedSale.items.push({ ...editedSale.items[0], id: "line-2" });
  const deliveryLine = { id: "delivery", type: "manual", description: "Deli", quantity: 1, requiresCode: false };
  editedSale.items.push(deliveryLine,
    { ...deliveryLine, id: "done" },
    { ...deliveryLine, id: "making" },
    { ...deliveryLine, id: "other-voucher" },
    { ...deliveryLine, id: "linked" },
    { ...deliveryLine, id: "still-needed", requiresCode: true });
  const addOrder = (itemId, changes = {}) => {
    const order = {
      id: `prod-auto-${itemId}`, sourceSaleId: "sale-1", sourceSaleItemId: itemId,
      status: "new", ...changes,
    };
    insert.run("productionOrders", order.id, JSON.stringify(order));
    return order.id;
  };
  const removedOrder = addOrder("delivery");
  const replacedOrder = addOrder("replaced-bouquet", { status: "ready_for_code" });
  const keptOrders = [
    addOrder("done", { status: "done" }),
    addOrder("making", { status: "making" }),
    addOrder("other-voucher", { sourceSaleId: "sale-2" }),
    addOrder("linked", { assignedProductCode: "F123" }),
    addOrder("still-needed"),
    addOrder("delivery", { id: "manual-delivery-order" }),
    addOrder("completed-bouquet", { status: "done" }),
  ];
  const orderRow = database.prepare("SELECT deleted, updated_at FROM app_entities WHERE section = 'productionOrders' AND entity_key = ?");
  const updateOrderVersion = database.prepare("UPDATE app_entities SET updated_at = ? WHERE section = 'productionOrders' AND entity_key = ?");
  edit.patch.arrays.stock.upserts[0].quantityAvailable = 0;

  updateOrderVersion.run(version + 1, removedOrder);
  assert.equal((await send(edit)).status, 409);
  assert.equal(orderRow.get(removedOrder).deleted, 0);
  assert.equal(stock(), 1);
  updateOrderVersion.run(version, removedOrder);

  assert.equal((await send(edit)).status, 200);
  assert.equal(stock(), 0);
  const removal = orderRow.get(removedOrder);
  assert.equal(removal.deleted, 1);
  assert.equal(orderRow.get(replacedOrder).deleted, 1);
  const archived = database.prepare("SELECT data FROM app_entities WHERE section = 'productionOrders' AND entity_key = ?").get(replacedOrder);
  assert.equal(JSON.parse(archived.data).status, "ready_for_code");
  for (const id of keptOrders) assert.equal(orderRow.get(id).deleted, 0);
  const savedVoucher = JSON.parse(database.prepare("SELECT data FROM app_entities WHERE section = 'sales' AND entity_key = 'sale-1'").get().data);
  assert.deepEqual(savedVoucher.items.find((item) => item.id === "delivery"), deliveryLine);
  assert.deepEqual(savedVoucher.payments, editedSale.payments);
  assert.deepEqual(await (await send(edit)).json(), { savedRevision: "rev-3", verifiedPaymentCount: 1 });
  assert.equal(orderRow.get(removedOrder).updated_at, removal.updated_at);

  environment.LIVE_DEVICE_QUEUE_COMPAT = "true";
  environment.STAFF_EXPENSE_OWNERSHIP = "true";
  const legacySale = { id: "legacy-sale", voucherNumber: "V-Legacy", syncRevision: "legacy-revision",
    payments: [{ id: "p-legacy", amount: 5000 }], items: [] };
  insert.run("sales", legacySale.id, JSON.stringify(legacySale));
  const oldVoucher = {
    voucherCommit: { baseCursor: 0, existing: false, revision: legacySale.syncRevision },
    patch: { arrays: { sales: { upserts: [legacySale] } } },
  };
  assert.deepEqual(await (await send(oldVoucher)).json(), { savedRevision: "legacy-revision", verifiedPaymentCount: 1 });
  assert.equal(database.prepare("SELECT COUNT(*) AS count FROM voucher_save_receipts").get().count, 2);

  const expenseRecord = { id: "expense-1", expenseDate: "2026-12-26", description: "Fixture", amount: 5000 };
  const expense = {
    expenseWrite: true, baseCursor: 0,
    patch: { arrays: { expenses: { upserts: [expenseRecord] } } },
  };
  assert.equal((await (await send(expense)).json()).applied, 1);
  assert.equal((await (await send(expense)).json()).applied, 1);
  assert.equal(database.prepare("SELECT COUNT(*) AS count FROM app_entities WHERE section = 'expenses'").get().count, 1);
  const savedExpense = JSON.parse(database.prepare("SELECT data FROM app_entities WHERE section = 'expenses'").get().data);
  assert.equal(savedExpense.createdByStaffId, "staff-1");

  insert.run("staff", "production-1", JSON.stringify({ id: "production-1", name: "Production", role: "production", password: "fixture" }));
  const productionLogin = await post("/api/auth/login", { id: "production-1", password: "fixture" });
  assert.equal(productionLogin.status, 200);
  const productionCookie = productionLogin.headers.get("Set-Cookie").split(";")[0];
  const submitSku = (body) => post("/api/production-batch-sku", body, productionCookie);
  const readRecord = database.prepare("SELECT data FROM app_entities WHERE section = ? AND entity_key = ?");
  const readEntity = (section, id) => JSON.parse(readRecord.get(section, id).data);
  const seedBatch = (batchId, quantity) => {
    const items = Array.from({ length: quantity }, (_, index) => ({
      id: `${batchId}-${index}`, description: "Chocolate bouquet", type: "manual",
      requiresCode: true, quantity: 1, price: 2500, cost: 500, unitCost: 500,
    }));
    const sale = { id: batchId, voucherNumber: batchId, items, totalPrice: 2500 * quantity, productionCost: 500 * quantity,
      payments: [{ id: "kept-payment", amount: 1000, paymentDate: "2026-12-26" }] };
    insert.run("sales", sale.id, JSON.stringify(sale));
    for (const item of items) {
      const id = `prod-auto-${item.id}`;
      insert.run("productionOrders", id, JSON.stringify({ id, sourceSaleId: sale.id, productionBatchId: "original-line",
        sourceSaleItemId: item.id, status: "ready_for_code" }));
    }
    return sale;
  };
  const wholesale = seedBatch("wholesale", 10);
  const fromInventory = seedBatch("from-inventory", 2);
  const producedSku = { orderId: "prod-auto-wholesale-0", code: "choc-10", mode: "produce", unitCost: 800,
    create: true, category: "လက်ကား", description: "Chocolate SKU", productionDate: "2026-12-26" };
  assert.equal((await post("/api/production-batch-sku", producedSku)).status, 401);
  assert.equal((await submitSku({ ...producedSku, create: false, mode: "stock" })).status, 409);
  assert.equal(readEntity("productionOrders", "prod-auto-wholesale-0").status, "ready_for_code");
  const linked = await submitSku(producedSku);
  assert.equal(linked.status, 200, await linked.clone().text());
  assert.deepEqual(await linked.json(), { code: "CHOC-10", quantity: 10 });
  const sku = readEntity("stock", "CHOC-10");
  assert.equal(sku.quantityTotal, 10);
  assert.equal(sku.quantityAvailable, 0);
  assert.equal(sku.description, "Chocolate SKU");
  assert.equal(sku.salePrice, 2500);
  assert.equal(sku.skuStockChanges[0].quantity, 10);
  const linkedSale = readEntity("sales", wholesale.id);
  assert.equal(linkedSale.items.length, 1);
  assert.equal(linkedSale.items[0].quantity, 10);
  assert.equal(linkedSale.items[0].price, 25000);
  assert.ok(linkedSale.items.every((item) => item.stockId === sku.id && item.productCode === "CHOC-10" && item.skuCostAtSale === 800));
  assert.equal(linkedSale.productionCost, 8000);
  assert.equal(linkedSale.totalPrice, wholesale.totalPrice);
  assert.deepEqual(linkedSale.payments, wholesale.payments);
  for (const item of wholesale.items) {
    const order = readEntity("productionOrders", `prod-auto-${item.id}`);
    assert.equal(order.status, "done");
    assert.equal(order.linkedSaleItemId, linkedSale.items[0].id);
  }
  assert.deepEqual(await (await submitSku(producedSku)).json(), { code: "CHOC-10", quantity: 10 });
  assert.equal(readEntity("stock", "CHOC-10").quantityTotal, 10);
  assert.equal((await submitSku({ ...producedSku, code: "CHOC-OTHER" })).status, 409);

  insert.run("stock", "ON-HAND", JSON.stringify({ id: "sku-on-hand", productCode: "ON-HAND", itemType: "sku",
    quantityTotal: 8, quantityAvailable: 3, unitCost: 1100, skuAverageUnitCost: 1098 }));
  const stockRequest = { orderId: "prod-auto-from-inventory-0", code: "ON-HAND", mode: "stock" };
  assert.deepEqual(await (await submitSku(stockRequest)).json(), { code: "ON-HAND", quantity: 2 });
  assert.equal(readEntity("stock", "ON-HAND").quantityAvailable, 1);
  assert.equal(readEntity("stock", "ON-HAND").quantityTotal, 8);
  const stockSale = readEntity("sales", fromInventory.id);
  assert.equal(stockSale.items.length, 1);
  assert.equal(stockSale.items[0].quantity, 2);
  assert.equal(stockSale.productionCost, 2200);
  assert.equal(stockSale.items[0].skuInventoryUnitCostAtSale, 1098);
  assert.ok(stockSale.items.every((item) => item.productCode === "ON-HAND"));

  const producedForVoucher = seedBatch("produce-existing", 10);
  const reuseSkuRequest = { orderId: "prod-auto-produce-existing-0", code: "on-hand", mode: "produce" };
  assert.deepEqual(await (await submitSku(reuseSkuRequest)).json(), { code: "ON-HAND", quantity: 10 });
  const restockedSku = readEntity("stock", "ON-HAND");
  assert.equal(restockedSku.quantityTotal, 18);
  assert.equal(restockedSku.quantityAvailable, 1);
  assert.equal(restockedSku.unitCost, 1100);
  assert.deepEqual(restockedSku.skuStockChanges.map(({ quantity, value }) => ({ quantity, value })), [{ quantity: 10, value: 10980 }]);
  const producedSale = readEntity("sales", producedForVoucher.id);
  assert.equal(producedSale.items.length, 1);
  assert.equal(producedSale.items[0].quantity, 10);
  assert.equal(producedSale.items[0].unitPrice, 2500);
  assert.equal(producedSale.items[0].skuCostAtSale, 1100);
  assert.equal(producedSale.items[0].skuInventoryUnitCostAtSale, 1098);
  assert.equal(producedSale.productionCost, 11000);
  assert.deepEqual(producedSale.payments, producedForVoucher.payments);
  assert.deepEqual(await (await submitSku({ ...reuseSkuRequest, unitCost: 9999 })).json(), { code: "ON-HAND", quantity: 10 });
  assert.equal(readEntity("stock", "ON-HAND").quantityTotal, 18);

  const cursor = database.prepare("SELECT version FROM sync_meta WHERE id=1").get().version;
  const inventory = (code, available, unitCost = 10000) => ({
    id: `stock-${code}`, itemType: "sku", productCode: code, quantityTotal: 150,
    quantityAvailable: available, unitCost, inventoryLocation: "shop", status: available ? "available" : "sold",
  });
  const line = (id, code) => ({
    id, stockId: `stock-${code}`, productCode: code, type: "sku_stock", quantity: 20,
    price: 400000, skuCostAtSale: 10000, skuInventoryUnitCostAtSale: 10000,
  });
  const beforeSwap = { id: "swap", voucherNumber: "03781", items: [line("a", "OLD"), line("b", "SAME")],
    payments: [{ id: "already-paid", amount: 800000 }] };
  insert.run("sales", beforeSwap.id, JSON.stringify(beforeSwap));
  insert.run("stock", "OLD", JSON.stringify(inventory("OLD", 0)));
  insert.run("stock", "NEW", JSON.stringify(inventory("NEW", 69, 11000)));
  insert.run("stock", "SAME", JSON.stringify(inventory("SAME", 65)));
  const updateStock = database.prepare("UPDATE app_entities SET updated_at = ?, data = ? WHERE section = 'stock' AND entity_key = ?");
  updateStock.run(cursor + 1, JSON.stringify(inventory("NEW", 69, 11000)), "NEW");
  updateStock.run(cursor + 1, JSON.stringify(inventory("SAME", 65)), "SAME");
  const swap = {
    voucherCommit: { baseCursor: cursor, existing: true, revision: "swap-sku" },
    patch: { arrays: {
      sales: { upserts: [{ ...beforeSwap, items: [line("a", "NEW"), line("b", "SAME")], syncRevision: "swap-sku" }] },
      stock: { upserts: [inventory("OLD", 20), inventory("NEW", 19), inventory("SAME", 12)] },
    } },
  };
  assert.equal((await send(swap)).status, 409);
  assert.equal(readEntity("stock", "OLD").quantityAvailable, 0);
  assert.equal(readEntity("sales", "swap").items[0].productCode, "OLD");
  updateStock.run(cursor + 2, JSON.stringify(inventory("NEW", 69)), "NEW");
  const swapped = await send(swap);
  assert.equal(swapped.status, 200, await swapped.clone().text());
  assert.deepEqual(await swapped.json(), { savedRevision: "swap-sku", verifiedPaymentCount: 1 });
  assert.equal(readEntity("stock", "OLD").quantityAvailable, 20);
  assert.equal(readEntity("stock", "NEW").quantityAvailable, 49);
  assert.equal(readEntity("stock", "SAME").quantityAvailable, 65);
  assert.deepEqual(readEntity("sales", "swap").payments, beforeSwap.payments);
  assert.deepEqual(readEntity("sales", "swap").items.map((item) => item.productCode), ["NEW", "SAME"]);
  assert.deepEqual(await (await send(swap)).json(), { savedRevision: "swap-sku", verifiedPaymentCount: 1 });
  assert.equal(readEntity("stock", "NEW").quantityAvailable, 49);
});
