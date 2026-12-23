import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { saveDeliveryExpense } from "../cloudflare/worker.js";

test("delivery expense uses the voucher charge, records actual payment and staff, and rejects duplicates", async (t) => {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  db.exec(`
    CREATE TABLE sync_meta (id INTEGER PRIMARY KEY, version INTEGER);
    CREATE TABLE app_values (updated_at INTEGER);
    CREATE TABLE app_entities (section TEXT, entity_key TEXT, sort_order INTEGER, updated_at INTEGER,
      deleted INTEGER, data TEXT, PRIMARY KEY (section, entity_key));
  `);
  db.prepare("INSERT INTO app_entities VALUES ('sales', 'sale-1', 0, 1, 0, ?)").run(
    JSON.stringify({ voucherNumber: "1001", items: [{ description: "deli", price: 6000 }, { description: "Cake", price: 25000 }] })
  );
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
  const staff = { id: "staff-1", name: "Staff One" };
  const save = (details) => saveDeliveryExpense(new Request("https://staging.example/api/delivery-expense", {
    method: "POST",
    body: JSON.stringify({ saleId: "sale-1", expectedCharge: 6000, expenseDate: "2026-12-23",
      amount: 7000, paidBy: "Cash", ...details }),
  }), env, staff);

  assert.equal((await save({ expectedCharge: 7000, reason: "Extra distance" })).status, 409);
  assert.equal((await save({ reason: " " })).status, 400);
  assert.equal((await save({ reason: "Extra distance", createdBy: "Someone else" })).status, 200);
  assert.equal((await save({ reason: "Extra distance" })).status, 409);
  const saved = JSON.parse(db.prepare("SELECT data FROM app_entities WHERE section = 'expenses'").get().data);
  assert.equal(saved.deliverySaleId, "sale-1");
  assert.equal(saved.deliveryVoucherNumber, "1001");
  assert.equal(saved.deliveryCharge, 6000);
  assert.equal(saved.amount, 7000);
  assert.equal(saved.deliveryReason, "Extra distance");
  assert.equal(saved.createdByStaffId, "staff-1");
  assert.equal(saved.createdBy, "Staff One");
});
