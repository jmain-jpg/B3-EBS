import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { savePurchase } from "../cloudflare/worker.js";

test("admin purchases validate SKU codes and record payments once without creating expenses", async (t) => {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  db.exec(`
    CREATE TABLE sync_meta (id INTEGER PRIMARY KEY, version INTEGER);
    CREATE TABLE app_values (updated_at INTEGER);
    CREATE TABLE app_entities (section TEXT, entity_key TEXT, sort_order INTEGER, updated_at INTEGER,
      deleted INTEGER, data TEXT, PRIMARY KEY (section, entity_key));
  `);
  const env = { DB: {
    prepare(sql) {
      return { bind(...args) {
        const statement = db.prepare(sql);
        return {
          first: async () => statement.get(...args),
          run: () => {
            statement.all(...args);
            return { meta: db.prepare("SELECT changes() AS changes").get() };
          },
        };
      } };
    },
    batch: async (statements) => statements.map((statement) => statement.run()),
  } };
  const staff = { id: "staff-admin", name: "Admin", role: "admin" };
  const request = (input, role = "admin") => savePurchase(new Request("https://staging.example/api/purchases", {
    method: "POST", body: JSON.stringify(input),
  }), env, { ...staff, role });
  const material = { kind: "material", name: "Flowers", quantity: 2.5, unit: "bunch", unitPrice: 20000 };
  const sku = { kind: "sku", name: "Ribbon", productCode: "SKU-1", quantity: 2, unit: "roll", unitPrice: 25000 };
  const input = { action: "create", id: "purchase-1", date: "2026-12-20", supplier: "Supplier", invoice: "INV-1", items: [material, sku] };

  assert.equal((await request(input, "cashier")).status, 403);
  assert.equal((await request({ ...input, items: [material, { ...sku, productCode: "" }] })).status, 400);
  const { purchase } = await (await request(input)).json();
  assert.equal(purchase.total, 100000);
  assert.equal(purchase.items[0].productCode, "");
  assert.equal(purchase.items[1].productCode, "SKU-1");
  assert.deepEqual((await (await request(input)).json()).purchase, purchase);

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
  const rows = db.prepare("SELECT section, data FROM app_entities").all();
  assert.deepEqual(rows.map((row) => row.section), ["purchases"]);
  const saved = JSON.parse(rows[0].data);
  assert.equal(saved.payments.length, 2);
  assert.equal(saved.payments[0].channel, "kpay");
  assert.equal(saved.payments.reduce((sum, entry) => sum + entry.amount, 0), 100000);

  const paidInput = { ...input, id: "purchase-paid", payment: { amount: 100000, channel: "wave" } };
  assert.equal((await request({ ...paidInput, payment: { amount: 100001, channel: "wave" } })).status, 400);
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM app_entities").get().count, 1);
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
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM app_entities WHERE section = 'expenses'").get().count, 0);
});
