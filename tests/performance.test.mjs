import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';

const app = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const index = await readFile(new URL('../index.html', import.meta.url), 'utf8');
function source(name) {
  const match = new RegExp(`(?:async )?function ${name}\\(`).exec(app);
  assert.ok(match, name);
  return app.slice(match.index, app.indexOf('\n}', match.index) + 2);
}
function context(names, extra = {}) {
  const sandbox = vm.createContext({ pageDataEnabled: false, sharedSyncPaused: false, restoredStaffSync: null, ...extra });
  vm.runInContext(names.map(source).join('\n'), sandbox);
  return sandbox;
}

test('Back from the Admin Home Reports shortcut returns to the main Home menu', async () => {
  let view = 'home';
  let homeOpened = 0;
  const navigate = (next) => { view = next; history.state = null; };
  const history = { state: null, replaceState: (state) => { history.state = state; } };
  const adminDirectActions = {};
  const ctx = context(['handleQuickActionClick', 'returnToHomeGroup'], {
    els: { adminDirectActions }, history, requestedView: () => view, goToView: navigate,
    openHomeRoot: () => { homeOpened++; navigate('home'); },
    isPersonalSaleAccount: () => false, homeGroupForView: () => 'finance',
    activeHomeGroup: '', renderHome: () => {}, showView: () => {}, window: { scrollTo: () => {} },
  });
  const target = { closest: () => ({ dataset: { quickView: 'reports' } }) };
  await ctx.handleQuickActionClick({ target, currentTarget: adminDirectActions });
  ctx.returnToHomeGroup();
  assert.equal(view, 'home');
  assert.equal(homeOpened, 1);

  await ctx.handleQuickActionClick({ target, currentTarget: {} });
  ctx.returnToHomeGroup();
  assert.equal(ctx.activeHomeGroup, 'finance');
  assert.equal(homeOpened, 1);
});

test('a pending local stock change keeps units received by a concurrent purchase', () => {
  const ctx = context([
    'entityKey', 'syncEntityKey', 'sameSharedState', 'deleteIntentSet', 'mergeEntityArray',
    'syncRecordTimestamp', 'cloneSharedState', 'mergeSharedWithoutBase',
  ]);
  const base = { id: 'stock-1', productCode: 'SKU-1', quantityTotal: 10, quantityAvailable: 10 };
  const local = { ...base, quantityAvailable: 8, updatedAt: 3 };
  const remote = { ...base, quantityTotal: 15, quantityAvailable: 15, purchaseReceivedQuantity: 5, updatedAt: 2 };
  const [merged] = ctx.mergeEntityArray('stock', [base], [local], [remote], {});
  assert.equal(merged.quantityTotal, 15);
  assert.equal(merged.quantityAvailable, 13);
  assert.equal(merged.purchaseReceivedQuantity, 5);

  const [recovered] = ctx.mergeSharedWithoutBase({ stock: [local] }, { stock: [remote] }, {}, 1).stock;
  assert.equal(recovered.quantityTotal, 15);
  assert.equal(recovered.quantityAvailable, 13);
  assert.equal(recovered.purchaseReceivedQuantity, 5);
});

test('Home leaves inactive stock and sale dropdowns unbuilt', () => {
  const cleared = [];
  const optionList = (id) => ({ firstChild: {}, replaceChildren: () => cleared.push(id) });
  const ctx = context(['renderDropdowns'], {
    activeRenderView: 'home',
    els: {
      stickerStockSelect: optionList('sticker-select'),
      stickerCodeOptions: optionList('sticker-codes'),
      stockSkuOptions: optionList('stock-skus'),
      saleProductCodeOptions: optionList('sale-codes'),
    },
    state: { get stock() { throw new Error('Home should not read stock to build dropdowns'); } },
  });
  ctx.renderDropdowns();
  assert.deepEqual(cleared, ['sticker-select', 'sticker-codes', 'stock-skus', 'sale-codes']);
});

test('stock dropdown refresh preserves the selected florist', () => {
  const florist = { options: [], value: "" };
  let populated = 0;
  const ctx = context(['renderDropdowns'], {
    activeRenderView: 'stock',
    state: { categories: [] },
    els: { stockForm: {}, stockCategory: { value: "Flowers" }, stockFlorist: florist, stickerStockSelect: {}, stickerCodeOptions: {} },
    renderBouquetShapeOptions() {},
    renderSubcategories() {},
    renderStockCashValueField() {},
    stockFloristOptions: () => [{ value: "Wati", label: "Wati" }],
    populateSelect(select, options) {
      select.options = options;
      select.value = "";
      if (select === florist) populated++;
    },
  });

  ctx.renderDropdowns();
  florist.value = "Wati";
  ctx.renderDropdowns();
  assert.equal(florist.value, "Wati");
  assert.equal(populated, 1);
});

test('Reports initially render only 50 payment detail rows', () => {
  const els = { paymentDetailList: {} };
  const ctx = context(['renderPaymentDetailList'], {
    els, byDateDesc: () => 0, escapeHtml: String, money: String,
  });
  const payments = Array.from({ length: 85 }, (_, id) => ({
    saleId: id, paymentType: 'Cash', voucherNumber: id, amount: 1000,
  }));
  ctx.renderPaymentDetailList(payments, 'Cash');
  assert.equal((els.paymentDetailList.innerHTML.match(/data-summary-voucher=/g) || []).length, 50);
  assert.match(els.paymentDetailList.innerHTML, /data-payment-count="100"/);
  ctx.renderPaymentDetailList(payments, 'Cash', 100);
  assert.equal((els.paymentDetailList.innerHTML.match(/data-summary-voucher=/g) || []).length, 85);
  assert.doesNotMatch(els.paymentDetailList.innerHTML, /data-more-report-payments/);
});

test('refresh preserves the requested page until staff permissions are restored', () => {
  let staff = null;
  const location = { hash: '#vouchers' };
  const rewrites = [];
  const ctx = context(['requestedView', 'inventoryMenuView', 'permissionForView', 'canOpenView', 'firstAllowedView', 'showView'], {
    location,
    history: { replaceState: (_state, _title, hash) => {
      rewrites.push(hash);
      location.hash = hash;
    } },
    document: { querySelector: () => null, querySelectorAll: () => [] },
    els: { voucherHistoryDate: {} },
    activeRenderView: '',
    currentStaff: () => staff,
    hasPermission: (view) => staff?.role === 'admin' || view === 'home',
    rolePermissions: { admin: ['home', 'vouchers'], production: ['home'] },
    yangonCalendarDate: () => '2026-12-23',
  });

  ctx.showView(undefined, { render: false });
  assert.equal(location.hash, '#vouchers');
  assert.equal(ctx.activeRenderView, '');
  assert.deepEqual(rewrites, []);

  staff = { role: 'admin' };
  ctx.showView(undefined, { render: false });
  assert.equal(ctx.activeRenderView, 'vouchers');
  assert.equal(location.hash, '#vouchers');

  staff = { role: 'production' };
  ctx.showView(undefined, { render: false });
  assert.equal(ctx.activeRenderView, 'home');
  assert.deepEqual(rewrites, ['#home']);
});

test('finance inventory separates unsold bouquet cash from the cost of remaining retail SKUs', () => {
  const ctx = context(['normalizeCode','isCashInventoryItem','isMoneyBouquetCategory','stockUnitCost','skuInventoryUnitCost','currentInventoryValue']);
  const { bouquetCash, skuCost } = ctx.currentInventoryValue([
    { productCode: 'M001', status: 'available', cashValue: 50000 },
    { productCode: 'M002', status: 'reserved', category: 'ငွေသားပန်းစည်း', productionCost: 20000 },
    { productCode: 'M003', status: 'sold', cashValue: 500000 },
    { productCode: 'F001', status: 'available', productionCost: 20000 },
    { productCode: 'CT001', itemType: 'sku', quantityAvailable: 4, unitCost: 2500 },
    { productCode: 'CT002', itemType: 'sku', quantityAvailable: 0, unitCost: 7000 },
    { productCode: 'MM001', itemType: 'sku', quantityAvailable: 5, unitCost: 10000 },
    { productCode: 'CASH001', category: 'ငွေသား', cashValue: 30000 },
  ]);
  assert.equal(bouquetCash, 70000);
  assert.equal(skuCost, 10000);
  assert.match(index, /id="financeInventoryBouquetCash"/);
  assert.match(index, /id="financeInventorySkuCost"/);
});

test('indexed item costs preserve live, manual, cash, zero and legacy duplicate semantics', () => {
  const ctx = context(['normalizeCode','isMoneyBouquetCategory','isCashInventoryItem','stockUnitCost','saleStockUnitCost','savedSaleItemUnitCost','resolvedSaleItemCostState','buildStockCostLookup','saleItemCost','repairSaleItemCostsFromStock']);
  const stock = [
    {id:'s1',productCode:'M001',category:'ငွေသားပန်းစည်း',cashValue:50000},
    {id:'s2',productCode:'F001',cashValue:0},
    {id:'s3',productCode:'MM001',category:'ငွေသား',unitCost:1000,itemType:'sku'},
    {id:'s1',productCode:'M001',cashValue:99000},
    {id:'legacy',productCode:'',cashValue:123},
  ];
  const items = [
    {stockId:'s1',quantity:2}, {productCode:' m001 ',quantity:3},
    {stockId:'s2',unitCost:800,quantity:2}, {stockId:'s3',quantity:20},
    {productCode:'unknown',pendingBouquetCash:12000}, {productCode:'unknown'},
    {productCode:'unknown',cost:6000,quantity:3}, {},
  ].map(item=>({productCode:'',...item}));
  const lookup = ctx.buildStockCostLookup(stock);
  for (const item of items) assert.equal(ctx.saleItemCost(item,stock,lookup),ctx.saleItemCost(item,stock));
  const a=structuredClone(items), b=structuredClone(items);
  ctx.repairSaleItemCostsFromStock(a,stock);
  ctx.repairSaleItemCostsFromStock(b,stock,lookup);
  assert.deepEqual(a,b);
});

test('SKU voucher profit uses the cost when saved, including after restock, reload and edits', () => {
  const stock = [{id:'sku-1',productCode:'SKU1',itemType:'sku',unitCost:1000}];
  const ctx = context(['normalizeCode','isMoneyBouquetCategory','isCashInventoryItem','isQuantityTrackedSku',
    'stockUnitCost','skuInventoryUnitCost','saleStockUnitCost','savedSaleItemUnitCost','resolvedSaleItemCostState','finalizeSkuSaleItem',
    'buildStockCostLookup','saleItemCost','repairSaleItemCostsFromStock','saleProductionCost'], {state:{stock}});
  const draft = {id:'line-1',stockId:'sku-1',productCode:'SKU1',type:'sku_stock',quantity:4,unitCost:900};
  const sale = {totalPrice:8000,items:[ctx.finalizeSkuSaleItem(draft,stock[0])]};
  assert.equal(sale.items[0].skuCostAtSale,1000);
  assert.equal(sale.totalPrice - ctx.saleProductionCost(sale),4000);

  stock[0].unitCost = 1200;
  const fromCloud = JSON.parse(JSON.stringify(sale));
  ctx.repairSaleItemCostsFromStock(fromCloud.items,stock,undefined,true);
  assert.equal(fromCloud.totalPrice - ctx.saleProductionCost(fromCloud),4000);
  assert.equal(ctx.finalizeSkuSaleItem({...draft,quantity:3},stock[0],fromCloud.items[0]).cost,3000);
  const nextSaleItem = ctx.finalizeSkuSaleItem(draft,stock[0]);
  assert.equal(nextSaleItem.cost,4800);
  assert.equal(ctx.saleItemCost(fromCloud.items[0],[]),4000);

  stock[0].unitCost = 0;
  const zeroCostItem = ctx.finalizeSkuSaleItem(draft,stock[0]);
  stock[0].unitCost = 1500;
  assert.equal(ctx.saleItemCost(zeroCostItem),0);

  const legacyLines = [{...draft,unitCost:800},{...draft,unitCost:0}];
  ctx.repairSaleItemCostsFromStock(legacyLines,stock,undefined,true);
  assert.deepEqual(legacyLines.map(item=>item.costSource),['sku-unverified','sku-unverified']);
  assert.equal(ctx.saleItemCost(legacyLines[0]),3200);
  assert.equal(ctx.saleItemCost(legacyLines[1]),0);
  assert.equal(ctx.finalizeSkuSaleItem(draft,stock[0],legacyLines[0]).cost,3200);

  const cash = {id:'mm-1',productCode:'MM001',category:'ငွေသား',itemType:'sku',unitCost:5000};
  const cashLine = {...draft,stockId:cash.id,productCode:cash.productCode};
  ctx.repairSaleItemCostsFromStock([cashLine],[cash],undefined,true);
  assert.equal(ctx.finalizeSkuSaleItem(cashLine,cash).skuCostAtSale,undefined);
  assert.equal(ctx.saleItemCost(cashLine,[cash]),20000);
});

test('an edited voucher can reuse its reserved SKU units exactly once across multiple lines', () => {
  const ctx = context(['availableSkuQuantityForVoucher']);
  const stock = {id:'sku-1',quantityAvailable:5};
  const line = {id:'line-1',type:'sku_stock',stockId:'sku-1',quantity:4};
  assert.equal(ctx.availableSkuQuantityForVoucher(stock,[line],[],'line-2'),1);
  assert.equal(ctx.availableSkuQuantityForVoucher(stock,[line],[],'line-1'),5);
  assert.equal(ctx.availableSkuQuantityForVoucher(stock,[line],[line],'line-2'),5);
});

test('P&L export uses cash dates, counts frozen cost once and values dated stock and purchases', () => {
  const sku = {id:'sku-1',productCode:'SKU1',itemType:'sku',productionDate:'2026-12-20',
    quantityAvailable:13,quantityTotal:14,unitCost:1150,skuAverageUnitCost:15000 / 13};
  const sale = {saleDate:'2026-12-25',totalPrice:2000,productionCost:1250,
    payments:[{paymentDate:'2027-02-05',amount:500},{paymentDate:'2027-01-03',amount:1500}],
    items:[{type:'sku_stock',stockId:'sku-1',quantity:1,skuCostAtSale:1250,skuInventoryUnitCostAtSale:1000}]};
  const state = {stock:[sku],sales:[sale],expenses:[],purchases:[
    {date:'2026-12-20',total:10000,items:[{stockId:'sku-1',quantity:10,total:10000}]},
    {date:'2027-01-02',total:6000,items:[{stockId:'sku-1',quantity:4,total:6000}]},
  ]};
  const ctx = context(['exportRows','financialStatementRange','previousDate','inDateRange','groupSum',
    'allPayments','paymentTotal','firstPaymentDate','saleCostDate','soldItemCostForSales',
    'skuInventoryUnitCost','stockValueAt','stockPurchaseValueInRange','isCashInventoryItem'], {
    state, saleProductionCost: value=>value.items[0].skuCostAtSale, sectionRow: title=>[title,0,0],
  });
  const get = (startDate,endDate)=>Object.fromEntries(ctx.exportRows({exportType:'summary_profit',startDate,endDate})
    .rows.map(([label,debit,credit])=>[label,[debit,credit]]));
  const december = get('2026-12-01','2026-12-31');
  const january = get('2027-01-01','2027-01-31');
  const february = get('2027-02-01','2027-02-28');
  assert.deepEqual(december['Net Sales'],[0,0]);
  assert.deepEqual(december['Cost of goods sold'],[0,0]);
  assert.deepEqual(december['Gross Profit'],[0,0]);
  assert.deepEqual(december['Total Purchase Amount'],[10000,0]);
  assert.deepEqual(december['Closing Stock'],[0,9000]);
  assert.deepEqual(january['Opening Stock'],[9000,0]);
  assert.deepEqual(january['Closing Stock'],[0,15000]);
  assert.deepEqual(january['Net Sales'],[0,1500]);
  assert.deepEqual(january['Cost of goods sold'],[1250,0]);
  assert.deepEqual(january['Gross Profit'],[0,250]);
  assert.deepEqual(january['Total Purchase Amount'],[6000,0]);
  assert.equal(ctx.stockValueAt('2026-12-24'),10000);
  assert.deepEqual(february['Net Sales'],[0,500]);
  assert.deepEqual(february['Cost of goods sold'],[0,0]);
  assert.deepEqual(february['Gross Profit'],[0,500]);
});

test('voucher MM SKU usage is itemized and deducted by denomination times quantity',()=>{
  const state={
    stock:[{id:'mm-1',productCode:'MM001',category:'ငွေသား',itemType:'sku',unitCost:1000,description:'1000 denomination'}],
    sales:[{id:'sale-1',saleDate:'2026-09-16',createdAt:'2026-09-16T10:00:00Z',voucherNumber:'V100',items:[{stockId:'mm-1',productCode:'MM001',description:'1000 denomination',quantity:20,unitCost:1000}]}],
  };
  const ctx=context(['normalizeCode','normalizeDateValue','isCashInventoryItem','isCashFloatVoucherItem','cashFloatVoucherItemValue','cashFloatVoucherUsageDate','cashFloatVoucherValue','productionCashUsageRows'],{
    state,CASH_FLOAT_START_DATE:'2026-09-16',today:'2026-09-16',money:value=>`${Number(value||0)} MMK`,
  });
  assert.equal(ctx.cashFloatVoucherValue(state.sales[0]),20000);
  const rows=ctx.productionCashUsageRows();
  assert.equal(rows.length,1);
  assert.equal(rows[0].source,'Voucher SKU MM');
  assert.equal(rows[0].productCode,'MM001');
  assert.equal(rows[0].voucherNumber,'V100');
  assert.equal(rows[0].amount,20000);
  assert.match(rows[0].description,/Qty 20/);
});

test('voucher MM cash is deducted on fulfillment date even when its order date predates tracking',()=>{
  const sale={
    id:'sale-2585',voucherNumber:'2585',saleDate:'2026-08-30',fulfillmentDate:'2026-09-25',
    items:[{productCode:'MM0002',description:'10000 denomination',quantity:100,unitCost:10000}],
  };
  const state={
    stock:[],sales:[sale],cashFloatAllocations:[{allocationDate:'2026-09-20',amount:2000000}],
    adminCashTransfers:[],adminCashAccounts:{productionOpening:0},
  };
  const ctx=context([
    'normalizeCode','normalizeDateValue','isCashInventoryItem','isCashFloatVoucherItem','cashFloatVoucherItemValue',
    'cashFloatVoucherUsageDate','cashFloatVoucherValue','cashFloatTotals','productionCashUsageRows',
  ],{state,CASH_FLOAT_START_DATE:'2026-09-16',today:'2026-09-25',money:value=>`${Number(value||0)} MMK`});
  assert.equal(ctx.cashFloatVoucherUsageDate(sale),'2026-09-25');
  assert.equal(ctx.cashFloatVoucherValue(sale),1000000);
  assert.equal(ctx.cashFloatTotals().voucherMmUsed,1000000);
  assert.equal(ctx.cashFloatTotals().available,1000000);
  const rows=ctx.productionCashUsageRows();
  assert.equal(rows.length,1);
  assert.equal(rows[0].date,'2026-09-25');
  assert.equal(rows[0].voucherNumber,'2585');
  assert.equal(rows[0].amount,1000000);

  sale.fulfillmentDate='2026-09-26';
  assert.equal(ctx.cashFloatVoucherValue(sale),0);
  assert.equal(ctx.productionCashUsageRows().length,0);
});

test('wholesale restocks debit the float by each purchase date even after the SKU is removed', () => {
  const state = {
    stock: [],
    sales: [],
    cashFloatAllocations: [{ allocationDate: '2026-12-01', amount: 600000 }],
    wholesaleCashPurchases: [
      { productCode: 'WHO-001', date: '2026-12-01', amount: 200000, quantity: 10 },
      { productCode: 'WHO-001', date: '2026-12-03', amount: 100000, quantity: 5 },
      { productCode: 'WHO-001', date: '2026-12-15', amount: 99000, quantity: 5 },
    ],
  };
  const ctx = context([
    'normalizeDateValue', 'dateInCashMonth', 'cashFloatTotals', 'productionCashUsageRows',
    'productionCashUsageDailyTotals',
  ], { state, CASH_FLOAT_START_DATE: '2026-09-16', today: '2026-12-14' });

  assert.equal(ctx.cashFloatTotals().available, 300000);
  assert.equal(ctx.cashFloatTotals().unsold, 0);
  const rows = ctx.productionCashUsageRows('2026-12');
  assert.equal(rows.length, 2);
  assert.equal(rows[0].source, 'Wholesale SKU');
  assert.equal(ctx.productionCashUsageDailyTotals(rows)[0].wholesaleAmount, 100000);
  assert.equal(ctx.productionCashUsageRows('2026-11').length, 0);
});

test('sold cost detail separates bouquet cash from retail SKUs and other bouquets',()=>{
  const state={stock:[
    {id:'bouquet-1',productCode:'M2258',category:'ငွေသားပန်းစည်း',description:'5000/100 ပန်းစည်း'},
    {id:'cash-1',productCode:'MM0002',category:'ငွေသား',itemType:'sku'},
    {id:'chocolate-1',productCode:'CK0001',category:'ချောကလက်',description:'Kit Kat 4F',itemType:'sku'},
    {id:'gift-1',productCode:'G0001',category:'Gift',itemType:'sku'},
    {id:'floral-chocolate-1',productCode:'F1826',category:'ပန်းပန်းစည်း',description:'ချော25 လုံးပန်းစည်း'},
  ]};
  const ctx=context(['normalizeCode','isCashInventoryItem','isMoneyBouquetCategory','buildStockCostLookup',
    'isChocolateCategory','isChocolateSaleItem','soldCostItemGroup'],{state});
  assert.equal(ctx.soldCostItemGroup({stockId:'bouquet-1',productCode:'M2258'}),'bouquet-cash');
  assert.equal(ctx.soldCostItemGroup({productCode:' mm0002 ',type:'sku_stock'}),'bouquet-cash');
  assert.equal(ctx.soldCostItemGroup({pendingBouquetCash:100000}),'bouquet-cash');
  assert.equal(ctx.soldCostItemGroup({stockId:'chocolate-1',productCode:'CK0001'}),'sku');
  assert.equal(ctx.soldCostItemGroup({productCode:'G0001'}),'sku');
  assert.equal(ctx.soldCostItemGroup({productCode:'G9999',type:'sku_stock',pendingBouquetCash:5000}),'sku');
  assert.equal(ctx.soldCostItemGroup({stockId:'floral-chocolate-1',productCode:'F1826',description:'ချောကလပ်25လုံး'}),'bouquet');
  assert.equal(ctx.soldCostItemGroup({productCode:'CK9999',description:'KitKat gift set'}),'sku');
});

test('chocolate summary reports discount-adjusted sales, cost and profit',()=>{
  const stock=[
    {id:'chocolate-1',productCode:'CK0001',category:'ချောကလက်',unitCost:2300,itemType:'sku'},
    {id:'bouquet-1',productCode:'M2258',category:'ငွေသားပန်းစည်း',cashValue:5000},
  ];
  const state={stock};
  const ctx=context(['normalizeCode','isChocolateCategory','isChocolateSaleItem','chocolateSalesSummary'],{
    state,
    buildStockCostLookup:()=>({}),
    saleItemCost:(item)=>item.productCode==='CK0001'?4600:5000,
  });
  const result=ctx.chocolateSalesSummary([{
    subtotal:20000,totalPrice:18000,
    items:[
      {stockId:'chocolate-1',productCode:'CK0001',quantity:2,price:10000},
      {stockId:'bouquet-1',productCode:'M2258',quantity:1,price:10000},
    ],
  }],stock);
  assert.deepEqual(JSON.parse(JSON.stringify(result)),{sales:9000,cost:4600,profit:4400,quantity:2});
});

test('report chocolate summary uses the first payment date as its sale period',()=>{
  const body=source('renderSummary');
  assert.match(body,/state\.sales\.filter\(\(sale\) => isInPeriod\(saleCostDate\(sale\)\)\)/);
});

test('production cash usage is grouped into one reconciliation total per day',()=>{
  const ctx=context(['productionCashUsageDailyTotals']);
  const totals=ctx.productionCashUsageDailyTotals([
    {date:'2026-09-24',source:'Cash Bouquet Stock',amount:100000},
    {date:'2026-09-25',source:'Voucher SKU MM',amount:30000},
    {date:'2026-09-24',source:'Voucher SKU MM',amount:20000},
  ]);
  assert.deepEqual(JSON.parse(JSON.stringify(totals)),[
    {date:'2026-09-25',amount:30000,itemCount:1,bouquetAmount:0,voucherAmount:30000},
    {date:'2026-09-24',amount:120000,itemCount:2,bouquetAmount:100000,voucherAmount:20000},
  ]);
});

test('production cash daily popup shows only the selected day codes and totals',()=>{
  const ctx=context(['productionCashUsageDailyTotals','productionCashDailyDetailHtml'],{
    escapeHtml:value=>String(value??''),money:value=>`${Number(value||0)} MMK`,
  });
  const html=ctx.productionCashDailyDetailHtml('2026-09-25',[
    {date:'2026-09-25',source:'Cash Bouquet Stock',productCode:'M1501',voucherNumber:'-',description:'Bouquet',amount:100000},
    {date:'2026-09-25',source:'Voucher SKU MM',productCode:'MM001',voucherNumber:'3100',description:'Qty 20',amount:20000},
    {date:'2026-09-24',source:'Cash Bouquet Stock',productCode:'M1499',voucherNumber:'-',description:'Older',amount:50000},
  ]);
  assert.match(html,/M1501/);
  assert.match(html,/MM001/);
  assert.match(html,/3100/);
  assert.match(html,/120000 MMK/);
  assert.doesNotMatch(html,/M1499|Older/);
});

test('October admin cash reset excludes September business movements while production stays independent',()=>{
  const BUSINESS_CASH_CHANNELS=[
    {id:'cash',label:'Cash'},{id:'kpay',label:'KPay'},{id:'aya_pay',label:'AYA Pay'},
    {id:'aya_banking',label:'AYA Banking'},{id:'wave',label:'Wave'},{id:'banking',label:'Banking'},
  ];
  const state={
    cashFloatAllocations:[
      {allocationDate:'2026-09-30',source:'business',amount:100},
      {allocationDate:'2026-10-01',source:'business',amount:200},
      {allocationDate:'2026-10-01',source:'personal',amount:50},
    ],
    adminCashAccounts:{businessOpeningByChannel:{cash:1000},personalOpening:500,productionOpening:999},
    adminDailyCashSales:[
      {saleDate:'2026-09-30',settlementType:'deposit',businessChannel:'cash',amount:100},
      {saleDate:'2026-10-01',settlementType:'deposit',businessChannel:'cash',amount:300},
    ],
    adminCashTransfers:[
      {transferDate:'2026-09-30',fromAccount:'business',toAccount:'production',businessChannel:'cash',amount:100},
      {transferDate:'2026-10-01',fromAccount:'business',toAccount:'production',businessChannel:'cash',amount:150},
      {transferDate:'2026-10-01',fromAccount:'personal',toAccount:'production',businessChannel:'cash',amount:25},
    ],
  };
  const ctx=context([
    'normalizeDateValue','normalizeBusinessCashChannel','normalizeBusinessCashBalances','cashMonthStart','previousCashMonth',
    'businessCashBalancesTotal','adminCashTotals',
  ],{
    state,ADMIN_CASH_START_DATE:'2026-10-01',BUSINESS_CASH_CHANNELS,today:'2026-10-01',
    cashFloatTotals:()=>({available:77}),
  });
  const totals=ctx.adminCashTotals();
  assert.equal(totals.businessAllocated,200);
  assert.equal(totals.personalAllocated,50);
  assert.equal(totals.dailySales,300);
  assert.equal(totals.businessAvailable,950);
  assert.equal(totals.personalAvailable,425);
  assert.equal(totals.productionAvailable,77);
});

test('admin cash periods keep old carry history, reset in December, then carry the new baseline forward',()=>{
  const BUSINESS_CASH_CHANNELS=[
    {id:'cash',label:'Cash'},{id:'kpay',label:'KPay'},{id:'aya_pay',label:'AYA Pay'},
    {id:'aya_banking',label:'AYA Banking'},{id:'wave',label:'Wave'},{id:'banking',label:'Banking'},
  ];
  const state={
    adminCashPeriods:[
      {month:'2026-09',businessOpeningByChannel:{cash:1000},personalOpening:500,productionOpening:200},
      {month:'2026-10',businessOpeningByChannel:{cash:1000},personalOpening:500,productionOpening:300},
      {month:'2026-11',businessOpeningByChannel:{cash:2000},personalOpening:900,productionOpening:700},
      {month:'2026-12',businessOpeningByChannel:{cash:3000,kpay:400},personalOpening:600,productionOpening:800},
    ],
    cashFloatAllocations:[],
    adminDailyCashSales:[
      {saleDate:'2026-10-31',settlementType:'deposit',businessChannel:'cash',amount:100},
      {saleDate:'2026-11-01',settlementType:'deposit',businessChannel:'cash',amount:250},
    ],
    adminCashTransfers:[
      {transferDate:'2026-10-15',fromAccount:'business',toAccount:'production',businessChannel:'cash',amount:50},
      {transferDate:'2026-10-20',fromAccount:'business',toAccount:'business',businessChannel:'cash',toBusinessChannel:'aya_pay',amount:200},
      {transferDate:'2026-11-02',fromAccount:'business',toAccount:'production',businessChannel:'cash',amount:80},
    ],
  };
  const ctx=context([
    'normalizeDateValue','normalizeBusinessCashChannel','normalizeBusinessCashBalances','cashMonthStart','previousCashMonth',
    'businessCashBalancesTotal','adminCashTotals',
  ],{
    state,ADMIN_CASH_START_DATE:'2026-10-01',ADMIN_CASH_FIRST_MONTH:'2026-09',ADMIN_CASH_RESET_MONTH:'2026-12',BUSINESS_CASH_CHANNELS,today:'2026-11-02',
    adminCashPeriod:month=>state.adminCashPeriods.find(item=>item.month===month),
    productionCashUsageRows:month=>month==='2026-10'?[{amount:25}]:[{amount:40}],
  });
  const october=ctx.adminCashTotals('2026-10');
  const november=ctx.adminCashTotals('2026-11');
  assert.equal(october.businessAvailable,1050);
  assert.equal(october.businessByChannel.cash,850);
  assert.equal(october.businessByChannel.aya_pay,200);
  assert.equal(october.productionOpening,160);
  assert.equal(october.productionAvailable,185);
  assert.equal(november.businessAvailable,1220);
  assert.equal(november.personalAvailable,500);
  assert.equal(november.productionOpening,185);
  assert.equal(november.productionAvailable,225);
  const december=ctx.adminCashTotals('2026-12');
  const january=ctx.adminCashTotals('2027-01');
  assert.equal(december.businessOpening,3400);
  assert.equal(december.personalOpening,600);
  assert.equal(december.productionOpening,800);
  assert.equal(january.businessOpening,3400);
  assert.equal(january.personalOpening,600);
  assert.equal(january.businessByChannel.kpay,400);
  assert.equal(state.adminCashPeriods[2].businessOpeningByChannel.cash,2000);
  state.adminDailyCashSales.push({saleDate:'2026-10-30',settlementType:'expense_shortfall',businessChannel:'cash',amount:2000});
  const corrected=ctx.adminCashTotals('2027-01');
  assert.equal(corrected.businessOpening,3400);
  assert.equal(corrected.businessByChannel.cash,3000);
  assert.equal(corrected.businessByChannel.kpay,400);
});

test('cash management navigates into future months and accepts dates through the selected month end', () => {
  const businessChannel = { id: 'cash', label: 'Cash', openingInput: 'businessOpeningCash' };
  const fields = () => new Proxy({}, {
    get(target, key) { return target[key] ??= {}; },
  });
  const els = fields();
  Object.assign(els, {
    adminCashMonth: { value: '2026-11' },
    adminCashStatus: { dataset: {} },
    adminCashAccountsForm: { ...Object.fromEntries(['effectiveDate', 'personalOpening', 'productionOpening', 'note'].map(name => [name, {}])), elements: fields() },
    adminCashAccountsSection: { dataset: {} },
    adminCashTransferForm: { transferDate: {} },
    adminDailyCashSaleForm: { saleDate: {} },
  });
  const ctx = context([
    'cashMonthStart', 'cashMonthEnd', 'adminCashPeriodStart', 'previousCashMonth',
    'dateInCashMonth', 'selectedAdminCashMonth', 'setAdminCashMonth', 'moveAdminCashMonth',
    'renderAdminCashManager', 'cashAccountLabel',
  ], {
    els, state: {}, currentMonth: '2026-11', today: '2026-11-29',
    ADMIN_CASH_FIRST_MONTH: '2026-09', ADMIN_CASH_START_DATE: '2026-10-01',
    ADMIN_CASH_RESET_MONTH: '2026-12', CASH_FLOAT_START_DATE: '2026-09-16',
    BUSINESS_CASH_CHANNELS: [businessChannel],
    currentStaff: () => ({ role: 'admin' }),
    adminCashPeriod: () => ({}),
    adminCashTotals: () => ({ businessByChannel: { cash: 0 }, businessOpeningByChannel: { cash: 0 }, newNotesAvailable: 250 }),
    syncAdminCashTransferChannel() {}, productionCashUsageRows: () => [],
    renderAdminCashSection() {},
    productionCashUsageDailyTotals: () => [],
    normalizeDateValue: value => value, escapeHtml: String, money: String,
  });

  ctx.renderAdminCashManager();
  assert.match(els.adminBusinessCashBreakdown.innerHTML, /<span>Cash<\/span>[\s\S]*?<span>New Cash<\/span>[\s\S]*?>250<\/strong>/);
  assert.equal(els.adminCashTransferForm.transferDate.max, '2026-11-30');
  assert.equal(els.adminDailyCashSaleForm.saleDate.max, '2026-11-30');
  assert.equal(els.adminCashMonth.max, undefined);
  assert.ok(!els.adminCashNextMonth.disabled);

  ctx.moveAdminCashMonth(1);
  assert.equal(els.adminCashMonth.value, '2026-12');
  assert.equal(els.adminCashTransferForm.transferDate.value, '2026-12-01');
  assert.equal(els.adminDailyCashSaleForm.saleDate.max, '2026-12-31');
  assert.equal(els.adminCashAccountsForm.productionOpening.readOnly, false);

  ctx.moveAdminCashMonth(1);
  assert.equal(els.adminCashMonth.value, '2027-01');
  ctx.setAdminCashMonth('2028-02');
  assert.equal(els.adminCashTransferForm.transferDate.max, '2028-02-29');
});

test('new notes stay separate until manually transferred into production and carry to the next month', () => {
  const state = {
    adminCashPeriods: [{ month: '2026-12', businessOpeningByChannel: { cash: 1000 }, productionOpening: 500 }],
    purchases: [{ date: '2026-12-24', payments: [{ date: '2027-01-02', channel: 'cash', amount: 200 }] }],
    adminCashTransfers: [
      { transferDate: '2026-12-24', fromAccount: 'new_notes_deposit', toAccount: 'new_notes', amount: 250 },
    ],
    stock: [
      { productionDate: '2026-12-20', cashValue: 50 },
      { productionDate: '2026-12-21', cashValue: 100 },
      { productionDate: '2027-01-02', cashValue: 80 },
    ],
    sales: [],
  };
  const ctx = context([
    'normalizeDateValue', 'normalizeBusinessCashChannel', 'normalizeBusinessCashBalances', 'cashMonthStart',
    'previousCashMonth', 'dateInCashMonth', 'businessCashBalancesTotal', 'adminCashTotals',
    'productionCashUsageRows', 'cashFloatTotals',
  ], {
    state, ADMIN_CASH_START_DATE: '2026-10-01', ADMIN_CASH_FIRST_MONTH: '2026-09',
    ADMIN_CASH_RESET_MONTH: '2026-12', CASH_FLOAT_START_DATE: '2026-09-16', today: '2026-12-31',
    BUSINESS_CASH_CHANNELS: [{ id: 'cash', label: 'Cash' }],
    adminCashPeriod: (month) => state.adminCashPeriods.find((period) => period.month === month),
  });
  const beforeTransfer = ctx.adminCashTotals('2026-12');
  assert.equal(beforeTransfer.newNotesAvailable, 250);
  assert.equal(beforeTransfer.productionAvailable, 350);
  assert.equal(beforeTransfer.businessAvailable, 1000);
  assert.equal(ctx.cashFloatTotals().transfersIn, 0);

  state.adminCashTransfers.push({ transferDate: '2026-12-26', fromAccount: 'new_notes', toAccount: 'production', amount: 120 });
  const december = ctx.adminCashTotals('2026-12');
  assert.equal(december.newNotesAvailable, 130);
  assert.equal(december.productionAvailable, 470);
  assert.equal(december.businessAvailable, 1000);
  const float = ctx.cashFloatTotals();
  assert.equal(float.transfersIn, 120);
  assert.equal(float.transfersOut, 0);
  assert.equal(float.available, 470);

  const january = ctx.adminCashTotals('2027-01');
  assert.equal(january.businessOpening, 1000);
  assert.equal(january.businessAvailable, 800);
  assert.equal(january.newNotesAvailable, 130);
  assert.equal(january.productionAvailable, 390);
});

test('business transfers to Production Float or the new-note reserve use physical Cash',()=>{
  const state={adminCashTransfers:[]};
  const els={adminCashStatus:{textContent:''}};
  const form={
    transferDate:{value:'2026-10-01'},fromAccount:{value:'business'},toAccount:{value:'production'},
    businessChannel:{value:'kpay'},toBusinessChannel:{value:'aya_pay'},amount:{value:'250'},note:{value:''},
    reset(){},
  };
  const ctx=context(['normalizeBusinessCashChannel','addAdminCashTransfer','cashTransferNeedsBusinessNotes'],{
    state,els,ADMIN_CASH_START_DATE:'2026-10-01',defaultAdminCashDate:'2026-10-01',
    currentStaff:()=>({role:'admin',name:'Admin'}),normalizeDateValue:value=>value,
    uid:()=> 'transfer-1',saveState:()=>{},renderAll:()=>{},
    cashAccountMovementLabel:account=>account,money:value=>String(value),
  });
  ctx.addAdminCashTransfer(form);
  assert.equal(state.adminCashTransfers.length,1);
  assert.equal(state.adminCashTransfers[0].businessChannel,'cash');
  form.transferDate.value = '2026-10-01';
  form.toAccount.value = 'new_notes';
  form.businessChannel.value = 'kpay';
  ctx.addAdminCashTransfer(form);
  assert.equal(state.adminCashTransfers[0].toAccount,'new_notes');
  assert.equal(state.adminCashTransfers[0].businessChannel,'cash');
});

test('business cash can transfer between different channels without changing the business total',()=>{
  const state={adminCashTransfers:[]};
  const els={adminCashStatus:{textContent:''}};
  const form={
    transferDate:{value:'2026-10-06'},fromAccount:{value:'business'},toAccount:{value:'business'},
    businessChannel:{value:'kpay'},toBusinessChannel:{value:'aya_pay'},amount:{value:'10000000'},note:{value:'KPay limit'},
    reset(){},
  };
  const ctx=context(['normalizeBusinessCashChannel','addAdminCashTransfer','cashTransferNeedsBusinessNotes'],{
    state,els,ADMIN_CASH_START_DATE:'2026-10-01',defaultAdminCashDate:'2026-10-01',
    currentStaff:()=>({role:'admin',name:'Admin'}),normalizeDateValue:value=>value,
    uid:()=> 'transfer-2',saveState:()=>{},renderAll:()=>{},
    cashAccountMovementLabel:(account,channel)=>account==='business'?`Business Cash (${channel})`:account,
    money:value=>String(value),
  });
  ctx.addAdminCashTransfer(form);
  assert.equal(state.adminCashTransfers.length,1);
  assert.equal(state.adminCashTransfers[0].businessChannel,'kpay');
  assert.equal(state.adminCashTransfers[0].toBusinessChannel,'aya_pay');
  assert.match(els.adminCashStatus.textContent,/kpay.*aya_pay/);
});

test('daily transfer groups receipts and subtracts expenses from the matching cash account',()=>{
  const state={
    sales:[{id:'sale-1',voucherNumber:'V1',salePerson:'Admin',payments:[
      {paymentDate:'2026-10-01',paymentType:'Cash',amount:1000},
      {paymentDate:'2026-10-01',paymentType:'KBZPay',amount:500},
      {paymentDate:'2026-10-01',paymentType:'AYA Pay',amount:200},
      {paymentDate:'2026-10-01',paymentType:'WavePay',amount:400},
      {paymentDate:'2026-10-01',paymentType:'Bank Transfer',amount:300},
      {paymentDate:'2026-10-01',paymentType:'AYA Banking',amount:900},
    ]}],
    expenses:[
      {expenseDate:'2026-10-01',paidBy:'Cash',amount:100},
      {expenseDate:'2026-10-01',paidBy:'KBZPay',amount:50},
      {expenseDate:'2026-10-01',paidBy:'AYA Pay',amount:40},
      {expenseDate:'2026-10-01',paidBy:'WavePay',amount:20},
      {expenseDate:'2026-10-01',paidBy:'Bank Transfer',amount:30},
      {expenseDate:'2026-10-01',paidBy:'AYA Banking',amount:500},
    ],
  };
  const ctx=context(['expensePaidBy','allPayments','dailyTransferPaymentChannel','dailyTransferBreakdown'],{state});
  const rows=ctx.dailyTransferBreakdown('2026-10-01');
  assert.deepEqual(JSON.parse(JSON.stringify(rows)),[
    {businessChannel:'cash',label:'Cash',received:1000,expense:100,adjustment:0,adjustmentNote:'',net:900},
    {businessChannel:'kpay',label:'KPay',received:500,expense:50,adjustment:0,adjustmentNote:'',net:450},
    {businessChannel:'aya_pay',label:'AYA Pay',received:200,expense:40,adjustment:0,adjustmentNote:'',net:160},
    {businessChannel:'wave',label:'Wave',received:400,expense:20,adjustment:0,adjustmentNote:'',net:380},
    {businessChannel:'banking',label:'Banking',received:300,expense:30,adjustment:0,adjustmentNote:'',net:270},
  ]);
});

test('admin daily transfer can update a completed date with an audited adjustment',()=>{
  const state={adminDailyCashSales:[],adminDailyTransfers:[]};
  let editorRows=[{businessChannel:'cash',label:'Cash',received:1000,expense:100,adjustment:0,adjustmentNote:'',net:900}];
  const els={summaryDate:{value:'2026-10-01'}};
  let saves=0;
  const ctx=context(['transferDailySummary'],{
    state,els,reportMode:'day',ADMIN_CASH_START_DATE:'2026-10-01',today:'2026-10-01',
    currentStaff:()=>({role:'admin',name:'Owner'}),dailyTransferRowsFromEditor:()=>editorRows,
    dailyTransferForDate:date=>state.adminDailyTransfers.find(item=>item.transferDate===date),
    confirm:()=>true,money:value=>String(value),saveState:()=>{saves+=1;},renderAll:()=>{},
  });
  ctx.transferDailySummary();
  editorRows=[{businessChannel:'cash',label:'Cash',received:1000,expense:100,adjustment:-25,adjustmentNote:'Cash short',net:875}];
  ctx.transferDailySummary();
  assert.equal(saves,2);
  assert.equal(state.adminDailyTransfers.length,1);
  assert.equal(state.adminDailyTransfers[0].id,'daily-transfer-2026-10-01');
  assert.equal(state.adminDailyCashSales.length,3);
  assert.equal(state.adminDailyCashSales[0].settlementType,'expense_shortfall');
  assert.equal(state.adminDailyCashSales[0].amount,100);
  assert.equal(state.adminDailyCashSales[1].settlementType,'deposit');
  assert.equal(state.adminDailyCashSales[1].amount,1000);
  assert.equal(state.adminDailyCashSales[2].settlementType,'expense_shortfall');
  assert.equal(state.adminDailyCashSales[2].amount,25);
  assert.match(state.adminDailyCashSales[2].note,/Cash short/);
  assert.equal(state.adminDailyTransfers[0].totalAdjustment,-25);
  assert.equal(state.adminDailyTransfers[0].totalNet,875);
});

function syncContext({dirty=false,deletes=false,entities=[],initial=false,noBase=false}={}) {
  const calls=[];
  const base={stock:[{id:'keep'}]};
  const ctx=context(['pullSharedState'],{
    staffSessionEnabled:false,
    sharedSyncSaving:false,sharedSyncPulling:false,sharedSyncReady:true,
    sharedSyncBase:noBase?null:base,sharedSyncDirty:dirty,sharedSyncFailureCount:2,sharedSyncUpdatedAt:1,
    sharedSyncLastPullAt:0,
    sharedSyncDeleteIntents:{},state:{},window:{},
    fetchSyncEnvelope:async()=>({cursor:2,entities,values:[]}),
    fetchCompleteSharedState:async()=>({updatedAt:2,state:{}}),
    hasDeleteIntents:()=>deletes,
    normalizeState:x=>(calls.push('normalize'),x),
    applySyncEnvelope:()=>({}),stateBusinessScore:()=>1,
    sharedStatePayload:()=>({}),mergeSharedChanges:()=>({}),sameSharedState:()=>true,
    applySharedState:()=>calls.push('apply'),setSyncBase:()=>calls.push('base'),
    setSyncDirty:()=>{},renderAll:()=>calls.push('render'),
    pushSharedState:async()=>calls.push('push'),
    pendingStockAudit:{},recoverPendingStockAudit(){},
    setCloudSyncGuard:()=>{},setCloudSyncStatus:()=>{},syncedTimeLabel:()=>'',
    localStorage:{setItem:()=>{}},
  });
  return {ctx,calls,base,initial};
}
test('empty clean sync skips normalization, cloning, rendering and baseline replacement', async()=>{
  const {ctx,calls,base}=syncContext();await ctx.pullSharedState();
  assert.deepEqual(calls,[]);assert.equal(ctx.sharedSyncBase,base);
  assert.equal(ctx.sharedSyncUpdatedAt,2);assert.equal(ctx.sharedSyncPulling,false);
  assert.equal(ctx.sharedSyncFailureCount,0);
});
test('empty sync still pushes dirty edits; initial and changed snapshots still apply', async()=>{
  const dirty=syncContext({dirty:true});await dirty.ctx.pullSharedState();assert.ok(dirty.calls.includes('push'));
  for(const options of [{initial:true},{entities:[{entityKey:'new'}]}]){
    const c=syncContext(options);await c.ctx.pullSharedState({initial:!!options.initial});
    assert.ok(c.calls.includes('normalize'));assert.ok(c.calls.includes('apply'));assert.ok(c.calls.includes('render'));
  }
});
test('complete bootstrap without a merge baseline applies the fetched cloud state', async()=>{
  const c=syncContext({noBase:true});
  await c.ctx.pullSharedState();
  assert.ok(c.calls.includes('normalize'));
  assert.ok(c.calls.includes('apply'));
  assert.ok(c.calls.includes('render'));
});
test('baseline-free merge rejects stale cached history but keeps newer offline records',()=>{
  const cursor=Date.parse('2026-10-16T12:00:00.000Z');
  const ctx=context(['syncRecordTimestamp','mergeSharedWithoutBase'],{
    sharedSyncDeleteIntents:{},sharedSyncUpdatedAt:cursor,cloneSharedState:structuredClone,
    syncEntityKey:(_section,item)=>item.id,deleteIntentSet:()=>new Set(),
  });
  const remote={
    sales:[
      {id:'remote',updatedAt:'2026-10-16T11:30:00.000Z',value:'cloud'},
      {id:'same',updatedAt:'2026-10-16T11:45:00.000Z',value:'cloud-newer'},
    ],
    settings:{source:'cloud'},
  };
  const local={
    sales:[
      {id:'stale-only',createdAt:'2026-09-01T00:00:00.000Z',value:'old-cache'},
      {id:'same',updatedAt:'2026-09-02T00:00:00.000Z',value:'old-cache'},
      {id:'offline-new',createdAt:'2026-10-16T12:05:00.000Z',value:'keep'},
    ],
    settings:{source:'old-cache'},
  };
  const merged=ctx.mergeSharedWithoutBase(local,remote,{},cursor);
  assert.deepEqual(JSON.parse(JSON.stringify(merged.sales)),[
    {id:'offline-new',createdAt:'2026-10-16T12:05:00.000Z',value:'keep'},
    {id:'remote',updatedAt:'2026-10-16T11:30:00.000Z',value:'cloud'},
    {id:'same',updatedAt:'2026-10-16T11:45:00.000Z',value:'cloud-newer'},
  ]);
  assert.deepEqual(JSON.parse(JSON.stringify(merged.settings)),{source:'cloud'});
});
test('pending delete intents cannot take the empty-clean fast path',async()=>{
  const c=syncContext({deletes:true});await c.ctx.pullSharedState();assert.ok(c.calls.includes('normalize'));
});
test('failed poll releases the lock and preserves the merge baseline', async()=>{
  const c=syncContext();c.ctx.fetchSyncEnvelope=async()=>{throw new Error('offline')};
  await c.ctx.pullSharedState();assert.equal(c.ctx.sharedSyncPulling,false);assert.equal(c.ctx.sharedSyncBase,c.base);assert.equal(c.ctx.sharedSyncReady,false);
});

test('complete bootstrap uses the authenticated full-state endpoint', async()=>{
  const ctx=context(['fetchCompleteSharedState'],{
    fetchFullSharedState:async()=>({updatedAt:130,state:{stock:[{id:'current'}]}}),
    normalizeState:value=>value,
  });
  const result=await ctx.fetchCompleteSharedState();
  assert.equal(result.updatedAt,130);assert.equal(result.bootstrap,'full-state');
  assert.deepEqual(result.state.stock,[{id:'current'}]);
});

test('D1 quota fallback keeps a device cache instead of applying an older recovery', async()=>{
  const c=syncContext();let recoveryReads=0;
  c.ctx.fetchSyncEnvelope=async()=>{const error=new Error('quota');error.code='D1_DAILY_READ_LIMIT';throw error;};
  c.ctx.fetchRecoverySharedState=async()=>{recoveryReads+=1;return {updatedAt:1,state:{}};};
  await c.ctx.pullSharedState();
  assert.equal(recoveryReads,0);assert.ok(!c.calls.includes('apply'));assert.equal(c.ctx.window.b3SharedSync.offline,true);
});

const renderers=['renderHome','renderMetrics','renderHistory','renderStockCashValueField','renderSticker','updateSaleStepNav','renderSaleItems','renderVoucherPaymentDetails','renderSaleDrafts','renderInventory','renderSummary','renderFinance','renderCashFloat','renderSettings','renderDeliveryExpenseFields','renderExpenseTable','renderVoucherHistory','renderReceivables','renderThadingyutOrders','renderFulfillmentTable','renderCodeCheckTable','renderProductionOrders'];
test('render routing runs only the active view and clears read-only hidden rows',()=>{
  const called=[],cleared=[];
  const ctx=context(['renderActiveView'],{
    currentStaff:()=>({id:'test'}),activeRenderView:'stock',
    els: {},
    document:{getElementById:id=>({childNodes:[{}],replaceChildren:()=>cleared.push(id)})},
    ...Object.fromEntries(renderers.map(n=>[n,()=>called.push(n)])),
  });
  ctx.renderActiveView();assert.deepEqual(called,['renderStockCashValueField']);
  assert.ok(cleared.includes('inventoryTable'));assert.ok(!cleared.includes('saleItemList'));
  called.length=0;cleared.length=0;ctx.activeRenderView='shop-inventory';ctx.renderActiveView();
  assert.deepEqual(called,['renderInventory']);assert.ok(!cleared.includes('inventoryTable'));
  for(const view of ['home','dashboard','sticker','sale','reports','finance','cashfloat','settings','expense','vouchers','receivables','thadingyut','fulfillment','codecheck','production','stock-inventory']){
    called.length=0;ctx.activeRenderView=view;ctx.renderActiveView();assert.ok(called.length>0,view);
  }
  ctx.currentStaff=()=>null;called.length=0;ctx.renderActiveView();assert.deepEqual(called,[]);
});

test('inventory pagination searches the full list and keeps page bounds valid',()=>{
  const nodes=new Map();const node=id=>{if(!nodes.has(id))nodes.set(id,{});return nodes.get(id)};
  const els={inventoryCategoryFilter:{options:[{}],value:''},inventorySearch:{value:''},inventoryFilter:{value:'all'},inventoryTypeFilter:{value:'all'},inventoryLocationFilter:{value:'shop'},inventorySubCategoryFilter:{value:''},inventoryNoteCountFilter:{value:''},inventoryTable:{innerHTML:''}};
  const stock=Array.from({length:235},(_,i)=>({id:`s${i}`,productCode:`F${String(i).padStart(4,'0')}`,createdAt:'2026-08-31',status:'available',inventoryLocation:'shop',itemType:'floral',description:'test'}));
  const ctx=context(['renderInventory','stockSubcategoryLabel','inventoryMoneyBouquetQuery','normalizedSalesProductText','isMoneyBouquetCategory'],{els,state:{stock,sales:[]},inventoryPage:1,inventoryQueryKey:'',INVENTORY_PAGE_SIZE:100,document:{querySelector:node},isCashInventoryItem:()=>false,stockUnitCost:()=>0,money:()=>'',escapeHtml:x=>String(x??''),hasPermission:()=>false,inventoryLocationLabel:x=>x});
  ctx.renderInventory();assert.equal((els.inventoryTable.innerHTML.match(/<tr>/g)||[]).length,100);
  assert.match(node('#inventoryPageInfo').textContent,/1–100 \/ 235/);
  ctx.inventoryPage=3;ctx.renderInventory();assert.equal((els.inventoryTable.innerHTML.match(/<tr>/g)||[]).length,35);assert.equal(node('#inventoryNextPage').disabled,true);
  els.inventorySearch.value='F0000';ctx.renderInventory();assert.equal(ctx.inventoryPage,1);assert.match(els.inventoryTable.innerHTML,/F0000/);
  els.inventorySearch.value='missing';ctx.renderInventory();assert.equal(node('#inventoryPageInfo').textContent,'0 records');
  els.inventorySearch.value='';ctx.inventoryPage=99;ctx.renderInventory();assert.equal(ctx.inventoryPage,1);
  ctx.inventoryPage=99;ctx.renderInventory();assert.equal(ctx.inventoryPage,3);
});

test('mobile inventory renders compact cards and searches the full filtered list',()=>{
  const nodes = new Map();
  const node = (id) => {
    if (!nodes.has(id)) nodes.set(id, {});
    return nodes.get(id);
  };
  const els = {
    inventoryCategoryFilter: { options: [{}], value: '' }, inventorySearch: { value: '' },
    inventoryFilter: { value: 'all' }, inventoryTypeFilter: { value: 'all' },
    inventoryLocationFilter: { value: 'shop' }, inventorySubCategoryFilter: { value: '' }, inventoryNoteCountFilter: { value: '' }, inventoryTable: {},
  };
  const stock = Array.from({ length: 25 }, (_, index) => ({
    id: `s${index}`, productCode: `F${index}`, status: 'available', inventoryLocation: 'shop',
    description: `Red rose ${index}`, salePrice: 20000, createdAt: '2026-12-12',
  }));
  const ctx = context(['renderInventory', 'stockSubcategoryLabel', 'inventoryMoneyBouquetQuery', 'normalizedSalesProductText', 'isMoneyBouquetCategory'], {
    els, state: { stock, sales: [] }, inventoryPage: 1, inventoryQueryKey: '', INVENTORY_PAGE_SIZE: 100,
    document: { querySelector: node }, matchMedia: () => ({ matches: true }), isCashInventoryItem: () => false,
    stockUnitCost: () => 0, money: (value) => `${value} MMK`, escapeHtml: (value) => String(value ?? ''),
    hasPermission: () => false, inventoryLocationLabel: (value) => value,
  });
  ctx.renderInventory();
  assert.equal(els.inventoryTable.innerHTML, '');
  assert.equal((node('#inventoryCards').innerHTML.match(/class="inventory-card"/g) || []).length, 20);
  assert.match(node('#inventoryPageInfo').textContent, /1–20 \/ 25/);
  els.inventorySearch.value = 'rose F1 red';
  ctx.renderInventory();
  assert.match(node('#inventoryCards').innerHTML, /<strong>F1<\/strong>/);
  els.inventorySearch.value = 'F1';
  ctx.renderInventory();
  assert.equal(node('#inventoryCards').innerHTML.match(/<strong>(F\d+)<\/strong>/)[1], 'F1');
  els.inventoryFilter.value = 'sold';
  ctx.renderInventory();
  assert.equal(node('#inventoryFilterCount').textContent, '1');
  assert.match(node('#inventoryCards').innerHTML, /ရှာထားတဲ့ Stock မတွေ့ပါ/);
});

test('money bouquet inventory matches stored denomination and note count exactly and totals all available matches',()=>{
  const nodes=new Map();
  const node=id=>{if(!nodes.has(id))nodes.set(id,{});return nodes.get(id);};
  const els={
    inventoryCategoryFilter:{options:[{}],value:'ငွေသားပန်းစည်း'},inventorySearch:{value:'5000 20'},
    inventoryFilter:{value:'available'},inventoryTypeFilter:{value:'all'},inventoryLocationFilter:{value:'shop'},
    inventorySubCategoryFilter:{value:'5000'},inventoryNoteCountFilter:{value:''},inventoryTable:{},
  };
  const stock=Array.from({length:105},(_,i)=>({
    id:`id-${i}`,productCode:`MATCH-${i}`,description:'5000 × 20 အထောင်',category:'ငွေသားပန်းစည်း',
    status:'available',inventoryLocation:'shop',moneyBouquet:{denomination:5000,noteCount:20},
  }));
  const template=stock[0];
  stock.push(
    {...template,id:'wrong-count',productCode:'WRONG-COUNT',description:'5000 × 100 အထောင် 20',moneyBouquet:{denomination:5000,noteCount:100}},
    {...template,id:'other-value',productCode:'OTHER-DENOMINATION',moneyBouquet:{denomination:10000,noteCount:20}},
    {...template,id:'sold',productCode:'SOLD-ONE',status:'sold'},
    {...template,id:'pending',productCode:'OTHER-LOCATION',inventoryLocation:'pending'},
    {...template,id:'legacy',productCode:'LEGACY',moneyBouquet:undefined},
  );
  const ctx=context(['renderInventory','stockSubcategoryLabel','inventoryMoneyBouquetQuery','inventoryMoneyBouquetGroups','renderInventoryMoneyGroups','normalizedSalesProductText','isMoneyBouquetCategory'],{
    els,state:{stock,sales:[]},inventoryPage:1,inventoryQueryKey:'',INVENTORY_PAGE_SIZE:100,MONEY_BOUQUET_DENOMINATIONS:[5000,10000],
    document:{querySelector:node},isCashInventoryItem:()=>false,stockUnitCost:()=>0,money:()=>'',escapeHtml:x=>String(x??''),
    hasPermission:()=>false,inventoryLocationLabel:x=>x,
  });
  ctx.renderInventory();
  assert.equal(node('#inventoryAvailableTotal').textContent,'လက်ကျန် စုစုပေါင်း 105 ခု');
  assert.equal(node('#inventoryNextPage').disabled,false);
  assert.doesNotMatch(els.inventoryTable.innerHTML,/WRONG-COUNT|OTHER-DENOMINATION|SOLD-ONE|OTHER-LOCATION|LEGACY/);
  els.inventorySearch.value='';
  els.inventoryNoteCountFilter.value='100';
  ctx.renderInventory();
  assert.equal(node('#inventoryAvailableTotal').textContent,'လက်ကျန် စုစုပေါင်း 1 ခု');
  assert.match(els.inventoryTable.innerHTML,/WRONG-COUNT/);
  assert.equal(node('#inventoryPages').hidden,true);
  assert.equal(ctx.inventoryMoneyBouquetQuery('၅,၀၀၀×၂၀').noteCount,20);
  ctx.renderInventoryMoneyGroups('shop');
  assert.match(node('#inventoryMoneyGroupList').innerHTML, /data-inventory-money-group="5000 20">\s*<span>20 ရွက်<\/span><strong>105 စည်း/);
  assert.match(node('#inventoryMoneyGroupList').innerHTML, /data-inventory-money-group="5000 100">\s*<span>100 ရွက်<\/span><strong>1 စည်း/);
  ctx.renderInventoryMoneyGroups('pending');
  assert.match(node('#inventoryMoneyGroupList').innerHTML, /data-inventory-money-group="5000 20">\s*<span>20 ရွက်<\/span><strong>1 စည်း/);
  assert.doesNotMatch(node('#inventoryMoneyGroupList').innerHTML, /data-inventory-money-group="5000 100"/);
});

test('voucher history cards show item lines and retain payments from other dates',()=>{
  const sale={
    id:'sale-2688',voucherNumber:'2688',saleDate:'2026-09-03',salePerson:'Ei San',
    totalPrice:345000,fulfillmentDate:'2026-09-03',fulfillmentStatus:'delivered',
    items:['rose-one','rose-two'].map(id=>({id,productionBatchId:'rose-one',description:'Rose bouquet',
      productCode:'M1296',quantity:1,unitPrice:75000,price:75000})),
    payments:[{id:'payment-2688',paymentDate:'2026-09-04',paymentType:'KBZPay',amount:345000,kind:'initial'}],
  };
  const els={
    voucherHistorySearch:{value:''},voucherHistoryDate:{value:'2026-09-03',dataset:{scope:'all'}},
    voucherHistoryPaymentType:{value:'all'},voucherHistorySort:{value:'date-desc'},
    voucherHistoryList:{innerHTML:''},voucherHistoryTitle:{},personalVoucherList:{},voucherHistoryWorkspace:{},
  };
  const ctx=context(['renderVoucherHistory','renderVoucherItemSummary','voucherMatchesPaymentType','voucherItemGroups'],{
    els,state:{sales:[sale]},currentStaff:()=>({role:'admin'}),isPersonalSaleAccount:()=>false,
    saleItemCodeText:item=>item.productCode,salePaid:s=>s.payments.reduce((sum,p)=>sum+p.amount,0),
    saleBalance:s=>s.totalPrice-s.payments.reduce((sum,p)=>sum+p.amount,0),byDateDesc:()=>0,
    voucherPopupButton:s=>s.voucherNumber,money:value=>`${value} MMK`,paymentKindBadge:()=>'',
    escapeHtml:value=>String(value??''),fulfillmentMethodLabel:()=>'',fulfillmentStatusLabel:()=>'',lucideMarkup:()=>'',
  });
  ctx.renderVoucherHistory();
  assert.match(els.voucherHistoryList.innerHTML,/<li class="voucher-history-card">/);
  const summary = els.voucherHistoryList.innerHTML.match(/<summary>([\s\S]*?)<\/summary>/)?.[1] || "";
  assert.match(summary,/2688/);
  assert.match(summary,/KBZPay <strong>345000 MMK/);
  assert.match(summary,/voucher-history-desktop-preview voucher-history-item-preview/);
  assert.match(summary,/Rose bouquet/);
  assert.doesNotMatch(summary,/M1296|Received Payments/);
  assert.match(els.voucherHistoryList.innerHTML,/Rose bouquet[\s\S]*M1296 · 75000 MMK × 2[\s\S]*150000 MMK/);
  assert.equal(els.voucherHistoryList.innerHTML.match(/<li class="voucher-history-item">/g).length,1);
  assert.match(els.voucherHistoryList.innerHTML,/<details class="voucher-history-payment-records">/);
  assert.match(els.voucherHistoryList.innerHTML,/<details class="voucher-history-details">/);
  assert.match(els.voucherHistoryList.innerHTML,/2026-09-04 · KBZPay/);
  assert.doesNotMatch(els.voucherHistoryList.innerHTML,/Payment မရှိသေးပါ/);
  els.voucherHistoryDate.value='2026-09-04';
  ctx.renderVoucherHistory();
  assert.doesNotMatch(els.voucherHistoryList.innerHTML,/2688/);
});

test('personal voucher history shows only the selected day and creator, with search within that day',()=>{
  const staff={id:'staff-online-1',name:'Online One',role:'cashier'};
  const els={
    voucherHistorySearch:{value:''},voucherHistoryDate:{value:'2026-12-12',dataset:{}},
    voucherHistoryPaymentType:{value:'all'},voucherHistorySort:{value:'date-desc'},
    voucherHistoryTitle:{},personalVoucherList:{},voucherHistoryWorkspace:{},
  };
  const ctx=context([
    'renderVoucherHistory','renderPersonalVoucherCards','voucherBelongsToStaff',
    'voucherMatchesPaymentType','staffSalePersonMode','isPersonalSaleAccount',
  ],{
    els,yangonCalendarDate:()=>'2026-12-12',currentStaff:()=>staff,
    state:{sales:[
      {id:'1',voucherNumber:'OWN-1',saleDate:'2026-12-01',createdByStaffId:staff.id,salePerson:'Old Login Name',customerName:'Rose'},
      {id:'2',voucherNumber:'LEGACY-2',saleDate:'2026-12-02',salePerson:' online one '},
      {id:'3',voucherNumber:'OTHER-3',saleDate:'2026-12-03',createdByStaffId:'staff-online-2',salePerson:staff.name},
      {id:'4',voucherNumber:'TODAY-4',saleDate:'2026-12-12',createdByStaffId:staff.id},
      {id:'5',voucherNumber:'OTHER-5',saleDate:'2026-12-12',createdByStaffId:'staff-online-2',salePerson:staff.name},
    ]},
    saleBalance:()=>0,byDateDesc:()=>0,voucherPopupButton:s=>s.voucherNumber,
    money:value=>`${value || 0} MMK`,escapeHtml:value=>String(value??''),
    fulfillmentMethodLabel:()=>'',fulfillmentStatusLabel:()=>'',lucideMarkup:()=>'',
  });
  ctx.renderVoucherHistory();
  assert.equal(els.voucherHistoryDate.value,'2026-12-12');
  assert.equal(els.voucherHistoryWorkspace.hidden,true);
  assert.equal(els.personalVoucherList.hidden,false);
  assert.match(els.personalVoucherList.innerHTML,/TODAY-4/);
  assert.doesNotMatch(els.personalVoucherList.innerHTML,/OWN-1|LEGACY-2|OTHER-/);
  els.voucherHistoryDate.value='';
  ctx.renderVoucherHistory();
  assert.equal(els.voucherHistoryDate.value,'2026-12-12');
  assert.doesNotMatch(els.personalVoucherList.innerHTML,/OWN-1|LEGACY-2|OTHER-/);
  els.voucherHistoryDate.value='2026-12-01';
  els.voucherHistorySearch.value='rose';
  ctx.renderVoucherHistory();
  assert.match(els.personalVoucherList.innerHTML,/OWN-1/);
  assert.doesNotMatch(els.personalVoucherList.innerHTML,/LEGACY-2/);
});

test('available inventory export includes complete item details and paper color',()=>{
  const item={
    id:'stock-1',productCode:'F1001',itemType:'floral',productionDate:'2026-09-20',
    productionStartedAt:'2026-09-20T08:15:30.000Z',description:'Rose bouquet',category:'Floral',
    subCategory:'Rose',paperColor:'Pink / White',cashValue:50000,salePrice:75000,
    florist:'Wati',createdBy:'Production',inventoryLocation:'shop',status:'available',
  };
  const ctx=context(['exportRows'],{
    state:{stock:[item],sales:[],expenses:[]},inDateRange:()=>true,
    stockUnitCost:stock=>stock.cashValue,inventoryLocationLabel:()=> 'Shop',
  });
  const result=ctx.exportRows({exportType:'inventory_available',startDate:'',endDate:'',stockStatus:'all'});
  assert.equal(result.rows.length,1);
  assert.equal(result.headers.length,result.rows[0].length);
  for(const [header,value] of [
    ['Production Time',item.productionStartedAt],['Description',item.description],['Paper Color',item.paperColor],
    ['Florist',item.florist],['Created By',item.createdBy],
  ]) assert.equal(result.rows[0][result.headers.indexOf(header)],value);
});

test('normalization builds one shared lookup for all vouchers and drafts',()=>{
  const body=source('normalizeState');
  assert.equal((body.match(/buildStockCostLookup\(normalized.stock\)/g)||[]).length,1);
  assert.match(body,/repairSaleItemCostsFromStock\(sale.items, normalized.stock, stockCostLookup, true\)/);
  assert.match(body,/saleItemCost\(item, normalized.stock, stockCostLookup\)/);
  assert.match(body,/repairSaleItemCostsFromStock\(draft.items, normalized.stock, stockCostLookup\)/);
});

test('saving must not skip an unread admin unlock on another device', async () => {
  const cursors=[]; const polls=[];
  const snapshot={stockAudits:[{id:'audit',completedAt:'old'}],stockAuditScans:[{id:'scan'}]};
  const ctx=context(['pushSharedState'],{
    sharedSyncReady:true,sharedSyncSaving:false,sharedSyncSavePromise:null,sharedSyncDirty:true,sharedSyncUpdatedAt:10,
    sharedSyncDeleteIntents:{},sharedSyncBase:null,sharedSyncLocalSnapshot:snapshot,state:{currentStaffId:'sale'},SHARED_SYNC_ENDPOINT:'/api/sync',
    cloneSharedState:structuredClone,sharedStatePayload:()=>snapshot,buildSharedPatch:()=>({arrays:{stockAuditScans:{upserts:[{id:'scan'}]}}}),
    currentStaff:()=>({name:'Sale'}),fetch:async()=>({ok:true,json:async()=>({cursor:12})}),
    sameSharedState:(a,b)=>JSON.stringify(a)===JSON.stringify(b),
    setSyncBase:(_,cursor)=>cursors.push(cursor),clearAppliedDeleteIntents(){},hasDeleteIntents:()=>false,
    pendingStockAudit:{},persistPendingStockAudit(){},
    setSyncDirty:value=>{ctx.sharedSyncDirty=value;},window:{},setCloudSyncStatus(){},syncedTimeLabel:()=>'',
    queueSharedStateSave(){},scheduleSharedSyncPoll:delay=>polls.push(delay)
  });
  await ctx.pushSharedState();
  // Admin unlock is at version 11; our scan write returns 12. Pull must still read 11.
  assert.deepEqual(cursors,[10]);
  assert.deepEqual(polls,[undefined]);
  assert.equal(ctx.sharedSyncSaving,false);
});

test('rebasing a voucher preserves a remote code link and payment when marking pickup done', () => {
  const ctx = context(['entityKey', 'syncEntityKey', 'sameSharedState', 'deleteIntentSet', 'mergeEntityArray']);
  const base = { id: 'sale-a', fulfillmentStatus: 'pending', items: [{ id: 'item-a' }], payments: [] };
  const local = { ...base, fulfillmentStatus: 'delivered', payments: [{ id: 'payment-local', amount: 100 }] };
  const remote = {
    ...base,
    items: [{ id: 'item-a', productCode: 'A' }],
    payments: [{ id: 'payment-remote', amount: 200 }],
  };
  const [merged] = ctx.mergeEntityArray('sales', [base], [local], [remote], {});
  assert.equal(merged.fulfillmentStatus, 'delivered');
  assert.equal(merged.items[0].productCode, 'A');
  assert.deepEqual(Array.from(merged.payments, (payment) => payment.id), ['payment-local', 'payment-remote']);
  assert.equal(ctx.mergeEntityArray('sales', [base], [local], [], {}).length, 0);
});
