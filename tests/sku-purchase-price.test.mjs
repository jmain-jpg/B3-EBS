import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

function source(name) {
  const match = new RegExp(`(?:async )?function ${name}\\(`).exec(app);
  assert.ok(match, name);
  return app.slice(match.index, app.indexOf("\n}", match.index) + 2);
}

test("SKU form exposes an optional per-unit purchase price", () => {
  assert.match(html, /data-stock-mode="sku" hidden>[\s\S]*?name="unitCost"[\s\S]*?မထည့်လည်း SKU ကို သိမ်းနိုင်ပါသည်/);
  assert.match(html, /id="editStockUnitCostField" hidden>[\s\S]*?name="unitCost"/);
  assert.doesNotMatch(html, /name="unitCost"[^>]*required/);
});

test("stock unit cost returns the saved SKU purchase price", () => {
  const sandbox = vm.createContext({ isMoneyBouquetCategory: () => false });
  vm.runInContext(source("stockUnitCost"), sandbox);

  assert.equal(sandbox.stockUnitCost({ itemType: "sku", unitCost: 12500 }), 12500);
  assert.equal(sandbox.stockUnitCost({ itemType: "sku" }), 0);
  assert.equal(sandbox.stockUnitCost({ itemType: "floral", cashValue: 50000 }), 50000);
});

test("SKU import accepts purchase price aliases and keeps the field optional", () => {
  assert.match(app, /\["unitCost", "Purchase Price \/ Unit Cost"\]/);
  assert.match(app, /unitCost: \["purchase price", "purchase cost", "unit cost", "cost price"/);
  assert.match(app, /const hasImportedUnitCost = String\(row\.unitCost \?\? ""\)\.trim\(\) !== ""/);
});

test("wholesale embedded cash is multiplied by the number of bouquets in this batch", () => {
  const sandbox = vm.createContext({});
  vm.runInContext(source("wholesaleCashTotal"), sandbox);

  assert.equal(sandbox.wholesaleCashTotal(50000, 10), 500000);
  assert.equal(sandbox.wholesaleCashTotal(50000, 3), 150000);
  assert.equal(sandbox.wholesaleCashTotal(0, 10), 0);
  assert.equal(sandbox.wholesaleCashTotal(50000, 1.5), null);
  assert.equal(sandbox.wholesaleCashTotal(Number.MAX_SAFE_INTEGER, 2), null);
});
