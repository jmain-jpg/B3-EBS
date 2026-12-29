import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const read = (name) => readFile(new URL(`../${name}`, import.meta.url), "utf8");

test("production timestamps preserve first milestones and record reopening history", async () => {
  const app = await read("app.js");
  const source = app.slice(app.indexOf("function recordProductionOrderStatus("), app.indexOf("function updateProductionOrderStatus("));
  const context = { currentStaff: () => ({ id: "staff-1", name: "Tester" }) };
  vm.createContext(context);
  vm.runInContext(source, context);
  const order = { status: "new" };
  const statuses = ["new", "making", "ready_for_code", "done", "making", "done"];
  statuses.forEach((status, index) => context.recordProductionOrderStatus(order, status, `time-${index}`));
  assert.equal(order.orderedAt, "time-0");
  assert.equal(order.makingStartedAt, "time-1");
  assert.equal(order.readyForCodeAt, "time-2");
  assert.equal(order.completedAt, "time-3");
  assert.equal(order.statusHistory.length, 6);
  assert.equal(order.statusHistory[4].from, "done");
  assert.equal(order.statusHistory[5].at, "time-5");
  assert.equal(order.statusHistory[5].staffId, "staff-1");
  context.recordProductionOrderStatus(order, "done", "duplicate");
  assert.equal(order.statusHistory.length, 6);
});

test("voucher deletion removes only linked production jobs and cancels their stock entry", async () => {
  const app = await read("app.js");
  const source = app.slice(app.indexOf("function removeProductionOrdersForVoucher("), app.indexOf("function deleteVoucher("));
  let cancelled = false;
  const context = {
    state: { productionOrders: [
      { id: "a", sourceSaleId: "sale-1", voucherNumber: "old" },
      { id: "b", voucherNumber: " V001 " },
      { id: "c", sourceSaleId: "sale-2", voucherNumber: "V001" },
      { id: "d", voucherNumber: "V002" },
    ] },
    linkingProductionOrderId: "a",
    cancelProductionCodeEntry: () => { cancelled = true; },
  };
  vm.createContext(context);
  vm.runInContext(source, context);
  const removed = context.removeProductionOrdersForVoucher({ id: "sale-1", voucherNumber: "v001" });
  assert.deepEqual(Array.from(removed, (order) => order.id), ["a", "b"]);
  assert.deepEqual(Array.from(context.state.productionOrders, (order) => order.id), ["c", "d"]);
  assert.equal(cancelled, true);
});

test("saving a voucher queues linked jobs for code-pending bouquets without duplicates", async () => {
  const app = await read("app.js");
  const lookup = app.slice(app.indexOf("function productionOrderForSaleItem("), app.indexOf("function productionOrderBadge("));
  const queue = app.slice(app.indexOf("function addVoucherProductionOrders("), app.indexOf("function sendProductionOrder("));
  const state = { productionOrders: [{ id: "manual-job", sourceSaleItemId: "already-sent", status: "making" }] };
  let nextItem = 0;
  const context = vm.createContext({
    state,
    productionOrdersEnabled: true,
    currentStaff: () => ({ name: "Seller" }),
    today: "2026-12-12",
    saleItemRequiresCode: (item) => item.requiresCode,
    productionJobNumber: (order) => `JOB-${order.id}`,
    recordProductionOrderStatus: () => {},
    uid: (prefix) => `${prefix}-${++nextItem}`,
  });
  vm.runInContext(lookup + queue, context);

  const sale = {
    id: "sale-1",
    voucherNumber: "V-85",
    salePerson: "Seller",
    updatedAt: "2026-12-12T08:00:00Z",
    fulfillmentDate: "2026-12-14",
    items: [
      { id: "pending", requiresCode: true, quantity: 2, price: 100000, cost: 60000, productionPhotos: [{ name: "ref.jpg" }] },
      { id: "already-sent", requiresCode: true, quantity: 1 },
      { id: "in-stock", requiresCode: true, productCode: "M100" },
      { id: "fee", requiresCode: false },
    ],
  };
  const orders = context.addVoucherProductionOrders(sale);
  assert.equal(orders.length, 2);
  assert.deepEqual(Array.from(orders, (order) => order.sourceSaleItemId), ["pending", "item-1"]);
  assert.ok(orders.every((order) => order.productionBatchId === "pending"));
  assert.ok(orders.every((order) => order.sourceSaleId === sale.id && order.voucherNumber === sale.voucherNumber));
  assert.ok(orders.every((order) => order.fulfillmentDate === sale.fulfillmentDate && order.items[0].quantity === 1));
  assert.ok(orders.every((order) => order.photos[0].name === "ref.jpg"));
  const pieces = sale.items.slice(0, 2);
  assert.equal(pieces.reduce((total, item) => total + item.price, 0), 100000);
  assert.equal(pieces.reduce((total, item) => total + item.cost, 0), 60000);
  assert.ok(pieces.every((item) => !Object.hasOwn(item, "productionPhotos")));
  assert.equal(context.addVoucherProductionOrders(sale).length, 0);
  assert.equal(state.productionOrders.length, 3);

  Object.assign(sale.items[0], { quantity: 2, price: 100000, cost: 60000 });
  const extraOrders = context.addVoucherProductionOrders(sale);
  assert.deepEqual(Array.from(extraOrders, (order) => order.sourceSaleItemId), ["item-2"]);
  assert.equal(extraOrders[0].productionBatchId, "pending");
  assert.equal(extraOrders[0].photos[0].name, "ref.jpg");
  assert.equal(state.productionOrders.length, 4);
  assert.equal(context.addVoucherProductionOrders(sale).length, 0);

  assert.match(app, /productionOrders = addVoucherProductionOrders\(sale\);[\s\S]*?saveState\(\);/);
  assert.doesNotMatch(app, /data-send-production-item/);
});

test("Production shows ten wholesale units on one card and accepts only pending jobs from that line", async () => {
  const app = await read("app.js");
  const renderStart = app.indexOf("function productionOrderBatchKey(");
  const renderEnd = app.indexOf("function canCompleteUnlinkedProductionOrder(");
  const batch = Array.from({ length: 10 }, (_, index) => ({
    id: `order-${index}`, sourceSaleId: "sale-1", productionBatchId: "line-1", voucherNumber: "V-10",
    items: [{ description: "Chocolate bouquet" }], status: "new", due: "2026-12-28",
  }));
  const unrelated = [
    { ...batch[0], id: "same-name", productionBatchId: "line-2", status: "new" },
    { ...batch[0], id: "other-sale", sourceSaleId: "sale-2", status: "new" },
    { ...batch[0], id: "legacy", productionBatchId: "", status: "new" },
  ];
  const state = { productionOrders: [...batch, ...unrelated] };
  const list = { querySelectorAll: () => [], innerHTML: "" };
  let saves = 0;
  const context = vm.createContext({
    state,
    els: {
      productionOrderList: list, productionOrderSearch: { value: "" }, productionOrderDateFilter: { value: "" },
      productionOrderFilters: {
        querySelector: () => ({ dataset: { productionFilter: "open" } }),
        querySelectorAll: () => [],
      },
    },
    yangonCalendarDate: () => "2026-12-27",
    productionDueGroup: (order) => order.status === "done" ? "done" : "upcoming",
    productionOrderCounts: () => ({}),
    productionDueDate: (order) => order.due,
    isProductionOrderUrgent: () => false,
    productionJobNumber: (order) => order.id,
    productionOrderStatusLabel: String,
    productionOrderUrgencyLabel: () => "",
    productionOrderColumn: (status) => status === "new" ? "order" : status,
    productionOrderLinkTarget: (order) => ({ item: { id: order.id } }),
    canCompleteProductionOrderManually: () => false,
    hasPermission: (key) => key === "production",
    voucherPopupButtonByNumber: String,
    escapeHtml: (value) => String(value).replaceAll('"', "&quot;"),
    currentStaff: () => ({ id: "production-1" }),
    saveState: () => { saves += 1; },
    renderNavBadges() {},
    renderHome() {},
  });
  vm.runInContext(app.slice(renderStart, renderEnd), context);
  context.renderProductionOrders();
  assert.equal(list.innerHTML.match(/<article/g).length, 4);
  assert.match(list.innerHTML, /Qty 10/);
  assert.match(list.innerHTML, /10 စည်းလုံး လက်ခံမယ်/);
  assert.equal(list.innerHTML.match(/class="production-batch-member"/g).length, 10);

  batch[0].status = "done";
  batch[0].assignedProductCode = "F100";
  batch[1].status = "ready_for_code";
  context.updateProductionBatchStatus(batch[2].id, "making");
  assert.equal(saves, 1);
  assert.equal(batch[0].status, "done");
  assert.equal(batch[1].status, "ready_for_code");
  assert.ok(batch.slice(2).every((order) => order.status === "making" && order.statusHistory[0].staffId === "production-1"));
  assert.ok(unrelated.every((order) => order.status === "new"));
  assert.doesNotMatch(list.innerHTML, /data-accept-production-batch/);
  assert.match(list.innerHTML, /<details[^>]+data-production-batch[^>]*>[\s\S]*?F100/);
  assert.doesNotMatch(list.innerHTML.split("<details")[0], /F100/);
  assert.match(list.innerHTML, /data-production-open-stock="order-1"/);
  context.updateProductionBatchStatus(batch[2].id, "making");
  assert.equal(saves, 1);
  batch[0].status = "making";
  delete batch[0].assignedProductCode;
  context.renderProductionOrders();
  assert.match(list.innerHTML, /data-ready-production-batch="order-0"/);
  context.updateProductionBatchStatus(batch[0].id, "ready_for_code");
  assert.equal(saves, 2);
  assert.ok(batch.every((order) => order.status === "ready_for_code"));
  assert.match(list.innerHTML, /data-production-batch-sku="order-0"/);
});

test("linking already sold stock completes only the exact voucher item order", async () => {
  const app = await read("app.js");
  const source = app.slice(app.indexOf("function recordProductionOrderStatus("), app.indexOf("function updateProductionOrderStatus("));
  const context = vm.createContext({
    productionOrdersEnabled: true,
    currentStaff: () => ({ id: "cashier", name: "Cashier" }),
    isShopInventoryItem: () => true,
  });
  vm.runInContext(source, context);
  const sale = { id: "sale-1", voucherNumber: "3652", updatedAt: "2026-12-27T08:00:00Z", items: [
    { id: "basket", type: "stock", productCode: "M1680", stockId: "stock-1" },
    { id: "bouquet", type: "manual", requiresCode: true },
  ] };
  const stock = [{ id: "stock-1", productCode: "M1680", status: "sold", saleId: "sale-1", quantityAvailable: 0 }];
  const basket = { id: "job-1", sourceSaleId: "sale-1", sourceSaleItemId: "basket", status: "ready_for_code" };
  const other = [
    { id: "job-2", sourceSaleId: "sale-1", sourceSaleItemId: "bouquet", status: "new" },
    { id: "job-3", voucherNumber: "3652", sourceSaleId: "another-sale", sourceSaleItemId: "basket", status: "making" },
  ];
  context.completeVoucherOrdersFromStock(sale, stock, [basket, ...other]);
  assert.equal(basket.status, "done");
  assert.equal(basket.assignedProductCode, "M1680");
  assert.equal(basket.linkedSaleItemId, "basket");
  assert.equal(basket.statusHistory.length, 1);
  assert.deepEqual(other.map((job) => job.status), ["new", "making"]);
  assert.equal(stock[0].quantityAvailable, 0);
  context.completeVoucherOrdersFromStock(sale, stock, [basket, ...other]);
  assert.equal(basket.statusHistory.length, 1);
});

test("only legacy ready jobs without a voucher-item link can be marked done manually", async () => {
  const app = await read("app.js");
  const source = app.match(/^function canCompleteUnlinkedProductionOrder\([\s\S]*?^}/m)[0];
  const context = vm.createContext({});
  vm.runInContext(source, context);
  const legacy = { status: "ready_for_code" };
  assert.equal(context.canCompleteUnlinkedProductionOrder(legacy, null), true);
  assert.equal(context.canCompleteUnlinkedProductionOrder(legacy, { item: {} }), false);
  assert.equal(context.canCompleteUnlinkedProductionOrder({ ...legacy, sourceSaleId: "sale-1" }, null), false);
  assert.equal(context.canCompleteUnlinkedProductionOrder({ ...legacy, sourceSaleItemId: "item-1" }, null), false);
  assert.equal(context.canCompleteUnlinkedProductionOrder({ status: "making" }, null), false);
});

test("a reopened job can return to Done only with its original voucher-item code link", async () => {
  const app = await read("app.js");
  const source = app.slice(app.indexOf("function recordProductionOrderStatus("), app.indexOf("async function startProductionCodeEntry("));
  const order = {
    id: "job-1", linkedSaleId: "sale-1", linkedSaleItemId: "item-1",
    assignedProductCode: "M1976", status: "ready_for_code",
    completedAt: "2026-12-12T08:00:00Z",
  };
  const item = { id: "item-1", productCode: "M1976" };
  const sale = { id: "sale-1", items: [item, { id: "another-pending-item" }] };
  let saved = 0;
  const context = vm.createContext({
    state: { productionOrders: [order], sales: [sale] },
    pendingCodeItemsForSale: (record) => record.items.filter((entry) => !entry.productCode),
    currentStaff: () => ({ id: "prod", name: "Production" }),
    productionJobNumber: () => "JOB-1",
    confirm: () => true,
    renderProductionOrders() {},
    renderHome() {},
    saveState() { saved += 1; },
  });
  vm.runInContext(source, context);
  assert.equal(context.productionOrderLinkTarget(order), null);
  item.productCode = "OTHER";
  context.updateProductionOrderStatus(order.id, "done");
  assert.equal(saved, 0);
  item.productCode = "M1976";
  order.status = "making";
  context.updateProductionOrderStatus(order.id, "done");
  assert.equal(saved, 1);
  assert.equal(order.status, "done");
  assert.equal(order.completedAt, "2026-12-12T08:00:00Z");
  assert.equal(item.productCode, "M1976");
});

test("the voucher keeps its production confirmation after a code is linked and the job is done", async () => {
  const app = await read("app.js");
  const source = app.slice(app.indexOf("function productionOrderForSaleItem("), app.indexOf("function codeCheckAttentionCount("));
  const order = {
    id: "job-1",
    jobNumber: "JOB-261212-123",
    sourceSaleItemId: "item-1",
    voucherNumber: "V-Original",
    status: "new",
  };
  const context = vm.createContext({
    state: { productionOrders: [
      order,
      { id: "job-2", voucherNumber: "V-Original", items: [{ id: "unrelated" }], status: "making" },
    ] },
    editingSaleId: "",
    escapeHtml: String,
    productionJobNumber: (job) => job.jobNumber,
    productionOrderStatusLabel: (status) => ({ new: "New", done: "Done" })[status],
  });
  vm.runInContext(source, context);
  const item = { id: "item-1" };
  assert.equal(context.productionOrderForSaleItem(item, "V-Original"), order);
  assert.match(context.productionOrderBadge(order), /Production တင်ပြီး[\s\S]*JOB-261212-123 · New/);
  item.productCode = "M1974";
  order.status = "done";
  assert.equal(context.productionOrderForSaleItem(item, "V-Renamed"), order);
  assert.match(context.productionOrderBadge(order), /JOB-261212-123 · Done/);
  assert.equal(context.productionOrderForSaleItem({ id: "item-3" }, "V-Original"), null);
});

test("production jobs have human-readable temporary numbers and detailed statuses", async () => {
  const app = await read("app.js");
  assert.match(app, /function productionJobNumber\(order = \{\}\)/);
  assert.match(app, /JOB-\$\{compactDate\}-\$\{token\}/);
  assert.match(app, /ready_for_code: "Ready for Code"/);
  assert.match(app, /data-production-status="\$\{order\.id\}\|making"/);
  assert.match(app, /data-production-status="\$\{order\.id\}\|ready_for_code"/);
});

test("the production inbox prioritizes outstanding overdue jobs using Yangon dates", async () => {
  const app = await read("app.js");
  const sources = [
    app.slice(app.indexOf("function normalizeDateValue("), app.indexOf("function descriptionIncludesAny(")),
    app.slice(app.indexOf("function productionDueDate("), app.indexOf("function todayFulfillmentDueCount(")),
    app.slice(app.indexOf("function productionOrderBatchKey("), app.indexOf("function productionOrderCardHtml(")),
    app.slice(app.indexOf("function quickActionCardsHtml("), app.indexOf("function homeGroupForView(")),
  ].join("\n");
  let filter = "open";
  const buttons = ["open", "overdue", "done"].map((key) => ({
    dataset: { productionFilter: key },
    count: {},
    querySelector() { return this.count; },
  }));
  const els = {
    productionOrderDateFilter: { value: "" },
    productionOrderSearch: { value: "" },
    productionOrderList: { querySelectorAll: () => [] },
    productionOrderFilters: {
      querySelector: () => buttons.find((button) => button.dataset.productionFilter === filter),
      querySelectorAll: () => buttons,
    },
  };
  const now = new Date("2026-12-11T19:00:00Z");
  const context = vm.createContext({
    pageDataEnabled: false,
    els,
    Date: class extends Date { constructor() { super(now); } },
    today: "2026-12-11",
    state: { productionOrders: [
      { id: "JOB-future", status: "new", fulfillmentDate: "2026-12-13" },
      { id: "JOB-finished", status: "done", fulfillmentDate: "2026-12-09" },
      { id: "JOB-today", status: "new", fulfillmentDate: "2026-12-12" },
      { id: "JOB-late", status: "making", fulfillmentDate: "11/12/2026" },
      { id: "JOB-undated", status: "new" },
    ] },
    renderNavBadges: () => {},
    productionJobNumber: (order) => order.id,
    productionOrderUrgencyLabel: () => "",
    isProductionOrderUrgent: () => false,
    productionOrderCardHtml: (order) => order.id,
    byDateDesc: () => 0,
    escapeHtml: String,
    lucideMarkup: () => "",
  });
  vm.runInContext(sources, context);

  assert.equal(context.yangonCalendarDate(), "2026-12-12");
  context.renderProductionOrders();
  const open = els.productionOrderList.innerHTML;
  assert.match(open, /data-due-group="overdue"[\s\S]*JOB-late[\s\S]*JOB-today[\s\S]*JOB-future[\s\S]*JOB-undated/);
  assert.doesNotMatch(open, /JOB-finished/);
  assert.deepEqual(buttons.map(({ count }) => count.textContent), [4, 1, 1]);
  const tile = context.quickActionCardsHtml([{ view: "production", title: "Production Orders" }]);
  assert.match(tile, /ရက်ကျော် 1 ခု/);
  assert.match(tile, /class="production-open-badge" data-has-work="true">\s*<strong>4<\/strong><span>လုပ်ရန်ကျန်<\/span>/);

  filter = "overdue";
  context.renderProductionOrders();
  assert.match(els.productionOrderList.innerHTML, /JOB-late/);
  assert.doesNotMatch(els.productionOrderList.innerHTML, /JOB-today|JOB-finished/);
  filter = "done";
  context.renderProductionOrders();
  assert.match(els.productionOrderList.innerHTML, /JOB-finished/);
});

test("ready production jobs use the original stock form and link the saved voucher item", async () => {
  const app = await read("app.js");
  const html = await read("index.html");
  assert.match(app, /data-production-open-stock/);
  assert.match(app, /async function startProductionCodeEntry\(orderId\)/);
  assert.match(app, /els\.stockMode\.value = "floral"/);
  assert.match(app, /const voucherDescription = String\(target\.item\.description/);
  assert.match(app, /els\.stockForm\.description\.value = orderDescription/);
  assert.match(app, /els\.productionCodeEntryDescription\.textContent = orderDescription/);
  assert.match(html, /id="productionCodeEntryBanner"[\s\S]*?id="productionCodeEntryDescription"/);
  assert.match(app, /forceAutoProductCode\(\)/);
  assert.match(app, /function completeProductionCodeLink\(stockItem\)/);
  assert.match(app, /sourceProductionOrderId: order\.id/);
  assert.match(app, /costSource: "production-job"/);
  assert.match(app, /markProductionOrderCodeLinked\(order, target\.sale, target\.item, linkedAt\)/);
  assert.match(app, /assignedProductCode: item\.productCode/);
  assert.doesNotMatch(app, /data-production-create-code/);
});

test("confirming a production code notice returns to the Production inbox only once", async () => {
  const app = await read("app.js");
  const notice = { hidden: false, dataset: { confirmView: "production" } };
  const routes = [];
  const context = vm.createContext({
    els: { actionNoticeModal: notice },
    document: { body: { classList: { remove() {} } } },
    goToView: (view) => routes.push(view),
    window: { scrollTo() {} },
  });
  vm.runInContext(app.slice(app.indexOf("function closeModal("), app.indexOf("function showActionNotice(")), context);
  context.closeModal(notice, { confirmed: true });
  assert.equal(notice.hidden, true);
  assert.deepEqual(routes, ["production"]);
  context.closeModal(notice, { confirmed: true });
  notice.dataset.confirmView = "production";
  context.closeModal(notice);
  assert.deepEqual(routes, ["production"]);
  assert.match(app, /confirmView: productionLink \? "production" : ""/);
});

test("the stock success sticker exports only the item attached to the notice", async () => {
  const [app, html] = await Promise.all([read("app.js"), read("index.html")]);
  const source = app.match(/^function exportSavedStockSticker\([\s\S]*?^}/m)[0];
  const item = { id: "just-saved", productCode: "M1977" };
  const button = {};
  const notice = { dataset: { stickerStockId: item.id } };
  const status = {};
  const exported = [];
  const context = vm.createContext({
    els: { actionNoticeModal: notice, actionNoticeStickerButton: button, actionNoticeStickerStatus: status },
    state: { stock: [{ id: "other", productCode: "M1976" }, item] },
    hasPermission: (permission) => permission === "sticker",
    exportStickerPng(items, trigger, setStatus) {
      exported.push(...items);
      assert.equal(trigger, button);
      setStatus("PNG ready");
    },
  });
  vm.runInContext(source, context);
  context.exportSavedStockSticker();
  assert.deepEqual(exported, [item]);
  assert.equal(status.textContent, "PNG ready");
  delete notice.dataset.stickerStockId;
  context.exportSavedStockSticker();
  assert.deepEqual(exported, [item]);
  assert.match(html, /id="actionNoticeStickerButton" hidden>XPrinter Sticker/);
  assert.match(app, /stickerStockId: mode === "floral" && !existingItem \? item\.id : ""/);
});
