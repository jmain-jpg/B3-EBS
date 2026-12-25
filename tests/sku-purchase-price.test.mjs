import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";
import { skuRestockCosts } from "../assets/sku-restock-cost.mjs";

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
  assert.equal(sandbox.stockUnitCost({ itemType: "sku", unitCost: 10245.901639344262 }), 10250);
  assert.equal(sandbox.stockUnitCost({ itemType: "sku" }), 0);
  assert.equal(sandbox.stockUnitCost({ itemType: "floral", cashValue: 50000 }), 50000);
});

test("SKU restock uses remaining units and supports a legacy cost or zero-price purchase", () => {
  assert.deepEqual(skuRestockCosts({ productionCost: 1000 }, 10, 5, 10000),
    { unitCost: 1330, productionCost: 1330, latestPurchaseUnitCost: 2000, skuAverageUnitCost: 20000 / 15 });
  assert.deepEqual(skuRestockCosts({ unitCost: 10000 }, 60, 1, 25000),
    { unitCost: 10250, productionCost: 10250, latestPurchaseUnitCost: 25000, skuAverageUnitCost: 625000 / 61 });
  assert.deepEqual(skuRestockCosts({ unitCost: 10000 }, 0, 2, 20490),
    { unitCost: 10245, productionCost: 10245, latestPurchaseUnitCost: 10245, skuAverageUnitCost: 10245 });
  assert.deepEqual(skuRestockCosts({ unitCost: 1000 }, 0, 5, 0),
    { unitCost: 0, productionCost: 0, latestPurchaseUnitCost: 0, skuAverageUnitCost: 0 });
});

test("ten small restocks accumulate to 1020 instead of rounding away each increase", () => {
  let stock = { unitCost: 1000 };
  for (let available = 10; available < 20; available++) stock = skuRestockCosts(stock, available, 1, 1040);
  assert.equal(stock.unitCost, 1020);
  assert.ok(Math.abs(stock.skuAverageUnitCost - 1020) < 0.000001);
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
