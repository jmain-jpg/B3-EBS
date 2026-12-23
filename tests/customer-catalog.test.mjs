import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (name) => readFile(new URL(`../${name}`, import.meta.url), "utf8");

test("local server exposes only a sanitized available bouquet catalog", async () => {
  const server = await read("b3_server.py");
  assert.match(server, /self\.path == "\/api\/catalog"/);
  assert.match(server, /item\.get\("status", "available"\) != "available"/);
  assert.match(server, /item\.get\("inventoryLocation", "shop"\) == "pending"/);
  assert.match(server, /item\.get\("itemType", "floral"\) == "sku"/);
  assert.match(server, /"photoUrl": f"\/api\/catalog-photo/);
  assert.match(server, /"productionDate": str\(item\.get\("productionDate", ""\)\)/);
  assert.match(server, /item\["productionDate"\], item\["createdAt"\], item\["productCode"\]/);
  assert.doesNotMatch(server, /"productionCost": item\.get/);
  assert.doesNotMatch(server, /"unitCost": item\.get/);
});

test("catalog page supports mobile browsing, filters, screenshots and automatic refresh", async () => {
  const [html, script, styles] = await Promise.all([read("catalog.html"), read("catalog.js"), read("catalog.css")]);
  assert.match(html, /Screenshot/);
  assert.match(html, /Viber/);
  assert.doesNotMatch(html, /id="refreshButton"/);
  assert.doesNotMatch(script, /refreshButton/);
  assert.doesNotMatch(html, /id="catalogSearch"/);
  assert.match(script, /fetch\("\/api\/catalog"/);
  assert.match(script, /amount > 0 \? `\$\{money\.format\(amount\)\} MMK` : "ဆိုင်ကိုမေးပါ"/);
  assert.match(script, /setInterval\(\(\) => loadCatalog\(\{ quiet: true \}\), 20000\)/);
  assert.match(html, /data-catalog-category="ပန်းပန်းစည်း"/);
  assert.match(html, /data-catalog-category="ငွေသားပန်းစည်း"/);
  assert.match(html, /data-catalog-category="အရုပ်ပန်းစည်း"/);
  assert.match(script, /function chooseCategory\(category\)/);
  assert.match(script, /item\.category === selectedCategory/);
  assert.match(html, /data-denomination="10000"/);
  assert.match(html, /data-denomination="5000"/);
  assert.match(html, /data-denomination="1000"/);
  assert.match(html, /id="priceFilter"/);
  assert.match(html, /value="newest">အသစ်ဆုံး အရင်/);
  assert.match(html, /value="low-to-high"/);
  assert.match(html, /value="high-to-low"/);
  assert.doesNotMatch(html, /value="under-50000"/);
  assert.match(script, /function itemDenomination\(item\)/);
  assert.match(script, /function compareByPrice\(left, right\)/);
  assert.match(script, /function compareByNewest\(left, right\)/);
  assert.match(script, /priceFilter\.value = "newest"/);
  assert.match(script, /\.sort\(compareCatalogItems\)/);
  assert.match(styles, /@media \(max-width: 580px\)/);
  assert.match(styles, /\.catalog-grid \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\); gap: 2px; \}/);
  assert.match(styles, /\.catalog-grid \{ display: grid; grid-template-columns: repeat\(4, minmax\(0, 1fr\)\); gap: 2px; \}/);
  assert.match(styles, /\.photo-frame \{ position: relative; aspect-ratio: 1 \/ 1;/);
  assert.match(styles, /background: #f1f2f2/);
  assert.match(styles, /\.photo-zoom-button::after/);
  assert.match(styles, /\.catalog-header span \{ display: none; \}/);
  assert.doesNotMatch(html, /class="available-pill"/);
  assert.doesNotMatch(script, /နောက်ဆုံးစစ်ဆေးချိန်/);
  assert.match(script, /count\.textContent = `\$\{visible\.length\} စည်း`/);
  assert.match(html, /class="photo-frame photo-zoom-button"/);
  assert.match(html, /<dialog class="image-viewer" id="imageViewer"/);
  assert.match(script, /function openImageViewer\(item\)/);
  assert.match(script, /imageViewer\.showModal\(\)/);
  assert.match(script, /event\.target === imageViewer/);
  assert.match(styles, /\.image-viewer::backdrop/);
});

test("staff can reserve bouquets and cashier blocks reserved products", async () => {
  const [app, html] = await Promise.all([read("app.js"), read("index.html")]);
  assert.match(html, /<option value="reserved">Reserved<\/option>/);
  assert.match(app, /function toggleStockReservation\(id\)/);
  assert.match(app, /item\.status = isReserving \? "reserved" : "available"/);
  assert.match(app, /Customer catalog မှာ ဒီပန်းစည်း မပေါ်တော့ပါ/);
  assert.match(app, /stockItem\.status === "reserved"/);
  assert.match(app, /data-action="reserve"/);
  assert.match(app, /item\.status !== "sold"\)\)\r?\n    \.map\(\(item\) => \(\{ stockId:/);
  assert.match(app, /else if \(item\.status !== "sold"\) \{\s*totals\.bouquetCash \+= stockUnitCost\(item\);/);
});
