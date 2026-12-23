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

test("inventory SKU rows expose a voucher quantity popup and direct voucher editing", () => {
  assert.match(html, /id="inventorySkuSalesModal"[\s\S]*?id="inventorySkuSalesBody"/);
  assert.match(app, /data-inventory-sku-sales=/);
  assert.match(app, /data-edit-inventory-voucher=/);
  assert.match(app, /loadVoucherById\(button\.dataset\.editInventoryVoucher\)/);
});

test("SKU voucher lookup groups quantities per voucher using stock id with legacy code fallback", () => {
  const sandbox = vm.createContext({
    state: { sales: [] },
    normalizeCode: (value) => String(value || "").trim().toUpperCase(),
  });
  vm.runInContext(source("inventorySkuVoucherSales"), sandbox);

  const stock = { id: "stock-1", productCode: "cc0001" };
  const sales = [
    {
      id: "sale-1",
      voucherNumber: "02951",
      saleDate: "2026-11-05",
      items: [{ stockId: "stock-1", productCode: "CC0001", quantity: 72 }],
    },
    {
      id: "sale-2",
      voucherNumber: "02952",
      saleDate: "2026-11-06",
      items: [
        { productCode: "cc0001", quantity: 2 },
        { stockId: "other-stock", productCode: "CC0001", quantity: 99 },
      ],
    },
  ];

  const result = structuredClone(sandbox.inventorySkuVoucherSales(stock, sales));
  assert.deepEqual(
    result.map((entry) => [entry.sale.voucherNumber, entry.quantity]),
    [["02952", 2], ["02951", 72]]
  );
});
