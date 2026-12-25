import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { savePurchase } from "../cloudflare/worker.js";

test("admin purchases receive coded SKU stock and record payments exactly once", async (t) => {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  db.exec(`
    CREATE TABLE sync_meta (id INTEGER PRIMARY KEY, version INTEGER);
    CREATE TABLE app_values (updated_at INTEGER);
    CREATE TABLE app_entities (section TEXT, entity_key TEXT, sort_order INTEGER, updated_at INTEGER,
      deleted INTEGER, data TEXT, PRIMARY KEY (section, entity_key));
  `);
  const insertStock = db.prepare("INSERT INTO app_entities VALUES ('stock', ?, 0, 1, 0, ?)");
  insertStock.run("SKU-1", JSON.stringify({ id: "stock-1", itemType: "sku", category: "Ribbon",
    quantityTotal: 12, quantityAvailable: 0, inventoryLocation: "pending", status: "sold", unitCost: 12000, salePrice: 35000 }));
  insertStock.run("SKU-2", JSON.stringify({ id: "stock-2", itemType: "sku", category: "Paper",
    quantityTotal: 15, quantityAvailable: 5, status: "available" }));
  const stock = (code = "SKU-1") => JSON.parse(db.prepare("SELECT data FROM app_entities WHERE section = 'stock' AND entity_key = ?").get(code).data);
  const env = { DB: {
    prepare(sql) {
      return { bind(...args) {
        const statement = db.prepare(sql);
        return {
          first: async () => statement.get(...args),
          all: async () => ({ results: statement.all(...args) }),
          run: () => {
            statement.all(...args);
            return { meta: db.prepare("SELECT changes() AS changes").get() };
          },
        };
      } };
    },
    batch: async (statements) => {
      db.exec("BEGIN");
      try {
        const results = statements.map((statement) => statement.run());
        db.exec("COMMIT");
        return results;
      } catch (error) {
        db.exec("ROLLBACK");
        throw error;
      }
    },
  } };
  const staff = { id: "staff-admin", name: "Admin", role: "admin" };
  const request = (input, role = "admin") => savePurchase(new Request("https://staging.example/api/purchases", {
    method: "POST", body: JSON.stringify(input),
  }), env, { ...staff, role });
  const material = { kind: "material", name: "Flowers", productCode: "SKU-2", quantity: 2.5, unit: "bunch", unitPrice: 20000 };
  const sku = { kind: "sku", name: "Ribbon", productCode: "sku-1", quantity: 2, unit: "roll", unitPrice: 25000 };
  const input = { action: "create", id: "purchase-1", date: "2026-12-20", supplier: "Supplier", invoice: "INV-1", items: [material, sku] };

  assert.equal((await request(input, "cashier")).status, 403);
  assert.equal((await request({ ...input, items: [material, { ...sku, productCode: "" }] })).status, 400);
  assert.equal((await request({ ...input, items: [sku, { ...sku, productCode: "Unknown" }], payment: { amount: 10000, channel: "cash" } })).status, 400);
  assert.equal((await request({ ...input, items: [{ ...sku, quantity: 1.5 }] })).status, 400);
  assert.equal(stock().quantityAvailable, 0);
  const { purchase } = await (await request(input)).json();
  assert.equal(purchase.total, 100000);
  assert.equal(purchase.items[0].productCode, "");
  assert.equal(purchase.items[1].productCode, "SKU-1");
  assert.equal(purchase.items[1].stockId, "stock-1");
  assert.deepEqual((await (await request(input)).json()).purchase, purchase);
  assert.deepEqual([stock().quantityTotal, stock().quantityAvailable, stock().status], [14, 2, "available"]);
  assert.deepEqual([stock().inventoryLocation, stock().unitCost, stock().latestPurchaseUnitCost, stock().salePrice],
    ["pending", 25000, 25000, 35000]);
  assert.equal(stock("SKU-2").quantityAvailable, 5);

  const payment = { action: "pay", id: input.id, paymentId: "payment-partial", date: "2026-12-22", channel: "kpay", amount: 60000 };
  assert.equal((await request({ ...payment, channel: "new_notes" })).status, 400);
  assert.equal((await request(payment)).status, 200);
  assert.equal((await request(payment)).status, 200);
  assert.equal((await request({ ...payment, paymentId: "payment-big", amount: 50000 })).status, 409);
  const responses = await Promise.all([
    request({ ...payment, paymentId: "payment-cash", channel: "cash", amount: 40000 }),
    request({ ...payment, paymentId: "payment-wave", channel: "wave", amount: 40000 }),
  ]);
  assert.deepEqual(responses.map((response) => response.status).sort(), [200, 409]);
  const rows = db.prepare("SELECT section, data FROM app_entities WHERE section <> 'stock'").all();
  assert.deepEqual(rows.map((row) => row.section), ["purchases"]);
  const saved = JSON.parse(rows[0].data);
  assert.equal(saved.payments.length, 2);
  assert.equal(saved.payments[0].channel, "kpay");
  assert.equal(saved.payments.reduce((sum, entry) => sum + entry.amount, 0), 100000);
  assert.equal(stock().quantityAvailable, 2);

  const paidInput = { ...input, id: "purchase-paid", payment: { amount: 100000, channel: "wave" } };
  assert.equal((await request({ ...paidInput, payment: { amount: 100001, channel: "wave" } })).status, 400);
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM app_entities WHERE section = 'purchases'").get().count, 1);
  const { purchase: paidPurchase } = await (await request(paidInput)).json();
  assert.equal(paidPurchase.payments.length, 1);
  assert.equal(paidPurchase.payments[0].amount, 100000);
  assert.equal(paidPurchase.payments[0].channel, "wave");
  assert.equal(paidPurchase.payments[0].date, paidInput.date);
  assert.deepEqual((await (await request(paidInput)).json()).purchase, paidPurchase);
  const { purchase: partlyPaid } = await (await request({
    ...input, id: "purchase-partly-paid", payment: { amount: 40000, channel: "cash" },
  })).json();
  assert.equal(partlyPaid.total - partlyPaid.payments[0].amount, 60000);
  const firstMore = { ...input, id: "purchase-more-1", items: [sku, { ...sku, quantity: 3, unitPrice: 30000 }] };
  const secondMore = { ...input, id: "purchase-more-2", items: [{ ...sku, quantity: 4 }] };
  const concurrent = await Promise.all([request(firstMore), request(firstMore), request(secondMore)]);
  assert.deepEqual(concurrent.map((response) => response.status), [200, 200, 200]);
  assert.deepEqual([stock().quantityTotal, stock().quantityAvailable, stock().purchaseReceivedQuantity], [27, 15, 15]);
  assert.equal(stock().unitCost, 26000);
  assert.equal(stock().productionCost, 26000);
  assert.ok([25000, 28000].includes(stock().latestPurchaseUnitCost));
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM app_entities WHERE section = 'expenses'").get().count, 0);
});
