import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { readHomePage, readVoucherPage } from "../cloudflare/page-data.mjs";

const cashier = { id: "cashier-1", name: "Cashier One", role: "cashier" };
const admin = { id: "admin-1", name: "Admin", role: "admin" };

function fixture(t) {
  const database = new DatabaseSync(":memory:");
  t.after(() => database.close());
  database.exec("CREATE TABLE app_entities (section TEXT, entity_key TEXT, deleted INTEGER, data TEXT)");
  const insert = database.prepare("INSERT INTO app_entities VALUES (?, ?, ?, ?)");
  const put = (section, row, deleted = 0) => insert.run(section, row.id, deleted, JSON.stringify(row));
  const db = {
    prepare(sql) {
      const query = database.prepare(sql);
      return { bind: (...args) => ({ first: async () => query.get(...args), all: async () => ({ results: query.all(...args) }) }) };
    },
  };
  return { db, put };
}

test("voucher pages filter by staff, voucher date, payment method, and query before returning 30 records", async (t) => {
  const { db, put } = fixture(t);
  for (let number = 1; number <= 38; number += 1) {
    put("sales", {
      id: `sale-${number}`, voucherNumber: `V-${number}`, saleDate: "2026-12-22",
      createdByStaffId: number === 38 ? "other" : cashier.id,
      salePerson: cashier.name, customerName: number === 7 ? "Mya" : "Aung",
      items: [{ id: `line-${number}`, description: "Rose" }], totalPrice: 10000,
      payments: [{ amount: 2000, paymentDate: "2026-12-22", paymentType: "KBZPay" }],
    }, Number(number === 37));
  }
  put("productionOrders", { id: "prod-auto-line-1", sourceSaleId: "sale-1", productionBatchId: "batch-1" });
  put("productionOrders", { id: "prod-auto-line-2", sourceSaleId: "other-sale", productionBatchId: "another-batch" });
  put("sales", {
    id: "legacy", voucherNumber: "V-90", saleDate: "2026-12-22",
    salePerson: "Cashier One", totalPrice: 30000, paymentDate: "2026-12-22", paymentType: "Cash",
  });
  put("sales", {
    id: "older", voucherNumber: "V-91", saleDate: "2026-12-20",
    createdByStaffId: cashier.id, totalPrice: 10000,
    payments: [{ amount: 2000, paymentDate: "2026-12-22", paymentType: "KBZPay" }],
  });
  const filters = new URLSearchParams({ sort: "voucher-asc", date: "2026-12-22", payment: "KBZPay" });
  const first = await readVoucherPage(db, cashier, filters);
  assert.equal(first.sales.length, 30);
  assert.deepEqual(first.sales.slice(0, 3).map((sale) => sale.voucherNumber), ["V-1", "V-2", "V-3"]);
  assert.equal(first.hasMore, true);
  assert.equal(first.sales[0].items[0].productionBatchId, "batch-1");
  assert.equal(first.sales[1].items[0].productionBatchId, undefined);
  filters.set("page", "2");
  const next = await readVoucherPage(db, cashier, filters);
  assert.deepEqual(next.sales.map((sale) => sale.voucherNumber), ["V-31", "V-32", "V-33", "V-34", "V-35", "V-36"]);
  assert.equal(next.hasMore, false);
  filters.delete("page");
  filters.set("q", "mya");
  assert.deepEqual((await readVoucherPage(db, cashier, filters)).sales.map((sale) => sale.id), ["sale-7"]);
  filters.delete("q");
  filters.set("payment", "Cash");
  assert.deepEqual((await readVoucherPage(db, cashier, filters)).sales.map((sale) => sale.id), ["legacy"]);
  assert.equal(await readVoucherPage(db, { ...cashier, role: "production" }, filters), null);
  filters.set("payment", "KBZPay");
  filters.set("page", "2");
  assert.equal((await readVoucherPage(db, admin, filters)).sales.at(-1).id, "sale-38");
  filters.delete("page");
  filters.set("date", "2026-12-20");
  filters.set("payment", "all");
  assert.deepEqual((await readVoucherPage(db, cashier, filters)).sales.map((sale) => sale.id), ["older"]);
  filters.delete("date");
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Yangon" }).format();
  put("sales", { id: "today", saleDate: today, createdByStaffId: cashier.id });
  assert.deepEqual((await readVoucherPage(db, cashier, filters)).sales.map((sale) => sale.id), ["today"]);
});

test("home returns only the staff member's permitted daily totals and open-order counts", async (t) => {
  const { db, put } = fixture(t);
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Yangon" }).format();
  put("sales", { id: "mine", saleDate: today, totalPrice: 9000, createdByStaffId: cashier.id });
  put("sales", { id: "other", saleDate: today, totalPrice: 11000, createdByStaffId: "other" });
  put("sales", { id: "old", saleDate: "2020-01-01", totalPrice: 1000, createdByStaffId: cashier.id });
  put("productionOrders", { id: "late", status: "new", fulfillmentDate: "2020-01-01" });
  put("productionOrders", { id: "today", status: "new", fulfillmentDate: today });
  put("productionOrders", { id: "done", status: "done", fulfillmentDate: "2020-01-01" });
  const result = await readHomePage(db, cashier);
  assert.equal(result.sales.count, 1);
  assert.equal(result.sales.total, 9000);
  assert.equal(result.production.open, 2);
  assert.equal(result.production.overdue, 1);
  assert.equal((await readHomePage(db, admin)).sales.total, 20000);
  assert.equal((await readHomePage(db, { ...cashier, role: "production" })).sales, null);
});
