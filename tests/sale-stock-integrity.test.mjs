import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const app = await readFile(new URL("../app.js", import.meta.url), "utf8");

function source(name) {
  const match = new RegExp(`(?:async )?function ${name}\\(`).exec(app);
  assert.ok(match, name);
  return app.slice(match.index, app.indexOf("\n}", match.index) + 2);
}

test("orphan sold floral stock is reopened while voucher-linked stock remains sold", () => {
  const sandbox = vm.createContext({
    normalizeCode: (value) => String(value || "").trim().toUpperCase(),
  });
  vm.runInContext(source("reconcileSaleLinkedStock"), sandbox);
  const data = {
    stock: [
      { id: "orphan", productCode: "D0708", itemType: "floral", status: "sold", saleId: "missing", soldAt: "2026-10-31" },
      { id: "linked", productCode: "D0709", itemType: "floral", status: "sold", saleId: "sale-1", soldAt: "2026-10-31" },
    ],
    sales: [{ id: "sale-1", saleDate: "2026-10-31", items: [{ type: "stock", stockId: "linked", productCode: "D0709", requiresCode: true }] }],
  };

  sandbox.reconcileSaleLinkedStock(data);
  assert.equal(data.stock[0].status, "available");
  assert.equal(data.stock[0].quantityAvailable, 1);
  assert.equal("saleId" in data.stock[0], false);
  assert.equal(data.stock[1].status, "sold");
  assert.equal(data.stock[1].saleId, "sale-1");
});

test("selling and releasing floral stock timestamp both sides of the sync", () => {
  const state = { stock: [{ id: "stock-1", itemType: "floral", inventoryLocation: "shop", status: "available" }] };
  const sandbox = vm.createContext({
    state,
    isCashInventoryItem: () => false,
    isShopInventoryItem: (item) => item.inventoryLocation === "shop",
  });
  vm.runInContext([source("applySaleStock"), source("releaseSaleStock")].join("\n"), sandbox);
  const sale = { id: "sale-1", voucherNumber: "V-1", saleDate: "2026-10-31", items: [{ type: "stock", stockId: "stock-1" }] };

  sandbox.applySaleStock(sale);
  assert.equal(state.stock[0].status, "sold");
  assert.equal(state.stock[0].quantityAvailable, 0);
  assert.equal(state.stock[0].saleId, "sale-1");
  assert.ok(Date.parse(state.stock[0].updatedAt));

  sandbox.releaseSaleStock(sale);
  assert.equal(state.stock[0].status, "available");
  assert.equal(state.stock[0].quantityAvailable, 1);
  assert.equal("saleId" in state.stock[0], false);
  assert.ok(Date.parse(state.stock[0].updatedAt));
});

test("voucher deletion keeps a recoverable archived copy", () => {
  assert.match(app, /state\.archivedSales\.unshift\(\{[\s\S]*?cloneSharedState\(sale\)[\s\S]*?archivedAt:[\s\S]*?archivedBy:/);
  assert.match(app, /archivedSales: Array\.isArray\(raw\.archivedSales\) \? raw\.archivedSales\.map\(normalizeSale\) : \[\]/);
});
