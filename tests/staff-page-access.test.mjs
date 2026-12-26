import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import worker from "../cloudflare/worker.js";

test("username login preserves staff identity and applies admin-selected page access", async (t) => {
  const database = new DatabaseSync(":memory:");
  t.after(() => database.close());
  for (const file of ["0001_app_state", "0002_entity_sync", "0004_staff_sessions"]) {
    database.exec(readFileSync(new URL(`../cloudflare/migrations/${file}.sql`, import.meta.url), "utf8"));
  }
  const insert = database.prepare("INSERT INTO app_entities VALUES (?, ?, 0, 10, 0, ?)");
  const admin = { id: "staff-admin", name: "Admin", role: "admin", password: "fixture-secret" };
  const producer = { id: "staff-producer", name: "Production Team", role: "production", password: "fixture-secret" };
  for (const staff of [admin, producer]) insert.run("staff", staff.id, JSON.stringify(staff));
  insert.run("stock", "S-1", JSON.stringify({ id: "stock-1", productCode: "S-1" }));
  insert.run("productionOrders", "job-1", JSON.stringify({ id: "job-1" }));
  insert.run("expenses", "exp-1", JSON.stringify({ id: "exp-1", amount: 8000, createdByStaffId: producer.id, createdBy: producer.name }));
  insert.run("expenses", "admin-expense", JSON.stringify({ id: "admin-expense", amount: 9000, createdByStaffId: admin.id, createdBy: admin.name }));
  insert.run("expenses", "legacy-expense", JSON.stringify({ id: "legacy-expense", amount: 3000 }));
  insert.run("expenses", "voucher-delivery:sale-1", JSON.stringify({
    id: "voucher-delivery:sale-1", deliverySaleId: "sale-1", createdByStaffId: admin.id, createdBy: admin.name,
  }));
  insert.run("sales", "sale-1", JSON.stringify({ id: "sale-1", totalPrice: 50000 }));
  insert.run("purchases", "p-1", JSON.stringify({ id: "p-1", supplier: "Private supplier" }));
  const DB = {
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
  const env = { DB, STAFF_SESSION_AUTH: "true", STAFF_USERNAME_LOGIN: "true", PAGE_DATA_LOADING: "true",
    STAFF_EXPENSE_OWNERSHIP: "true" };
  const origin = "https://staging.example.test";
  const request = (path, cookie = "", body) => worker.fetch(new Request(origin + path, {
    method: body === undefined ? "GET" : "POST",
    headers: { Origin: origin, "Content-Type": "application/json", Cookie: cookie },
    body: body === undefined ? undefined : JSON.stringify(body),
  }), env);
  const login = (username) => request("/api/auth/login", "", { username, password: "fixture-secret" });
  const sessionCookie = (response) => response.headers.get("Set-Cookie").split(";")[0];
  const first = await login("  PRODUCTION-TEAM ");
  assert.equal(first.status, 200);
  assert.equal((await first.json()).staff.id, producer.id);
  const oldCookie = sessionCookie(first);
  assert.equal((await request("/api/auth/staff", oldCookie)).status, 403);
  assert.equal((await request("/api/auth/login", "", { id: producer.id, password: producer.password })).status, 400);
  const adminCookie = sessionCookie(await login("admin"));
  const patch = (staff) => ({ patch: { arrays: { staff: { upserts: [staff] } } } });
  const profile = { id: producer.id, name: producer.name, role: producer.role, username: "flower-team", pageAccess: ["expense"] };
  assert.equal((await request("/api/sync", oldCookie, patch(profile))).status, 403);
  assert.equal((await request("/api/sync", adminCookie, patch({ ...profile, username: "admin" }))).status, 409);
  assert.equal((await request("/api/sync", adminCookie, patch({ ...profile, pageAccess: ["settings"] }))).status, 400);
  assert.equal((await request("/api/sync", adminCookie, patch(profile))).status, 200);
  assert.equal((await request("/api/auth/session", oldCookie)).status, 401);

  const cookie = sessionCookie(await login("flower-team"));
  const { staff } = await (await request("/api/auth/session", cookie)).json();
  assert.deepEqual(staff.pageAccess, ["expense"]);
  assert.equal(staff.password, undefined);
  const { state } = await (await request("/api/state", cookie)).json();
  assert.deepEqual(state.expenses.map((item) => item.id), ["exp-1"]);
  assert.equal(state.purchases, undefined);
  assert.equal(state.productionOrders, undefined);
  assert.equal(state.stock, undefined);
  assert.equal(state.staff[0].username, undefined);
  assert.equal(state.staff[0].pageAccess, undefined);
  assert.equal((await request("/api/pages/vouchers", cookie)).status, 403);
  const delta = await (await request("/api/sync?since=0", cookie)).json();
  assert.equal(delta.entities.some((row) => ["stock", "productionOrders", "purchases"].includes(row.section)), false);
  assert.deepEqual(delta.entities.filter((row) => row.section === "expenses").map((row) => row.entityKey), ["exp-1"]);
  assert.equal((await (await request("/api/delivery-expense?saleId=sale-1", cookie)).json()).expense, null);
  assert.equal((await (await request("/api/delivery-expense?saleId=sale-1", adminCookie)).json()).expense.createdBy, admin.name);
  const write = (section, id) => ({ patch: { arrays: { [section]: { upserts: [{ id }] } } } });
  assert.equal((await request("/api/sync", cookie, write("productionOrders", "job-2"))).status, 403);
  const expenseWrite = (item) => ({ patch: { arrays: { expenses: { upserts: [item] } } } });
  const expenseDelete = (id) => ({ patch: { arrays: { expenses: { deletes: [id] } } } });
  assert.equal((await request("/api/sync", cookie, write("expenses", "admin-expense"))).status, 403);
  assert.equal((await request("/api/sync", cookie, expenseDelete("admin-expense"))).status, 403);
  assert.equal((await request("/api/sync", cookie, expenseWrite({
    id: "exp-2", amount: 5000, createdByStaffId: admin.id, createdBy: admin.name,
  }))).status, 200);
  assert.equal((await request("/api/sync", adminCookie, expenseWrite({ id: "exp-2", amount: 5500 }))).status, 200);
  const adminState = (await (await request("/api/state", adminCookie)).json()).state;
  assert.equal(adminState.expenses.length, 5);
  assert.equal(adminState.expenses.find((item) => item.id === "legacy-expense").createdByStaffId, undefined);
  const saved = adminState.expenses.find((item) => item.id === "exp-2");
  assert.deepEqual([saved.amount, saved.createdByStaffId, saved.createdBy], [5500, producer.id, producer.name]);
  assert.equal((await request("/api/sync", cookie, expenseDelete("exp-2"))).status, 200);
  const afterDelete = await (await request(`/api/sync?since=${delta.cursor}`, cookie)).json();
  assert.deepEqual(afterDelete.entities.filter((row) => row.section === "expenses").map(({ entityKey, deleted, data }) =>
    [entityKey, deleted, data]), [["exp-2", true, null]]);
});
