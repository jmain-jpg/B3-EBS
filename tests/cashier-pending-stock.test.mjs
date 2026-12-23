import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");

test("cashier offers an explicit pending-stock move option", () => {
  assert.match(html, /id="saleMovePendingToShopOption"[^>]*hidden/);
  assert.match(html, /id="saleMovePendingToShop"[^>]*type="checkbox"/);
  assert.match(html, /ဆိုင်ထဲမရောက်သေးပါ — ဆိုင်ထဲသို့ရွှေ့မည်/);
});

test("pending stock moves to shop only as part of a saved voucher", () => {
  assert.match(app, /const moveToShopOnSale = Boolean\(stockItem && !isShopInventoryItem\(stockItem\) && els\.saleMovePendingToShop\?\.checked\)/);
  assert.match(app, /if \(stockItem && !isShopInventoryItem\(stockItem\)\) \{\s*if \(!moveToShopOnSale\)/);
  assert.match(app, /function applySaleStock\(sale, stockRows = state\.stock\)[\s\S]*item\.moveToShopOnSale[\s\S]*stockItem\.inventoryLocation = "shop"/);
  assert.match(app, /stockItem\.movedToShopByVoucher = sale\.voucherNumber \|\| sale\.id/);
});
