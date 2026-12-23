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

test("stock edit modal exposes SKU purchase quantity correction", () => {
  assert.match(html, /id="editStockQuantityField" hidden>[\s\S]*?name="quantity"[^>]*type="number"/);
  assert.match(app, /els\.editStockQuantityField\.hidden = !canEditQuantity/);
  assert.match(app, /els\.stockEditForm\.quantity\.required = canEditQuantity/);
});

test("SKU quantity correction preserves sold quantity and recalculates remaining stock", () => {
  const sandbox = vm.createContext({});
  vm.runInContext(source("skuQuantityCorrection"), sandbox);

  assert.deepEqual(
    structuredClone(sandbox.skuQuantityCorrection({ quantityTotal: 72, quantityAvailable: 0 }, 80)),
    { valid: true, soldQuantity: 72, quantityTotal: 80, quantityAvailable: 8 }
  );
  assert.deepEqual(
    structuredClone(sandbox.skuQuantityCorrection({ quantityTotal: 100, quantityAvailable: 40 }, 75)),
    { valid: true, soldQuantity: 60, quantityTotal: 75, quantityAvailable: 15 }
  );
});

test("SKU quantity correction rejects totals below already-sold quantity", () => {
  const sandbox = vm.createContext({});
  vm.runInContext(source("skuQuantityCorrection"), sandbox);

  const result = structuredClone(
    sandbox.skuQuantityCorrection({ quantityTotal: 72, quantityAvailable: 0 }, 71)
  );
  assert.equal(result.valid, false);
  assert.equal(result.soldQuantity, 72);
  assert.match(app, /ရောင်းပြီးသား \$\{quantityCorrection\.soldQuantity\} ခုထက် မနည်းရပါ/);
});
