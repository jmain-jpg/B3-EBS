import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (name) => readFile(new URL(name, root), "utf8");

test("Thadingyut has a dedicated October 26 order workspace", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.equal(html.includes('data-nav="girlfriend-day"'), false);
  assert.match(html, /data-nav="thadingyut"/);
  assert.match(html, /id="thadingyut" data-view="thadingyut" data-permission="thadingyut"/);
  assert.match(html, /October 26 · Special Orders/);
  assert.match(app, /const THADINGYUT_ORDER_DATE = "2026-10-26"/);
  assert.match(app, /fulfillmentDueDate\(sale\) === THADINGYUT_ORDER_DATE/);
  assert.match(app, /function renderThadingyutOrders\(\)/);
  assert.match(app, /function isThadingyutOrderComplete\(sale\)/);
  assert.match(app, /productionOrders\.length > 0 && productionOrders\.every\(\(order\) => order\.status === "done"\)/);
  assert.match(html, /မပြီးသေးသော Order/);
  assert.match(html, /ပြီးစီးသော Order/);
  assert.doesNotMatch(html.match(/id="thadingyut"[\s\S]*?<section class="panel protected view-section workflow-panel fulfillment-workflow"/)[0], /<th>Method<\/th>/);
  assert.match(html, /app\.js\?v=\d{8}-[\w-]+/);
});

test("default theme uses the modern plum, rose, and semantic support palette", async () => {
  const [html, styles] = await Promise.all([read("index.html"), read("styles.css")]);
  assert.match(html, /styles\.css\?v=\d{8}-[\w-]+/);
  assert.match(html, /id="loginThemeToggle"/);
  assert.match(html, /id="cloudThemeToggle"/);
  assert.match(styles, /--plum: #4a1d3f;/);
  assert.match(styles, /--brand-pink: #d92d77;/);
  assert.match(styles, /--blue: #4568d4;/);
  assert.match(styles, /html\.glass-ui \.button\.primary[\s\S]*?linear-gradient\(135deg, #e43c82 0%, #c9236d 58%, #a91e5b 100%\)/);
  assert.match(styles, /html\.glass-ui\[data-theme="dark"\][\s\S]*?--brand-pink: #f05a99;/);
  assert.match(styles, /html\.glass-ui\[data-theme="dark"\] \.button\.primary[\s\S]*?linear-gradient\(135deg, #f05a99, #cf2c74 62%, #a91e5b\)/);
  assert.match(styles, /v18 final cascade — intentionally last/);
  assert.match(styles, /--ui-surface: #171a22;/);
  assert.match(styles, /--ui-control: #1f222c;/);
  assert.match(styles, /--ui-accent: #ec4f92;/);
  assert.match(styles, /\.quick-action-card:not\(\.primary\):not\(\.plum\)[\s\S]*?background: linear-gradient\(145deg, #1d2029, #181b23\) !important;/);
  assert.match(styles, /:is\(\.table-wrap, \.compact-record-table\) thead th[\s\S]*?background: #20232d !important;/);
  assert.match(styles, /Mobile theme control must remain available/);
  assert.match(styles, /\.login-theme-toggle/);
  assert.match(styles, /Header order: Back → Home → Brand → Theme → Logout/);
});

test("voucher loading, confirmed cloud save, and report date arrows are exposed", async () => {
  const [html, app, styles] = await Promise.all([read("index.html"), read("app.js"), read("styles.css")]);
  assert.match(html, /id="summaryPrevDate"/);
  assert.match(html, /id="summaryNextDate"/);
  assert.match(app, /function shiftSummaryDate\(dayOffset\)/);
  assert.match(app, /Cloud မှ Voucher စာရင်းရယူနေသည်/);
  assert.match(app, /cloudSaved = await flushSharedStateSave\(\)/);
  assert.match(app, /Voucher Cloud ထဲသိမ်းပြီးပါပြီ/);
  assert.match(styles, /\.summary-date-nav/);
  assert.match(styles, /\.voucher-history-loading/);
});

test("Production account opens its work area without a group chooser", async () => {
  const app = await read("app.js");
  const elements = Object.fromEntries([
    "queueDateLabel", "homeGroupGrid", "quickActionGrid", "homeWorkQueues", "personalSaleActions", "personalSaleExpense",
    "saleAccountHome", "adminDirectHome", "homeGroupBack", "homeEyebrow", "homeTitle", "homeDescription",
    "saleAccountActions", "adminDirectActions",
  ].map((id) => [id, { dataset: {} }]));
  const staff = { role: "production", pageAccess: ["stock", "shop-inventory"] };
  const groups = [{ id: "production", title: "Production & Stock" }, { id: "finance", title: "Finance" }];
  const allActions = ["stock", "sticker", "stock-inventory", "shop-inventory", "stock-audit", "production", "cashfloat"]
    .map((view) => ({ group: "production", view }));
  const context = vm.createContext({
    els: elements, today: "2026-12-26", pageDataEnabled: true, productionOrdersEnabled: true,
    hasPageWorkspace: () => false, renderHomePageSummary() {}, refreshHomePage() {},
    currentStaff: () => staff, hasPermission: () => false, isPersonalSaleAccount: () => false,
    isSaleTeamAccount: () => false, homeGroups: groups, activeHomeGroup: "finance",
    quickActionsForCurrentRole: () => allActions.filter((action) => !staff.pageAccess || staff.pageAccess.includes(action.view)),
    quickActionCardsHtml: (actions) => actions.map((action) => action.view).join(","),
  });
  vm.runInContext(app.match(/function renderHome\(\) \{[\s\S]*?\n\}/)[0], context);
  context.renderHome();
  assert.equal(elements.homeGroupGrid.hidden, true);
  assert.equal(elements.homeGroupGrid.innerHTML, "");
  assert.equal(elements.homeGroupBack.hidden, true);
  assert.equal(elements.quickActionGrid.hidden, false);
  assert.equal(elements.quickActionGrid.innerHTML, "stock,shop-inventory");
  assert.equal(context.activeHomeGroup, "");
  delete staff.pageAccess;
  context.renderHome();
  assert.equal(elements.quickActionGrid.innerHTML, allActions.map((action) => action.view).join(","));
});

test("personal Sale Home opens Daily Expense directly when permitted", async () => {
  const [app, html] = await Promise.all([read("app.js"), read("index.html")]);
  assert.match(html, /id="personalSaleExpense"[^>]+data-quick-view="expense"[^>]+hidden/);
  const elements = new Proxy({}, {
    get(target, key) {
      return target[key] ??= { dataset: {} };
    },
  });
  const staff = { role: "cashier", name: "Sale staff" };
  const actions = ["sale", "vouchers", "expense"].map((view) => ({ group: "sale", view }));
  const permissions = new Set(["sale", "vouchers", "expense"]);
  let view = "home";
  const context = vm.createContext({
    els: elements, today: "2026-12-26", pageDataEnabled: true, productionOrdersEnabled: true,
    hasPageWorkspace: () => false, renderHomePageSummary() {}, refreshHomePage() {},
    currentStaff: () => staff, hasPermission: (key) => permissions.has(key), isPersonalSaleAccount: () => true,
    isSaleTeamAccount: () => true, homeGroups: [{ id: "sale", title: "Sale" }], activeHomeGroup: "",
    quickActionsForCurrentRole: () => actions.filter((action) => permissions.has(action.view)),
    quickActionCardsHtml: () => "", escapeHtml: String, lucideMarkup: () => "",
    goToView: (nextView) => { view = nextView; }, requestedView: () => view,
    history: { state: null }, openHomeRoot: () => { view = "home"; },
  });
  for (const name of ["renderHome", "handleQuickActionClick", "returnToHomeGroup"]) {
    vm.runInContext(app.match(new RegExp(`(?:async )?function ${name}\\([^\\n]*[\\s\\S]*?\\n\\}`))[0], context);
  }
  context.renderHome();
  assert.equal(elements.personalSaleActions.hidden, false);
  assert.equal(elements.personalSaleExpense.hidden, false);
  await context.handleQuickActionClick({
    target: { closest: () => ({ dataset: { quickView: "expense" } }) },
    currentTarget: elements.personalSaleActions,
  });
  assert.equal(view, "expense");
  context.returnToHomeGroup();
  assert.equal(view, "home");

  permissions.delete("expense");
  context.renderHome();
  assert.equal(elements.personalSaleActions.hidden, false);
  assert.equal(elements.personalSaleExpense.hidden, true);
});

test("Wati is available as a florist for stock entry and reporting", async () => {
  const app = await read("app.js");
  assert.match(app, /const stockFloristNames = \["Ah Tun", "Lone Lone", "Wati"\];/);
  assert.match(app, /return stockFloristNames\.map\(\(name\) => \(\{ value: name, label: name \}\)\);/);
  assert.match(app, /const configuredFlorists = Object\.fromEntries\([\s\S]*?stockFloristNames\.map/);
  assert.match(app, /\}, configuredFlorists\);/);
  assert.match(app, /function openReportExportModal\(\)[\s\S]*?reportMode === "month"[\s\S]*?els\.summaryMonth\.value[\s\S]*?els\.summaryDate\.value/);
  assert.match(app, /els\.reportExportButton\.addEventListener\("click", openReportExportModal\);/);
  assert.match(app, /function monthEnd\(dateValue\)[\s\S]*?new Date\(Date\.UTC\(year, month, 0\)\)/);
});

test("staff performance exports coded bouquet quantities without SKU items", async () => {
  const app = await read("app.js");
  assert.match(app, /function saleProductCodeBouquetCount\(sale, stockLookup = buildStockCostLookup\(state\.stock\)\)/);
  assert.match(app, /!normalizeCode\(item\.productCode\) \|\| item\.type === "sku_stock"/);
  assert.match(app, /if \(stockItem\?\.itemType === "sku"\) return count;/);
  assert.match(app, /bouquetCount \+= saleProductCodeBouquetCount\(sale, stockLookup\);/);
  assert.match(app, /"Product Code Bouquet Count"/);
});

test("best-selling product export groups similar items and excludes service lines", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.match(html, /option value="best_selling_products">အရောင်းရဆုံး ပစ္စည်းများ/);
  assert.match(app, /function bestSellingProductGroup\(item, stockLookup\)/);
  assert.match(app, /"deli", "delivery", "ကျန်ငွေ", "ပိုငွေ", "ပိုလွှဲ", "ဆွဲထုတ်", "လဲခ"/);
  assert.match(app, /`ငွေသားပန်းစည်း \$\{moneyPattern\[1\]\} × \$\{moneyPattern\[2\]\}`/);
  assert.match(app, /function bestSellingProductsExport\(startDate, endDate\)/);
  assert.match(app, /headers: \["Rank", "Product Group", "Quantity Sold", "Voucher Count", "Sales Amount"/);
  assert.match(app, /exportType === "best_selling_products"/);
});

test("cake grouping ignores quote variants, word order, and trailing descriptions", async () => {
  const app = await read("app.js");
  assert.match(app, /function cakeSizeFromProductText\(text\)/);
  assert.match(app, /\["'\]\+\|လက်မ\|inch/);
  assert.match(app, /\(\?:cake\|ကိတ်\)\[\\s-\]\*\(\\d\{1,2\}\)/);
  assert.match(app, /const cakeSize = cakeSizeFromProductText\(text\);/);
  const normalize = (value) => String(value).toLowerCase().replace(/[“”′″]/g, '"').replace(/\s+/g, " ").trim();
  const cakeSize = (value) => {
    const text = normalize(value);
    return text.match(/(\d{1,2})[\s-]*(?:["']+|လက်မ|inch(?:es)?|in)?[\s-]*(?:cake|ကိတ်)/i)?.[1]
      || text.match(/(?:cake|ကိတ်)[\s-]*(\d{1,2})[\s-]*(?:["']+|လက်မ|inch(?:es)?|in)?/i)?.[1]
      || "";
  };
  for (const value of ['5" cake', "5''cake chocolate", "5-inch cake red", 'Cake 5" custom', "၅ လက်မ ကိတ် birthday"]) {
    const normalized = value === "၅ လက်မ ကိတ် birthday" ? "5 လက်မ ကိတ် birthday" : value;
    assert.equal(cakeSize(normalized), "5");
  }
});

test("Sale Team production orders include compressed reference photos", async () => {
  const [html, app, styles] = await Promise.all([read("index.html"), read("app.js"), read("styles.css")]);
  assert.match(app, /const productionOrdersEnabled = true;/);
  assert.match(html, /id="openProductionOrderButton">Production Order သွားမယ်/);
  assert.match(html, /<section class="panel protected view-section" id="production" data-view="production" data-permission="production">/);
  assert.match(html, /id="saleAccountHome"[\s\S]*id="saleHomeProductionOrder"[\s\S]*id="productionOrderPhotos"/);
  assert.doesNotMatch(html, /id="production"[\s\S]*class="production-compose"/);
  assert.match(app, /activeHomeGroup = "";[\s\S]*renderHome\(\);[\s\S]*goToView\("home"\);[\s\S]*#saleHomeProductionOrder/);
  assert.match(html, /id="productionOrderPhotos" type="file" accept="image\/\*" multiple/);
  assert.match(html, /Urgency \(Manual\)[\s\S]*<input id="productionOrderUrgency"/);
  assert.doesNotMatch(html, /<select id="productionOrderUrgency">/);
  assert.match(app, /productionOrderUrgencyLabel\(order\.urgency\)/);
  assert.match(app, /class="production-urgency-badge"/);
  assert.match(app, /requirementDuplicatesItem/);
  assert.match(app, /<time datetime="\$\{escapeHtml\(dueDate\)\}">/);
  assert.doesNotMatch(app, /escapeHtml\(fulfillmentMethodLabel\(order\.fulfillmentMethod\)\).*escapeHtml\(order\.salePerson/);
  assert.match(styles, /data-theme="dark"\] #production :is\(\s*\.production-column\[data-due-group="overdue"\]/);
  assert.match(styles, /\.production-order-card \+ \.production-order-card/);
  assert.match(app, /MAX_PRODUCTION_PHOTOS = 4/);
  assert.match(app, /MAX_PRODUCTION_PHOTO_EDGE = 1600/);
  assert.match(app, /canvasToDataUrl\(canvas, "image\/jpeg", PRODUCTION_PHOTO_QUALITY\)/);
  assert.match(app, /photos: productionPhotoDraft\.map/);
  assert.match(app, /data-view-production-photo/);
  assert.match(html, /id="productionPhotoModal"/);
  assert.match(styles, /\.production-photo-modal-image/);
});

test("floral stock requires an R2-backed compressed bouquet photo", async () => {
  const [html, app, worker, config, styles] = await Promise.all([
    read("index.html"), read("app.js"), read("cloudflare/worker.js"), read("wrangler.jsonc"), read("styles.css"),
  ]);
  assert.match(html, /id="stockPhotoInput" type="file" accept="image\/\*" capture="environment"/);
  assert.match(html, /id="editStockPhotoInput"/);
  assert.match(html, /id="stockPhotoModal"/);
  assert.match(app, /mode === "floral" && !existingItem && !stockPhotoDraft/);
  assert.match(app, /await uploadStockPhoto\(stockPhotoDraft, item\.id, productCode\)/);
  assert.match(app, /MAX_STOCK_PHOTO_BYTES = 700 \* 1024/);
  assert.match(app, /photo: mode === "floral" \? uploadedPhoto : null/);
  assert.match(app, /data-action="photo"/);
  assert.match(app, /deleteStockPhoto\(previousPhoto\)/);
  assert.match(worker, /url\.pathname === "\/api\/stock-photo"/);
  assert.match(worker, /await bucket\.put\(key, body/);
  assert.match(worker, /MAX_STOCK_PHOTO_BYTES = 750 \* 1024/);
  assert.match(worker, /camera=\(self\)/);
  assert.match(config, /"binding": "STOCK_PHOTOS"/);
  assert.match(config, /"bucket_name": "b3-floral-stock-photos"/);
  assert.match(styles, /\.stock-photo-preview-card/);
});

test("Admin Home shows daily shortcuts ahead of the full work menus", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.match(html, /id="adminDirectHome"/);
  assert.match(html, /id="adminDirectActions"/);
  assert.match(app, /const adminAccount = staff\?\.role === "admin";/);
  assert.ok(html.indexOf('id="adminDirectHome"') < html.indexOf('id="homeGroupGrid"'));
  assert.match(app, /els\.adminDirectHome\.hidden = !adminAccount \|\| Boolean\(selectedGroup\)/);
  assert.match(app, /allowedActions\.find\(\(action\) => \(action\.action \|\| action\.view\) === key\)/);
  assert.match(app, /title: "Cash Management", detail: "Business \/ Personal \/ Production Float"/);
  assert.match(app, /button\.dataset\.quickAction === "adminCash"/);
  assert.match(app, /els\.adminCashManager\?\.scrollIntoView/);
  assert.match(app, /els\.adminDirectActions\?\.addEventListener\("click", handleQuickActionClick\)/);
});

test("Thadingyut vouchers remain available in pickup and delivery workflows", async () => {
  const app = await read("app.js");
  const fulfillmentTable = app.match(/function renderFulfillmentTable\(\)[\s\S]*?function thadingyutOrderRowHtml/)[0];
  const dueCount = app.match(/function todayFulfillmentDueCount\(\)[\s\S]*?function thadingyutPendingCount/)[0];
  const homeQueue = app.match(/function renderHome\(\)[\s\S]*?function openQueueTarget/)[0];
  assert.doesNotMatch(fulfillmentTable, /fulfillmentDueDate\(sale\) !== THADINGYUT_ORDER_DATE/);
  assert.doesNotMatch(dueCount, /fulfillmentDueDate\(sale\) !== THADINGYUT_ORDER_DATE/);
  assert.doesNotMatch(homeQueue, /fulfillmentDueDate\(sale\) !== THADINGYUT_ORDER_DATE/);
  assert.match(fulfillmentTable, /data-fulfillment-status="\$\{sale\.id\}"/);
});

test("cashier keeps every customer information field optional", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.match(html, /name="customerName"/);
  assert.match(html, /name="customerPhone"/);
  assert.match(html, /name="customerAddress"/);
  assert.match(html, /Customer Name <b>Optional<\/b>/);
  assert.match(html, /Phone \/ Viber <b>Optional<\/b>/);
  assert.match(html, /Address \/ Contact Note <b>Optional<\/b>/);
  assert.doesNotMatch(app, /requireField\(form\.customerName/);
  assert.doesNotMatch(app, /requireField\(form\.customerPhone/);
  assert.doesNotMatch(app, /requireField\(form\.customerAddress/);
  assert.match(app, /customerName: form\.customerName\.value\.trim\(\)/);
  assert.match(app, /sale\.customerPhone/);
  assert.match(app, /"Customer Name", "Customer Phone", "Customer Address"/);
});

test("expenses support managed categories across entry, reporting, import, and export", async () => {
  const [html, app, styles] = await Promise.all([read("index.html"), read("app.js"), read("styles.css")]);
  assert.match(html, /<select name="category" required><\/select>/);
  assert.match(html, /id="expenseCategoryFilter"/);
  assert.match(html, /id="expenseCategoryForm"/);
  assert.match(html, /id="reportExpenseCategorySummary"/);
  const entryCategories = app.match(/const defaultExpenseCategories = (\[[\s\S]*?\]);/)?.[1];
  assert.deepEqual([...entryCategories.matchAll(/"([^"]+)"/g)].map((match) => match[1]),
    ["ပန်း / ကုန်ကြမ်း", "Cake", "Delivery", "ဝန်ထမ်းစရိတ်", "ဆိုင်အသုံးစရိတ်", "Boss အသုံးစရိတ်", "Refund"]);
  assert.match(app, /\["Delivery \/ Transport", "Delivery"\]/);
  assert.match(app, /\["Voucher Delivery", "Delivery"\]/);
  assert.match(app, /form\.category\.value === "Delivery"/);
  const categoryCode = app.slice(app.indexOf("const defaultExpenseCategories"), app.indexOf("const codeFreeDescriptionKeywords"));
  const normalizeCategories = vm.runInNewContext(`${categoryCode}\nconfiguredExpenseCategories`);
  const migrated = Array.from(normalizeCategories(["Delivery / Transport", "Cake / Gift", "Marketing", "Uncategorized"]));
  assert.equal(migrated.length, 7);
  assert.ok(migrated.includes("Delivery"));
  assert.deepEqual(Array.from(normalizeCategories(["Delivery", "Cake", "Other Delivery"])), ["Delivery", "Cake", "Other Delivery"]);
  assert.match(app, /const categories = \[\.\.\.new Set\(\[\.\.\.state\.expenseCategories/);
  assert.match(app, /category: form\.category\.value \|\| "Uncategorized"/);
  assert.match(app, /previousExpenseCategoryFilter/);
  assert.match(app, /!selectedCategory \|\| expenseCategoryName\(expense\.category\) === selectedCategory/);
  assert.match(app, /expenseCategoryFilter\?\.addEventListener\("change", renderExpenseTable\)/);
  assert.match(styles, /\.expense-heading-controls/);
  assert.match(app, /function expenseTotalsByCategory\(expenses\)/);
  assert.match(app, /data-edit-expense-category/);
  assert.match(app, /function editExpenseCategory\(currentName\)/);
  assert.match(app, /expense\.category = nextName/);
  assert.match(app, /editExpenseCategory\(editButton\.dataset\.editExpenseCategory\)/);
  assert.match(app, /headers: \["Date", "Category", "Description", "Payment Method", "Amount"\]/);
  assert.match(app, /\["category", "Category"\]/);
  assert.match(app, /group: isSaleTeamAccount\(\) \? "sale" : "finance"[\s\S]*?title: "Daily Expense"/);
  assert.ok(
    html.indexOf('id="expensePaymentSummary"') < html.indexOf('id="expenseTable"'),
    "Expense Payment Method summary must appear before the detail table",
  );
});

test("cash denomination stock is excluded from every inventory valuation", async () => {
  const app = await read("app.js");
  assert.match(app, /function isCashInventoryItem\(item\)/);
  assert.match(app, /String\(item\?\.category \|\| ""\)\.trim\(\) === "ငွေသား"/);
  assert.match(app, /function currentInventoryValue\(stockItems = state\.stock\)[\s\S]*?if \(isCashInventoryItem\(item\).*?\) continue;/);
  assert.match(app, /function stockValueAt\(dateValue, business = state\)[\s\S]*?\.filter\(\(item\) => !isCashInventoryItem\(item\)\)/);
});

test("cash denominations are non-stock while voucher quantity still drives cost", async () => {
  const app = await read("app.js");
  assert.match(app, /function isQuantityTrackedSku\(item\)/);
  assert.match(app, /item\?\.itemType === "sku" && !isCashInventoryItem\(item\)/);
  assert.match(app, /if \(isQuantityTrackedSku\(stockItem\) && \(!Number\.isSafeInteger\(quantity\) \|\| availableQuantity < quantity\)\)/);
  assert.match(app, /if \(isCashInventoryItem\(stockItem\)\)[\s\S]*?stockItem\.quantityAvailable = 0;[\s\S]*?stockItem\.status = "available";/);
  assert.match(app, /const resolvedUnitCost = stockCost > 0 \? stockCost : unitCostInput/);
  assert.match(app, /cost: resolvedUnitCost \* quantity/);
  assert.match(app, /const qtyText = isCashDenomination \? "Non-stock"/);
  assert.match(app, /function saleStockUnitCost\(stockItem\)[\s\S]*?isCashInventoryItem\(stockItem\)[\s\S]*?stockItem\?\.unitCost \|\| stockItem\?\.productionCost \|\| stockItem\?\.salePrice/);
  assert.match(app, /function resolvedSaleItemCostState\(item, stockItem\)[\s\S]*?saleStockUnitCost\(stockItem\)/);
  assert.match(app, /function renderStockLookup\(\)[\s\S]*?const unitCost = saleStockUnitCost\(stockItem\)/);
});

test("cashier manual item code requirement follows the explicit checkbox", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.match(html, /Bouquet Cash \/ Unit COGS[\s\S]*ပန်းစည်းထဲထည့်သည့်ငွေသား/);
  assert.match(html, /<input id="saleItemCost" type="number" min="0" step="1" value="0" placeholder="0" \/>/);
  assert.doesNotMatch(html, /<input id="saleItemCost" type="hidden"/);
  assert.match(app, /const unitCostInput = Math\.max\(0, Number\(els\.saleItemCost\.value \|\| 0\)\)/);
  assert.match(app, /unitCost: unitCostInput,[\s\S]*cost: unitCostInput \* quantity,[\s\S]*pendingBouquetCash: unitCostInput,[\s\S]*costSource: unitCostInput \? "pending-cash" : "missing"/);
  assert.match(
    app,
    /const requiresCode = Boolean\(stockItem \|\| productCode \|\| els\.saleRequiresCode\?\.checked\);/
  );
  assert.doesNotMatch(
    app,
    /const requiresCode = Boolean\([^;]*inferSaleItemRequiresCode\(\{ description \}\)[^;]*\);/
  );
});

test("shop sale inventory is separated from stock that has not reached the shop", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.match(html, /name="inventoryLocation"/);
  assert.match(html, /id="inventoryLocationFilter"/);
  assert.match(html, /data-nav="stock-inventory"/);
  assert.match(html, /data-nav="shop-inventory"/);
  assert.match(app, /inventoryLocation: item\.inventoryLocation === "pending" \? "pending" : "shop"/);
  assert.match(app, /function permissionForView\(view\)/);
  assert.match(app, /view === "stock-inventory" \? "pending" : "shop"/);
  assert.match(app, /function moveStockInventory\(id\)/);
  assert.match(app, /\.filter\(\(item\) => isShopInventoryItem\(item\)\)/);
  assert.match(app, /if \(stockItem && !isShopInventoryItem\(stockItem\)\)/);
  assert.match(app, /els\.inventoryLocationFilter\.addEventListener\("change", renderInventory\)/);
});

test("cash bouquet money becomes the linked voucher item cost", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.match(html, /ပန်းစည်းထဲထည့်သည့် ငွေသား/);
  assert.doesNotMatch(html, /name="productionCost"/);
  assert.match(app, /const bouquetCash = Number\(stockItem\?\.cashValue \|\| 0\);/);
  assert.match(app, /if \(bouquetCash > 0\) return bouquetCash;/);
  assert.match(app, /const isLegacyMoneyBouquet = stockItem\?\.itemType !== "sku" && isMoneyBouquetCategory\(stockItem\?\.category\);/);
  assert.match(app, /return isLegacyMoneyBouquet \? Number\(stockItem\?\.productionCost \|\| stockItem\?\.unitCost \|\| 0\) : 0;/);
  assert.match(app, /productionCost: Number\(item\.productionCost \|\| 0\)/);
  assert.match(app, /const unitCost = mode === "sku" \? Math\.max\(0, Number\(form\.unitCost\.value \|\| 0\)\) : cashValue;/);
  assert.match(app, /productionCost: unitCost,[\s\S]*?unitCost,/);
  assert.match(app, /CASH_FLOAT_START_DATE = "2026-09-16"/);
  assert.match(app, /ADMIN_CASH_START_DATE = "2026-10-01"/);
  assert.match(app, /ADMIN_CASH_FIRST_MONTH = CASH_FLOAT_START_DATE\.slice/);
  assert.match(app, /ADMIN_CASH_RESET_MONTH = "2026-12"/);
  assert.match(html, /cashFloatOpeningForm/);
});

test("cash float restarts on September 16 and deducts money bouquet items", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.match(app, /\.filter\(\(allocation\) => allocation\.allocationDate >= CASH_FLOAT_START_DATE\)/);
  assert.match(app, /const allocations = \(state\.cashFloatAllocations \|\| \[\]\)\.filter\(/);
  assert.match(app, /raw\.cashFloatOpeningUnsold\?\.effectiveDate === CASH_FLOAT_START_DATE/);
  assert.match(app, /function isCashFloatVoucherItem\(item, stockItems = state\.stock\)/);
  assert.match(app, /return code\.startsWith\("MM"\) \|\| isCashInventoryItem\(stockItem\);/);
  assert.match(app, /function cashFloatVoucherUsageDate\(sale\)/);
  assert.match(app, /function cashFloatVoucherValue\(sale, stockItems = state\.stock, asOfDate = today\)/);
  assert.match(app, /sale\?\.fulfillmentDate \|\| sale\?\.saleDate/);
  assert.match(app, /const bouquetCashUsed = bouquetUsed \+ voucherMmUsed;/);
  assert.match(app, /const used = bouquetCashUsed \+ wholesaleUsed \+ transfersOut;/);
  assert.match(app, /voucherMmValue > availableCashFloat/);
  assert.match(app, /type: "voucher-mm"/);
  assert.doesNotMatch(app, /status: isPrevious \? "အရင်စာရင်း" : "ငွေထုတ်ပေး"/);
  assert.match(app, /CASH_FLOAT_START_DATE} မတိုင်ခင် မရောင်းရသေးပန်းစည်းငွေ/);
  assert.match(html, /စတင်ရက်မတိုင်ခင် မရောင်းရသေးပန်းစည်းငွေ/);
  assert.match(html, /name="allocationDate" type="date" min="2026-09-16"/);
  assert.match(html, /name="effectiveDate" type="date" value="2026-09-16"/);
  assert.match(html, /name="effectiveDate" type="date" value="2026-10-01"/);
  assert.match(html, /id="adminCashMonth"[^>]*type="month"/);
  assert.match(html, /id="adminCashMonth"[^>]*min="2026-09"/);
  assert.match(html, /id="adminCashPreviousMonth"/);
  assert.match(html, /id="adminCashNextMonth"/);
  const cashSections = html.match(/<select id="adminCashSection"[\s\S]*?<\/select>/)?.[0] || "";
  for (const section of ["accounts", "production-transfer", "ledger", "usage", "daily"]) {
    assert.ok(cashSections.includes(`value="${section}"`));
  }
  assert.match(html, /id="adminCashEntry"[\s\S]*?id="adminCashTransferForm"[\s\S]*?id="adminDailyCashSaleForm"[^>]*hidden[\s\S]*?data-admin-cash-panel="accounts"/);
  assert.match(html, /data-admin-cash-panel="ledger"/);
  assert.match(html, /data-admin-cash-panel="production-transfer"/);
  assert.match(html, /name="productionOpening"/);
  assert.doesNotMatch(html, /name="productionOpening"[^>]*readonly/);
  assert.match(html, /name="transferDate" type="date" min="2026-10-01"/);
  assert.match(html, /id="adminCashManager"/);
  assert.match(html, /id="adminCashAccountsSection"/);
  assert.match(html, /Opening Balance ပြန်ပြင်ရန်/);
  assert.match(html, /id="adminBusinessCashBreakdown"/);
  assert.match(html, /name="businessOpeningCash"/);
  assert.match(html, /name="businessOpeningKpay"/);
  assert.match(html, /name="businessOpeningAyaPay"/);
  assert.match(html, /name="businessOpeningAyaBanking"/);
  assert.match(html, /name="businessOpeningWave"/);
  assert.match(html, /name="businessOpeningBanking"/);
  assert.match(html, /name="personalOpening"/);
  assert.match(html, /name="productionOpening"/);
  assert.match(html, /id="adminCashTransferForm"/);
  assert.match(html, /name="toBusinessChannel"/);
  assert.match(html, /id="adminDailyCashSaleForm"/);
  assert.match(html, /<option value="shortfall">Expense Shortfall<\/option>/);
  assert.doesNotMatch(html, /name="settlementType"/);
  assert.match(html, /id="adminExpenseShortfall"/);
  assert.match(html, /id="adminProductionCashUsage"/);
  assert.match(html, /Product Code \/ Voucher SKU MM/);
  assert.match(html, /id="dashboardHistoryPanel"/);
  assert.match(html, /id="dashboardLegacyHeader"/);
  assert.match(html, /id="dashboardMetricGrid"/);
  assert.match(html, /Cash Use \/ အပြင်ထုတ်/);
  assert.match(app, /function adminCashTotals\(/);
  assert.match(app, /adminCashPeriods: normalizeAdminCashPeriods/);
  assert.match(app, /function selectedAdminCashMonth\(\)/);
  assert.match(app, /function adminCashPeriodStart\(/);
  assert.match(app, /previousTotals\.productionAvailable/);
  assert.match(app, /Closing Balance ကို အလိုအလျောက်ယူထားသည်/);
  assert.match(app, /2026-09-16 မှ စတင်သော မူလ Production Cash စာရင်း/);
  assert.match(app, /els\.adminCashSection\?\.addEventListener\("change"/);
  assert.match(app, /productionCashUsageRows\(month\)/);
  assert.match(app, /const BUSINESS_CASH_CHANNELS = \[/);
  assert.match(app, /function normalizeBusinessCashBalances\(rawBalances, legacyCash = 0\)/);
  assert.match(app, /businessOpeningByChannel/);
  assert.match(app, /businessChannel: normalizeBusinessCashChannel/);
  assert.match(app, /toBusinessChannel: normalizeBusinessCashChannel/);
  assert.match(app, /function addAdminCashTransfer\(form, \{ newNotesDeposit = false \} = \{\}\)/);
  assert.match(app, /fromAccount === "business" && cashTransferNeedsBusinessNotes\(toAccount\)[\s\S]*?\? "cash"/);
  assert.match(app, /function syncAdminCashTransferChannel\(\)/);
  assert.match(app, /productionEffectiveDate: CASH_FLOAT_START_DATE/);
  assert.match(app, /function saveAdminDailyCashSale\(form, isShortfall = false\)/);
  assert.match(app, /function deleteAdminCashRecord\(type, id\)/);
  assert.match(app, /function productionCashUsageRows\(/);
  assert.match(app, /source: "Voucher SKU MM"/);
  assert.match(app, /cashFloatVoucherItemValue\(item\)/);
  assert.match(app, /const isAdminDashboard = currentStaff\(\)\?\.role === "admin"/);
  assert.match(app, /els\.dashboardLegacyHeader\.hidden = isAdminDashboard/);
  assert.match(app, /els\.dashboardMetricGrid\.hidden = isAdminDashboard/);
  assert.match(app, /els\.dashboardHistoryPanel\.hidden = isAdminDashboard/);
  assert.match(app, /els\.adminCashAccountsSection\.open = false/);
  assert.match(app, /els\.adminCashAccountsSection\.dataset\.month !== month/);
  assert.match(app, /`Daily Sales → \$\{businessCashAccountLabel\(item\.businessChannel\)\}`/);
  assert.match(app, /`\$\{businessCashAccountLabel\(item\.businessChannel\)\} → Expense Shortfall`/);
  assert.match(app, /item\.settlementType === "expense_shortfall" \? -1 : 1/);
  assert.match(app, /const expenseShortfall = cashClosings[\s\S]*?item\.settlementType === "expense_shortfall"[\s\S]*?els\.adminExpenseShortfall\.textContent = money\(accountTotals\.expenseShortfall\);/);
  assert.match(app, /state\.adminDailyCashSales\.unshift\(record\);/);
  assert.match(html, /id="dailyTransferPanel"/);
  assert.match(html, /id="dailyTransferButton"/);
  assert.match(html, /<details class="daily-transfer-panel"/);
  assert.match(app, /Adjustment \(\+\/−\)/);
  assert.match(app, /function dailyTransferBreakdown\(transferDate, includeEmpty = false\)/);
  assert.match(app, /function transferDailySummary\(\)/);
  assert.match(app, /dailyTransferId: transferId/);
  assert.match(app, /state\.adminDailyTransfers\.unshift/);
  assert.match(app, /function dailyTransferRowsFromEditor\(transferDate\)/);
  assert.match(app, /Daily Reconciliation Adjustment/);
  assert.doesNotMatch(app, /const existing = state\.adminDailyCashSales\.find\(\(item\) => item\.saleDate === saleDate\);/);
  assert.doesNotMatch(app, /\.slice\(0, 30\)/);
  assert.match(app, /amountPrefix: item\.settlementType === "expense_shortfall" \? "−" : ""/);
  assert.match(app, /source: allocation\.source === "personal" \? "personal" : "business"/);
  assert.doesNotMatch(html, /2026-08-11|၁၁ ရက်မတိုင်ခင်/);
});

test("money bouquet amount remains editable before Cash Float tracking starts", async () => {
  const app = await read("app.js");
  assert.match(
    app,
    /const isCashBouquet =\s*\(els\.stockMode\.value \|\| "floral"\) === "floral" && isMoneyBouquetCategory\(form\.category\.value\);/
  );
  assert.match(
    app,
    /const isCashFloatTracked =\s*isCashBouquet && normalizeDateValue\(form\.productionDate\.value\) >= CASH_FLOAT_START_DATE;/
  );
  assert.match(app, /if \(isCashFloatTracked && cashValue > availableCashFloat\)/);
});

test("stock edit keeps bouquet cash cost and accepts optional SKU unit cost", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  const saveStockEdit = app.match(/function saveStockEdit\(form\) \{[\s\S]*?function renderSaleItemMode/)[0];
  assert.doesNotMatch(html, /editStockProductionCostField/);
  assert.doesNotMatch(saveStockEdit, /form\.productionCost/);
  assert.match(saveStockEdit, /const unitCost = item\.itemType === "sku" \? Math\.max\(0, Number\(form\.unitCost\.value \|\| 0\)\) : cashValue;/);
  assert.match(saveStockEdit, /productionCost: unitCost,[\s\S]*?unitCost,/);
});

test("dashboard and report COGS preserve pending bouquet cash before and after code linking", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.match(html, /<span>Cost of Goods Sold<\/span>/);
  assert.doesNotMatch(html, /Cost of Goods Sold \(Bouquet Cash\)/);
  assert.match(app, /const cogs = soldItemCostForSales\(sales\)/);
  assert.match(app, /cashReceived - cogs - expenseTotal/);
  assert.match(app, /Total Cost of Goods Sold/);
  assert.match(app, /function savedSaleItemUnitCost\(item\)[\s\S]*pendingBouquetCash[\s\S]*savedUnitCost/);
  assert.match(app, /function resolvedSaleItemCostState\(item, stockItem\)[\s\S]*stockCost > 0 \? stockCost : pendingCost[\s\S]*"pending-cash"/);
  assert.match(app, /function repairSaleItemCostsFromStock\(items, stockItems = state\.stock, lookup = buildStockCostLookup\(stockItems\), saved = false\)[\s\S]*resolvedSaleItemCostState\(item, stockItem\)[\s\S]*item\.pendingBouquetCash = pendingBouquetCash/);
  assert.equal((app.match(/const resolvedCost = resolvedSaleItemCostState\(item, stockItem\);/g) || []).length >= 3, true);
  assert.match(app, /function saleProductionCost\(sale\) \{\s*return \(sale\.items \|\| \[\]\)\.reduce\(\(sum, item\) => sum \+ saleItemCost\(item\), 0\);\s*\}/);
});

test("cash reporting and Finance count voucher cost on the first positive payment date", async () => {
  const app = await read("app.js");
  assert.match(app, /function saleCostDate\(sale\) \{\s*return firstPaymentDate\(sale\) \|\| "";\s*\}/);
  assert.match(app, /function soldItemCostForSales\(sales\) \{[\s\S]*?if \(!firstPaymentDate\(sale\)\) return sum;[\s\S]*?saleProductionCost\(sale\)/);
  assert.match(app, /function renderFinance\(\)[\s\S]*?saleCostDate\(sale\)\.slice\(0, 7\) === month[\s\S]*?const cogs = soldItemCostForSales\(sales\)/);

  const firstPaymentDateSource = app.match(/function firstPaymentDate\(sale\) \{[\s\S]*?\n\}/)?.[0];
  const saleCostDateSource = app.match(/function saleCostDate\(sale\) \{[\s\S]*?\n\}/)?.[0];
  assert.ok(firstPaymentDateSource && saleCostDateSource);
  const context = {};
  vm.createContext(context);
  vm.runInContext(`${firstPaymentDateSource}\n${saleCostDateSource}\nthis.saleCostDate = saleCostDate;`, context);

  assert.equal(context.saleCostDate({ saleDate: "2026-10-20", payments: [] }), "");
  assert.equal(
    context.saleCostDate({
      saleDate: "2026-10-20",
      payments: [
        { paymentDate: "2026-10-23", amount: 0 },
        { paymentDate: "2026-10-22", amount: 100000 },
        { paymentDate: "2026-10-21", amount: 50000 },
      ],
    }),
    "2026-10-21"
  );
});

test("cash movement selector separates summary imports, business additions, shortfalls, and other records", async () => {
  const [html, app, styles] = await Promise.all([read("index.html"), read("app.js"), read("styles.css")]);
  assert.match(html, /<option value="production-transfer">Business → Production<\/option>/);
  assert.match(html, /data-admin-cash-panel="production-transfer"[\s\S]*?id="adminBusinessTransferLedger"/);
  assert.match(html, /<option value="summary-imports">စာရင်းချုပ်မှဝင်ငွေ<\/option>/);
  assert.match(html, /data-admin-cash-panel="summary-imports"[\s\S]*?id="adminCashSummaryImports"/);
  assert.match(html, /data-admin-cash-panel="business-added"[\s\S]*?id="adminCashBusinessAdded"/);
  assert.match(html, /data-admin-cash-panel="shortfall"[\s\S]*?id="adminCashShortfall"/);
  assert.match(html, /data-admin-cash-panel="ledger"[\s\S]*?id="adminCashLedger"/);
  assert.match(app, /isBusinessToProduction: item\.fromAccount === "business" && item\.toAccount === "production"/);
  assert.match(app, /const businessTransferRows = rows\.filter\(\(item\) => item\.isBusinessToProduction\);/);
  assert.match(app, /const summaryImportRows = rows\.filter\(\(item\) => item\.isDailySummary\);/);
  assert.match(app, /const businessAddedRows = rows\.filter\(\(item\) => item\.type === "sale" && item\.settlementType === "deposit"\);/);
  assert.match(app, /const shortfallRows = rows\.filter\(\(item\) => item\.type === "sale" && item\.settlementType === "expense_shortfall"\);/);
  assert.match(app, /const otherCashRows = rows\.filter\(\(item\) => !item\.isBusinessToProduction && !item\.isNewNotesTransfer && item\.type !== "sale"\);/);
  assert.match(app, /const rowsByDate = new Map\(\);/);
  assert.match(app, /<article class="admin-cash-daily-card/);
  assert.match(app, /data-toggle-admin-cash-card aria-expanded="false"/);
  assert.match(app, /class="admin-cash-daily-list" hidden/);
  assert.match(app, /details\.hidden = !willOpen;/);
  assert.match(app, /els\.adminBusinessTransferLedger, els\.adminCashSummaryImports, els\.adminCashBusinessAdded, els\.adminCashShortfall, els\.adminCashLedger/);
  assert.match(styles, /\.admin-cash-daily-grid \{[\s\S]*?grid-template-columns: 1fr;/);
  assert.match(styles, /\.admin-cash-daily-card \{/);
});

test("other cash movements separate summary imports, business additions, and shortfalls", async () => {
  const [html, app, styles] = await Promise.all([read("index.html"), read("app.js"), read("styles.css")]);
  assert.match(html, /data-admin-cash-panel="summary-imports"[\s\S]*?Daily Summary မှ Cash Management သို့/);
  assert.match(html, /data-admin-cash-panel="business-added"[\s\S]*?Business ပေါင်းစာရင်း/);
  assert.match(html, /data-admin-cash-panel="shortfall"[\s\S]*?Expense Shortfall စာရင်း/);
  assert.match(app, /isDailySummary: Boolean\(item\.dailyTransferId\)/);
  assert.match(app, /const summaryImportRows = rows\.filter\(\(item\) => item\.isDailySummary\);/);
  assert.match(app, /const businessAddedRows = rows\.filter\(\(item\) => item\.type === "sale" && item\.settlementType === "deposit"\);/);
  assert.match(app, /const shortfallRows = rows\.filter\(\(item\) => item\.type === "sale" && item\.settlementType === "expense_shortfall"\);/);
  assert.match(styles, /\.admin-cash-total-chip\.business-add strong/);
  assert.match(styles, /\.admin-cash-ledger-group\.from-summary/);
  assert.match(styles, /\.admin-cash-daily-row\.is-expense_shortfall/);
});

test("Accountant combines sale data entry and finance access without profit content", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.match(app, /staff\.name \|\| ""\)\.trim\(\)\.toLowerCase\(\) === "accountant"/);
  assert.match(app, /\["finance", "finance-details"\]\.includes\(permission\)/);
  assert.match(app, /accountant: \["sale", "stock", "sticker", "vouchers", "receivables", "codecheck", "production", "expense", "thadingyut", "fulfillment", "inventory", "reports", "finance", "finance-details", "home", "dashboard"\]/);
  assert.match(app, /manager: \[[^\]]*"finance", "finance-full", "profit"/);
  assert.match(app, /node\.hidden = !hasPermission\(node\.dataset\.contentPermission\)/);
  assert.match(html, /option value="accountant">Accountant - Finance \+ Sale<\/option>/);
  assert.equal((html.match(/data-content-permission="profit"/g) || []).length, 3);
  assert.match(html, /class="chocolate-profit-summary"[^>]*data-report-sensitive/);
});

test("login identity is isolated from shared business data and persists on its browser device", async () => {
  const app = await read("app.js");
  assert.match(app, /const AUTH_SESSION_KEY = "b3-floral-auth-device-v3"/);
  assert.match(app, /const LEGACY_AUTH_SESSION_KEY = "b3-floral-auth-session-v2"/);
  assert.match(app, /const initialDeviceSession = staffSessionEnabled \? \{ staffId: "" \} : loadDeviceSession\(\)/);
  assert.match(app, /state\.currentStaffId = initialDeviceSession\.staffId/);
  assert.match(app, /localStorage\.getItem\(AUTH_SESSION_KEY\)[\s\S]*sessionStorage\.getItem\(LEGACY_AUTH_SESSION_KEY\)/);
  assert.match(app, /localStorage\.setItem\(AUTH_SESSION_KEY, JSON\.stringify\(\{ staffId: staff\.id, staffName: staff\.name \|\| "" \}\)\)/);
  assert.match(app, /localStorage\.removeItem\(AUTH_SESSION_KEY\)/);
  assert.match(app, /sessionStorage\.removeItem\(LEGACY_AUTH_SESSION_KEY\)/);
  assert.match(app, /const \{ currentStaffId, \.\.\.businessState \} = state;[\s\S]*JSON\.stringify\(businessState\)/);
  assert.match(app, /function sharedStatePayload\(\) \{[\s\S]*const \{ currentStaffId, \.\.\.sharedState \} = state/);
  assert.match(app, /currentStaffId: ""/);
  assert.match(app, /saveDeviceSession\(staff\)/);
  assert.match(app, /saveDeviceSession\(null\)/);
  assert.match(app, /const staffByName = session\.staffName[\s\S]*state\.currentStaffId = staffByName\.id;[\s\S]*saveDeviceSession\(staffByName\)/);
  assert.match(app, /toLowerCase\(\) === "accountant"[\s\S]*\? "accountant"/);
});

test("accountant export creates one ledger sheet per payment type", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.match(html, /option value="accounting_sales">Payment Ledger Sheets \(Accountant\)<\/option>/);
  assert.match(html, /option value="excel">Excel Workbook \(\.xls\)<\/option>/);
  assert.match(html, /id="exportSalePerson"/);
  assert.match(html, /id="reportExportButton">Excel Export<\/button>/);
  assert.match(app, /function accountingSalesExport\(startDate, endDate, salePerson = "all"\)/);
  assert.match(app, /const paymentDetailHeaders = \["Vr No\.", "Date", "Description \/ Items", "Total Sale", "Received", "Balance"\]/);
  assert.match(app, /const voucherSummaryHeaders = \["Vr No\.", "Total Sale", "Total Received", "Payment Type\(s\)", "Balance", "Has Balance"\]/);
  assert.match(app, /const paymentSummaryHeaders = \["Payment Type", "Voucher Count", "Payment Count", "Total Received"\]/);
  assert.match(app, /\{ paymentType: "Cash", name: "Cash" \}/);
  assert.match(app, /\{ paymentType: "KBZPay", name: "KBZ Pay" \}/);
  assert.match(app, /\{ paymentType: "AYA Pay", name: "AYA Pay" \}/);
  assert.match(app, /\{ paymentType: "WavePay", name: "Wave Pay" \}/);
  assert.match(app, /\{ paymentType: "Bank Transfer", name: "Banking" \}/);
  assert.match(app, /const paymentDate = payment\.paymentDate \|\| sale\.saleDate \|\| ""/);
  assert.match(app, /!inDateRange\(paymentDate, startDate, endDate\)/);
  assert.match(app, /accountingSaleDescription\(sale\)/);
  assert.match(app, /balance = Math\.max\(0, balance - received\)/);
  assert.match(app, /name: "Voucher Summary"/);
  assert.match(app, /name: "Payment Summary"/);
  assert.match(app, /summaryBalance > 0 \? "Yes" : "No"/);
  assert.match(app, /sheets,/);
  assert.match(app, /downloadExcelWorkbook\(`\$\{filenameBase\}\.xls`/);
});

test("accountant payment ledgers split a voucher and carry its balance across sheets", async () => {
  const app = await read("app.js");
  const start = app.indexOf("const accountingPaymentSheets = [");
  const end = app.indexOf("function normalizedSalesProductText", start);
  assert.ok(start >= 0 && end > start);
  const context = {
    state: {
      sales: [{
        voucherNumber: "V-100",
        salePerson: "Aye",
        saleDate: "2026-09-01",
        totalPrice: 150000,
        items: [
          { productCode: "F001", description: "Rose bouquet", quantity: 1 },
          { productCode: "", description: "Delivery", quantity: 1 },
        ],
        payments: [
          { paymentDate: "2026-09-01", paymentType: "Cash", amount: 50000 },
          { paymentDate: "2026-09-02", paymentType: "KBZPay", amount: 100000 },
        ],
      }],
    },
    normalizeCode: (value) => String(value || "").trim().toUpperCase(),
    inDateRange: (date, from, to) => (!from || date >= from) && (!to || date <= to),
    sectionRow: (label) => [`__SECTION__:${label}`],
  };
  vm.createContext(context);
  vm.runInContext(`${app.slice(start, end)}\nglobalThis.result = accountingSalesExport("2026-09-01", "2026-09-02");`, context);
  assert.equal(JSON.stringify(context.result.sheets.map((sheet) => sheet.name)), JSON.stringify(["Voucher Summary", "Payment Summary", "Cash", "KBZ Pay", "AYA Pay", "Wave Pay", "Banking"]));
  assert.deepEqual(Array.from(context.result.sheets[0].rows[0]), ["V-100", 150000, 150000, "Cash: 50,000 | KBZ Pay: 100,000", 0, "No"]);
  assert.deepEqual(Array.from(context.result.sheets[1].rows[0]), ["Cash", 1, 1, 50000]);
  assert.deepEqual(Array.from(context.result.sheets[1].rows[1]), ["KBZ Pay", 1, 1, 100000]);
  assert.equal(context.result.sheets[2].rows[0][4], 50000);
  assert.equal(context.result.sheets[2].rows[0][5], 100000);
  assert.equal(context.result.sheets[3].rows[0][4], 100000);
  assert.equal(context.result.sheets[3].rows[0][5], 0);
  assert.match(context.result.sheets[2].rows[0][2], /F001 - Rose bouquet x1/);
  assert.match(context.result.sheets[2].rows[0][2], /Delivery x1/);
  assert.equal(context.result.sheets[6].rows.length, 0);
});

test("accountant finance view only exposes receivable, payable, and inventory summaries", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.match(app, /admin: \[[^\]]*"finance", "finance-full", "profit"/);
  assert.match(app, /manager: \[[^\]]*"finance", "finance-full", "profit"/);
  assert.doesNotMatch(app, /accountant: \[[^\]]*"finance-full"/);
  assert.match(html, /finance-period-control" data-content-permission="finance-full"/);
  assert.match(html, /finance-metric--balance" data-content-permission="finance-full"/);
  assert.match(html, /finance-metric--position" data-content-permission="finance-full"/);
  assert.match(html, /finance-columns" data-content-permission="finance-full"/);
});

test("accountant finance identifies receivable and payable vouchers", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  assert.match(html, /data-content-permission="finance-details"/);
  assert.match(html, /id="financeAccountantReceivableRows"/);
  assert.match(html, /id="financeAccountantPayableRows"/);
  assert.match(app, /function renderAccountantFinanceDetails\(\)/);
  assert.match(app, /\.filter\(\(sale\) => saleBalance\(sale\) > 0\)/);
  assert.match(app, /\.filter\(\(sale\) => voucherCostPayable\(sale\) > 0\)/);
  assert.match(app, /renderAccountantFinanceDetails\(\);/);
});

test("cloud sync is paginated, privately bootstrapped, and conserves D1 reads", async () => {
  const app = await read("app.js");
  assert.match(app, /SHARED_SYNC_ACTIVE_POLL_MS = 120000/);
  assert.match(app, /SHARED_SYNC_HIDDEN_POLL_MS = 600000/);
  assert.match(app, /fetchSyncPage/);
  assert.match(app, /entitiesHasMore/);
  assert.match(app, /cachedBusinessDataAvailable/);
  assert.match(app, /offline: cachedBusinessDataAvailable/);
  assert.match(app, /function fetchFullSharedState\(\)/);
  assert.match(app, /bootstrap: "full-state"/);
  assert.doesNotMatch(app, /Recovery bootstrap unavailable; using full cloud sync/);
  assert.match(app, /Never replace a device's newer cached work/);
  assert.match(app, /recovery: true/);
  assert.match(app, /function startSharedSync\(\)[\s\S]*?pullSharedStateAndReschedule\(\);[\s\S]*?pageshow[\s\S]*?refreshSharedSyncIfStale/);
  assert.doesNotMatch(app, /pageshow[^\n]*initial: true/);
  assert.doesNotMatch(app, /setInterval\(\(\) => pullSharedState\(\), 1500\)/);
});

test("worker exposes paginated sync, health metrics, and security headers", async () => {
  const worker = await read("cloudflare/worker.js");
  assert.match(worker, /snapshotVersion/);
  assert.match(worker, /SYNC_PAGE_SIZE_DEFAULT = 2000/);
  assert.match(worker, /sync_write_failed/);
  assert.match(worker, /D1_DAILY_READ_LIMIT/);
  assert.match(worker, /sync_read_failed/);
  assert.match(worker, /Strict-Transport-Security/);
  assert.match(worker, /Content-Security-Policy/);
});

test("cloud sync prevents stale sales and deleted vouchers from being resurrected", async () => {
  const worker = await read("cloudflare/worker.js");
  assert.match(worker, /excluded\.section <> 'sales'/);
  assert.match(worker, /app_entities\.deleted = 0/);
  assert.match(worker, /unixepoch\(json_extract\(excluded\.data, '\$\.updatedAt'\)\)/);
  assert.match(worker, /unixepoch\(json_extract\(app_entities\.data, '\$\.createdAt'\)\)/);
});

test("cloud sync rejects a stale stock move without partially saving its voucher or expense", async () => {
  const worker = await read("cloudflare/worker.js");
  const source = ["advanceSyncVersion", "dataVersionQuery", "currentDataVersion", "patchEntityKey", "writeEntityPatchData"]
    .map((name) => {
      const start = worker.search(new RegExp(`(?:async )?function ${name}\\(`));
      return worker.slice(start, worker.indexOf("\n}", start) + 2);
    }).join("\n");
  const sandbox = vm.createContext({ logWorkerEvent() {} });
  vm.runInContext(source, sandbox);
  const db = new DatabaseSync(":memory:");
  try {
    for (const file of ["0001_app_state.sql", "0002_entity_sync.sql", "0003_unique_sale_voucher.sql"]) {
      db.exec(await read(`cloudflare/migrations/${file}`));
    }
    const env = { DB: {
      prepare(sql) {
        const statement = db.prepare(sql);
        return { bind: (...params) => ({
          execute() {
            const before = db.prepare("SELECT total_changes() AS count").get().count;
            const results = statement.all(...params);
            const changes = db.prepare("SELECT total_changes() AS count").get().count - before;
            return { results, meta: { changes } };
          },
        }) };
      },
      async batch(statements) {
        db.exec("BEGIN");
        try {
          const results = statements.map((statement) => statement.execute());
          db.exec("COMMIT");
          return results;
        } catch (error) {
          db.exec("ROLLBACK");
          throw error;
        }
      },
    } };
    const original = { id: "stock-a", productCode: "A", inventoryLocation: "pending" };
    const { cursor } = await sandbox.writeEntityPatchData({ arrays: { stock: { upserts: [original] } } }, env);
    const moved = { ...original, inventoryLocation: "shop" };
    await sandbox.writeEntityPatchData({ arrays: { stock: { upserts: [moved] } } }, env, {}, cursor);
    const stale = { arrays: {
      expenses: { upserts: [{ id: "expense-a", amount: 1000 }] },
      sales: { upserts: [{ id: "sale-a", voucherNumber: "A-01" }] },
      stock: { upserts: [original] },
    } };
    await assert.rejects(sandbox.writeEntityPatchData(stale, env, {}, cursor), /CHECK constraint failed: id = 1/);
    const rows = db.prepare("SELECT section, data FROM app_entities").all();
    assert.equal(rows.length, 1);
    assert.equal(rows[0].section, "stock");
    assert.deepEqual(JSON.parse(rows[0].data), moved);
  } finally {
    db.close();
  }
});

test("Notion workflow sync remains available in code but is disabled and unscheduled", async () => {
  const [worker, wrangler] = await Promise.all([read("cloudflare/worker.js"), read("wrangler.jsonc")]);
  assert.match(worker, /NOTION_API_VERSION = "2026-03-11"/);
  assert.match(worker, /NOTION_SYNC_ENABLED = false/);
  assert.match(worker, /status === "done"[\s\S]*?return "Done"/);
  assert.match(worker, /status === "accepted" \|\| status === "making"[\s\S]*?return "Working"/);
  assert.match(worker, /return "Ordered"/);
  assert.match(worker, /url\.pathname === "\/api\/notion\/sync"/);
  assert.match(worker, /async scheduled\(_controller, env, ctx\)/);
  assert.match(worker, /payload\?\.patch\?\.arrays\?\.productionOrders/);
  assert.match(worker, /function notionDashboardMetrics\(state\)/);
  assert.match(worker, /notion_owner_dashboard_sync/);
  assert.match(worker, /syncNotionOperations\(env\)/);
  assert.doesNotMatch(worker, /secret_[A-Za-z0-9]+/);
  assert.match(wrangler, /"NOTION_PRODUCTION_DATABASE_ID": "3ce1c942022e80ecad54d11bdfa8ecbb"/);
  assert.match(wrangler, /"NOTION_OWNER_DASHBOARD_PAGE_ID": "3ce1c942022e8090acd9fead57ccf753"/);
  assert.doesNotMatch(wrangler, /"crons"/);
});

test("voucher numbers open the shared voucher summary popup across sale workflows", async () => {
  const app = await read("app.js");
  const receivables = app.match(/function renderReceivables\(\)[\s\S]*?function renderReceivablePaymentModal/)[0];
  const fulfillment = app.match(/function renderFulfillmentTable\(\)[\s\S]*?function thadingyutOrderRowHtml/)[0];
  const codeCheck = app.match(/function renderCodeCheckTable\(\)[\s\S]*?function markSavedSaleItemCodeNotRequired/)[0];

  assert.match(app, /function voucherPopupButton\(sale, fallback = "-"\)/);
  assert.match(app, /data-view-voucher="\$\{escapeHtml\(sale\.id\)\}"/);
  assert.match(receivables, /voucherPopupButton\(sale\)/);
  assert.match(fulfillment, /voucherPopupButton\(sale\)/);
  assert.match(codeCheck, /voucherPopupButton\(sale\)/);
  assert.match(app, /document\.addEventListener\("click", \(event\) => \{[\s\S]*?\[data-view-voucher\][\s\S]*?openPaymentHistoryModal/);
  assert.match(app, /Pickup \/ Delivery: \$\{escapeHtml\(fulfillmentDueDate\(sale\)/);
});

test("sticker printing hides the application shell and prints one 60x38 label per page", async () => {
  const [app, styles] = await Promise.all([read("app.js"), read("styles.css")]);
  const finalPrintOverride = styles.match(/sticker-print-final-v2[\s\S]*$/)?.[0] || "";
  assert.match(app, /function stickerDescription\(item\)[\s\S]*?`\$\{description\} \(\$\{paperColor\}\)`/);
  assert.match(app, /<small>\$\{escapeHtml\(stickerDescription\(item\)\)\}<\/small>/);
  assert.match(app, /wrapCanvasText\(context, stickerDescription\(item\),/);
  assert.match(app, /els\.labelDescription\.textContent = stickerDescription\(item\);/);
  assert.match(app, /function stickerPriceCode\(item\)[\s\S]*?const salePrice = Number\(item\?\.salePrice \|\| 0\);[\s\S]*?`88\$\{Math\.max\(0, Math\.round\(salePrice\)\)\}66`/);
  assert.match(app, /<b>\$\{escapeHtml\(stickerPriceCode\(item\)\)\}<\/b>/);
  assert.match(app, /drawLine\(stickerPriceCode\(item\), priceSize, 900\)/);
  assert.match(app, /els\.labelPrice\.textContent = stickerPriceCode\(item\);/);
  assert.match(finalPrintOverride, /@page\s*\{[\s\S]*?size: 60mm 38mm;[\s\S]*?margin: 0;/);
  assert.match(finalPrintOverride, /body > :not\(#printArea\)\s*\{[\s\S]*?display: none !important;/);
  assert.match(finalPrintOverride, /body > #printArea\s*\{[\s\S]*?display: block !important;/);
  assert.match(finalPrintOverride, /#printArea > \.print-label\s*\{[\s\S]*?display: grid !important;[\s\S]*?width: 60mm !important;[\s\S]*?height: 38mm !important;[\s\S]*?break-after: page;/);
  assert.match(finalPrintOverride, /#printArea > \.print-label > \.label-barcode\s*\{[\s\S]*?display: block !important;[\s\S]*?height: 9mm !important;/);
  assert.match(finalPrintOverride, /#printArea > \.print-label > small\s*\{[\s\S]*?font-size: 12px !important;[\s\S]*?font-weight: 700 !important;/);
});

test("quick sticker stays outside the reset fields and prints only the latest Stock entry", async () => {
  const [html, app] = await Promise.all([read("index.html"), read("app.js")]);
  const stockView = html.match(/<section[^>]*id="stock"[\s\S]*?<\/section>/)?.[0];
  const preEntryControls = stockView.slice(0, stockView.indexOf('<form class="form-grid" id="stockForm"'));
  for (const id of ["printLatestButton", "openStickerButton"]) {
    assert.ok(preEntryControls.includes(`id="${id}"`));
    assert.equal(html.split(`id="${id}"`).length, 2);
  }

  const newest = { id: "new", createdAt: "2026-12-12T10:00:00Z" };
  const old = { id: "old", createdAt: "2026-12-10T10:00:00Z" };
  let click;
  let printed = 0;
  let labels = [];
  const ctx = vm.createContext({
    state: { stock: [old, newest] },
    latestStockEntryId: "",
    els: { printLatestButton: { addEventListener: (_event, handler) => { click = handler; } }, stockStatus: {} },
    applyStickerSettings() {},
    renderPrintArea: (items) => { labels = items; },
    window: { print: () => { printed += 1; } },
  });
  vm.runInContext([
    app.match(/^function latestStockForSticker\([\s\S]*?^}/m)[0],
    app.match(/^if \(els\.printLatestButton\) \{[\s\S]*?^}/m)[0],
  ].join("\n"), ctx);
  click();
  assert.equal(labels.length, 1);
  assert.equal(labels[0], newest);
  ctx.latestStockEntryId = old.id;
  click();
  assert.equal(labels[0], old);
  assert.equal(printed, 2);
});

