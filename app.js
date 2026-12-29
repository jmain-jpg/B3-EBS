const STORAGE_KEY = "b3-floral-ebs-v2";
const LEGACY_STORAGE_KEY = "b3-floral-ebs-v1";
const AUTH_SESSION_KEY = "b3-floral-auth-device-v3";
const LEGACY_AUTH_SESSION_KEY = "b3-floral-auth-session-v2";
const STICKER_SETTINGS_KEY = "b3-floral-sticker-settings-v1";
const STICKER_BARCODE_DESIGN_DEPLOYED_AT = "2026-08-11T12:20:54.000Z";
const THEME_STORAGE_KEY = "b3-floral-theme-v1";
const SIDEBAR_STORAGE_KEY = "b3-floral-sidebar-collapsed-v1";
const SYNC_BASE_STORAGE_KEY = "b3-floral-sync-base-v1";
const SYNC_DIRTY_STORAGE_KEY = "b3-floral-sync-dirty-v1";
const SYNC_VERSION_STORAGE_KEY = "b3-floral-sync-version-v1";
const SYNC_DELETE_INTENTS_STORAGE_KEY = "b3-floral-sync-delete-intents-v1";
const STOCK_AUDIT_PENDING_KEY = "b3-floral-stock-audit-pending-v1";
const STOCK_AUDIT_SELECTION_KEY = "b3-floral-stock-audit-selection-v1";
const STOCK_AUDIT_SECTIONS = ["stockAudits", "stockAuditScans"];
const SHARED_SYNC_ENDPOINT = "/api/sync";
const SHARED_SYNC_PAGE_SIZE = 2000;
const SHARED_SYNC_ACTIVE_POLL_MS = 120000;
const SHARED_SYNC_HIDDEN_POLL_MS = 600000;
const SHARED_SYNC_MAX_POLL_MS = 900000;
const STAFF_PASSWORD_ITERATIONS = 210000;
const productionOrdersEnabled = true;
const MAX_PRODUCTION_PHOTOS = 4;
const MAX_PRODUCTION_PHOTO_EDGE = 1600;
const PRODUCTION_PHOTO_QUALITY = 0.78;
const MAX_STOCK_PHOTO_EDGE = 1400;
const STOCK_PHOTO_QUALITY = 0.76;
const MAX_STOCK_PHOTO_BYTES = 700 * 1024;
const STOCK_PHOTO_ENDPOINT = "/api/stock-photo";
const THADINGYUT_ORDER_DATE = "2026-10-26";
const CASH_FLOAT_START_DATE = "2026-09-16";
const MONEY_BOUQUET_DENOMINATIONS = [5000, 10000, 1000, 500, 200, 100, 50];
const BOUQUET_SHAPES = { upright: "အထောင်", round: "အဝိုင်း", heart: "အသည်း" };
const FLOWER_BOUQUET_CATEGORY = "ပန်းပန်းစည်း";
const CHOCOLATE_BOUQUET_CATEGORY = "ချောကလက်ပန်းစည်း";
const DOLL_BOUQUET_CATEGORY = "အရုပ်ပန်းစည်း";
const GIFT_SET_CATEGORY = "Gift Set";
const OTHER_GIFT_PRODUCT = "အခြား";
const DOLL_BOUQUET_TYPES = ["ဖော့ရုပ်", "ဘွဲ့ရုပ်", "ကောက်စက်ရုပ်", "ကီးချိန်းရုပ်", "ကားကပ်ရုပ်", "Blind Box", "အရုပ် (အမျိုးအစားမသတ်မှတ်)", OTHER_GIFT_PRODUCT];
const GIFT_SET_TYPES = ["မုန့်ဘူး", "Christmas Set", "Bubu Dudu Set", "မုန့်ခြင်း / ကန်တော့ခြင်း", "မုန့်အိတ်", "ရေခဲမုန့်ရုပ် Set / Box", "Mini Set", OTHER_GIFT_PRODUCT];
const GIFT_SET_TOY_TYPES = ["မုန့်ဘူး", "မုန့်အိတ်"];
const FLOWER_BOUQUET_TYPES = {
  "ရေမွှေးနှင်းဆီ": "ပွင့်",
  "နယ်သာလန်": "ပွင့်",
  "နှင်းဆီအစစ်": "ပွင့်",
  "နေကြာ": "ပွင့်",
  "ဂျူးလစ်": "ပွင့်",
  "ချောကလက်": "လုံး",
  "ပန်းတုစုံ": "",
  "ပန်းစစ်စုံ": "",
};
const ADMIN_CASH_START_DATE = "2026-10-01";
const ADMIN_CASH_FIRST_MONTH = CASH_FLOAT_START_DATE.slice(0, 7);
const ADMIN_CASH_RESET_MONTH = "2026-12";
const BUSINESS_CASH_CHANNELS = [
  { id: "cash", label: "Cash", openingInput: "businessOpeningCash" },
  { id: "kpay", label: "KPay", openingInput: "businessOpeningKpay" },
  { id: "aya_pay", label: "AYA Pay", openingInput: "businessOpeningAyaPay" },
  { id: "aya_banking", label: "AYA Banking", openingInput: "businessOpeningAyaBanking" },
  { id: "wave", label: "Wave", openingInput: "businessOpeningWave" },
  { id: "banking", label: "Banking", openingInput: "businessOpeningBanking" },
];

const today = new Date().toISOString().slice(0, 10);
const currentMonth = today.slice(0, 7);
const defaultCashFloatDate = today < CASH_FLOAT_START_DATE ? CASH_FLOAT_START_DATE : today;
const defaultAdminCashDate = today < ADMIN_CASH_START_DATE ? ADMIN_CASH_START_DATE : today;

const roleLabels = {
  admin: "Admin - all access",
  production: "Production - stock / sticker",
  cashier: "Sale Team - sale / stock",
  cashier_expense: "Sale Team + Expense",
  expense: "Expense - expense only",
  accountant: "Accountant - Finance + Sale",
  manager: "Manager - inventory / report",
};

const rolePermissions = {
  admin: ["dashboard", "stock", "sticker", "sale", "vouchers", "receivables", "codecheck", "production", "cashfloat", "expense", "purchase", "finance", "finance-full", "profit", "thadingyut", "fulfillment", "inventory", "reports", "settings", "home"],
  production: ["stock", "sticker", "production", "cashfloat", "thadingyut", "inventory", "home"],
  cashier: ["sale", "stock", "sticker", "vouchers", "receivables", "codecheck", "production", "thadingyut", "fulfillment", "inventory", "reports", "home"],
  cashier_expense: ["sale", "stock", "sticker", "vouchers", "receivables", "codecheck", "production", "expense", "thadingyut", "fulfillment", "inventory", "reports", "home"],
  expense: ["expense", "home"],
  accountant: ["sale", "stock", "sticker", "vouchers", "receivables", "codecheck", "production", "expense", "thadingyut", "fulfillment", "inventory", "reports", "finance", "finance-details", "home", "dashboard"],
  manager: ["inventory", "codecheck", "finance", "finance-full", "profit", "receivables", "thadingyut", "reports", "home", "dashboard"],
};

const defaultFulfillmentMethod = "walkin";
const defaultFulfillmentStatus = "delivered";

const defaultStaff = [
  { id: "staff-admin", name: "Admin", role: "admin", locked: true },
  { id: "staff-sale-team", name: "Sale Team", role: "cashier_expense" },
];
const defaultSalePersons = ["Admin", "Cashier"];

const defaultCategories = [
  { id: "cat-rose", name: "Rose Bouquet", prefix: "R", subcategories: ["Small", "Medium", "Premium"] },
  { id: "cat-mixed", name: "Mixed Bouquet", prefix: "B", subcategories: ["Birthday", "Love", "Congratulations"] },
  { id: "cat-money", name: "Money Bouquet", prefix: "M", subcategories: ["Normal", "Premium"] },
  { id: "cat-event", name: "Event Floral", prefix: "E", subcategories: ["Table", "Stage", "Lobby"] },
  { id: "cat-custom", name: "Custom Order", prefix: "C", subcategories: [] },
];
const paymentTypes = ["Cash", "KBZPay", "WavePay", "AYA Pay", "Bank Transfer"];
const defaultFinanceAccounts = paymentTypes.map((name) => ({ name, openingDate: "", openingBalance: 0 }));
const defaultExpenseCategories = [
  "ပန်း / ကုန်ကြမ်း",
  "Cake",
  "Delivery",
  "ဝန်ထမ်းစရိတ်",
  "ဆိုင်အသုံးစရိတ်",
  "Boss အသုံးစရိတ်",
  "Refund",
];
const expenseCategoryAliases = new Map([
  ["Delivery / Transport", "Delivery"],
  ["Voucher Delivery", "Delivery"],
  ["Cake / Gift", "Cake"],
  ["ဝန်ထမ်းစားစရိတ်", "ဝန်ထမ်းစရိတ်"],
  ["အိမ်ငှား / မီး / ရေ", "ဆိုင်အသုံးစရိတ်"],
  ["Other", "Boss အသုံးစရိတ်"],
  ["Refund / ပြန်အမ်းငွေ", "Refund"],
]);

function expenseCategoryName(category) {
  const name = String(category || "").trim();
  return expenseCategoryAliases.get(name) || name || "Uncategorized";
}

function configuredExpenseCategories(saved) {
  if (!Array.isArray(saved)) return [...defaultExpenseCategories];
  const names = saved.map((name) => String(name || "").trim()).filter(Boolean);
  // Delivery is pinned in the current settings. Older lists still contain
  // retired defaults and categories inferred from historical records.
  if (names.includes("Delivery")) return [...new Set(names.map(expenseCategoryName))];
  const retired = new Set(["လစာ", "Marketing", "ပြုပြင်ထိန်းသိမ်း", "Uncategorized"]);
  return [...new Set([...defaultExpenseCategories, ...names.filter((name) => !retired.has(name)).map(expenseCategoryName)])];
}

const codeFreeDescriptionKeywords = [
  "deli",
  "delivery",
  "cake",
  "service",
  "surprise",
  "paper",
  "print",
  "ribbon",
  "ဂျပ်ဖာ",
  "ဖဲကြိုး",
  "ပုလဲ",
  "ချောကလက်",
  "အလှဆင်",
  "လဲခ",
  "ဆွဲထုတ်ခ",
  "ကျန်ငွေ",
  "ပိုငွေ",
  "အပိုငွေ",
  "တိတ်ခွေ",
];

const codeRequiredDescriptionKeywords = [
  "bouquet",
  "blind box",
  "blindbox",
  "ပန်းစည်း",
  "ငွေသား",
  "အရုပ်",
  "ဝက်ဝံ",
  "ဝက်",
  "ယုန်",
  "နို့ဘူးကိုင်",
  "ဖော့",
  "ဖေ့ာ",
];

const retiredStaffIds = new Set(["staff-ah-tun", "staff-lone-lone"]);
const retiredStaffNames = new Set(["Ah Tun", "Lone Lone", "Production Team"]);
const stockFloristNames = ["Ah Tun", "Lone Lone", "Wati"];

const staffSessionEnabled = document.querySelector('meta[name="b3-staff-auth"]')?.content === "true";
const staffUsernameLogin = document.querySelector('meta[name="b3-staff-username"]')?.content === "true";
let staffAccessModule;
const pageDataEnabled = staffSessionEnabled && document.querySelector('meta[name="b3-page-data"]')?.content === "true";
const durableVoucherQueue = staffSessionEnabled && document.querySelector('meta[name="b3-voucher-queue"]')?.content === "true";
const liveDeviceQueues = staffSessionEnabled && document.querySelector('meta[name="b3-live-device-queues"]')?.content === "true";
const expenseOwnershipEnabled = staffSessionEnabled && document.querySelector('meta[name="b3-staff-expense-ownership"]')?.content === "true";
const queuedExpenses = new Map();
let expenseQueueFlush = null;
let expenseQueueRetry = null;
let pendingVoucherFlush = null;
let pendingVoucherRetry = null;
let voucherQueueModule = null;
const PAGE_DATA_REFRESH_MS = 120000;
const VOUCHER_PAGE_SIZE = 30;
let pageWorkspaceLoad = null;
let homePageRequest = null;
let homePageSummary = null;
let voucherPage = 1;
let voucherPageKey = "";
let voucherPageResult = null;
let voucherPageRequest = null;
let voucherPageSearchTimer = null;

let cloudStaff = null;
let staffLoginDirectory = [];
const initialDeviceSession = staffSessionEnabled ? { staffId: "" } : loadDeviceSession();
let pendingStockAudit = loadPendingStockAudit();
const state = recoverPendingStockAudit(loadState(), pendingStockAudit);
state.currentStaffId = initialDeviceSession.staffId;
let selectedStockId = "";
let latestStockEntryId = "";
let editingStockId = "";
let editingExpenseId = "";
let selectedPurchaseId = "";
let purchaseSkuSource;
const purchaseRequests = new Map();
let editingSaleId = "";
let activeSaleDraftId = "";
let reportMode = "day";
let saleItems = [];
let editingSaleItemId = "";
let stickerSettings = loadStickerSettings();
let importRows = [];
let importHeaders = [];
let stickerQueue = [];
let activeSaleStep = "info";
let activeHomeGroup = "";
const saleStepOrder = ["info", "items", "payment"];
let productionPhotoDraft = [];
const loadingSaleProductionPhotos = new Set();
let stockPhotoDraft = null;
let editStockPhotoDraft = null;
let salePaymentDraft = [];
let currentSaleNote = "";
let editingProductionOrderId = "";
let linkingProductionOrderId = "";
let productionBatchStock = null;
let activeReceivableSaleId = "";
let sharedSyncReady = false;
let sharedSyncSaving = false;
let sharedSyncSavePromise = null;
let sharedSyncPulling = false;
let sharedSyncPaused = false;
let restoredStaffSync = null;
let sharedSyncTimer = null;
let sharedSyncPollTimer = null;
let sharedSyncFailureCount = 0;
let sharedSyncLastPullAt = 0;
let sharedSyncInitialSettled = !location.protocol.startsWith("http");
let sharedSyncUpdatedAt = Number(localStorage.getItem(SYNC_VERSION_STORAGE_KEY) || 0);
let sharedSyncBase = loadSyncBase();
let sharedSyncDeleteIntents = loadSyncDeleteIntents();
let sharedSyncDirty = STOCK_AUDIT_SECTIONS.some((section) => pendingStockAudit[section]?.length) ||
  localStorage.getItem(SYNC_DIRTY_STORAGE_KEY) === "true" ||
  Boolean(sharedSyncBase && !sameSharedState(sharedStatePayload(), sharedSyncBase)) ||
  hasDeleteIntents(sharedSyncDeleteIntents);
let sharedSyncLocalSnapshot = cloneSharedState(sharedStatePayload());
let activeRenderView = "";
let inventoryPage = 1;
let inventoryQueryKey = "";
let inventorySearchTimer = null;
const INVENTORY_PAGE_SIZE = 100;

const els = {
  homePageSummary: document.querySelector("#homePageSummary"),
  voucherPageControls: document.querySelector("#voucherPageControls"),
  voucherPagePrevious: document.querySelector("#voucherPagePrevious"),
  voucherPageNext: document.querySelector("#voucherPageNext"),
  voucherPageNumber: document.querySelector("#voucherPageNumber"),
  loginScreen: document.querySelector("#loginScreen"),
  loginForm: document.querySelector("#loginForm"),
  loginStaff: document.querySelector("#loginStaff"),
  loginPassword: document.querySelector("#loginPassword"),
  loginSubmit: document.querySelector("#loginSubmit"),
  loginStatus: document.querySelector("#loginStatus"),
  appShell: document.querySelector("#appShell"),
  sidebar: document.querySelector("#sidebar"),
  appBackButton: document.querySelector("#appBackButton"),
  appHomeButton: document.querySelector("#appHomeButton"),
  menuToggle: document.querySelector("#menuToggle"),
  logoutButton: document.querySelector("#logoutButton"),
  themeToggle: document.querySelector("#themeToggle"),
  loginThemeToggle: document.querySelector("#loginThemeToggle"),
  cloudThemeToggle: document.querySelector("#cloudThemeToggle"),
  themeToggleLabel: document.querySelector("#themeToggleLabel"),
  currentStaffName: document.querySelector("#currentStaffName"),
  currentStaffRole: document.querySelector("#currentStaffRole"),
  homeGroupBack: document.querySelector("#homeGroupBack"),
  homeGroupGrid: document.querySelector("#homeGroupGrid"),
  homeEyebrow: document.querySelector("#homeEyebrow"),
  homeTitle: document.querySelector("#homeTitle"),
  homeDescription: document.querySelector("#homeDescription"),
  homeWorkQueues: document.querySelector("#homeWorkQueues"),
  saleAccountHome: document.querySelector("#saleAccountHome"),
  saleAccountActions: document.querySelector("#saleAccountActions"),
  personalSaleActions: document.querySelector("#personalSaleActions"),
  personalSaleExpense: document.querySelector("#personalSaleExpense"),
  adminDirectHome: document.querySelector("#adminDirectHome"),
  adminDirectActions: document.querySelector("#adminDirectActions"),
  cloudSyncStatus: document.querySelector("#cloudSyncStatus"),
  expenseSyncStatus: document.querySelector("#expenseSyncStatus"),
  cloudSyncButton: document.querySelector("#cloudSyncButton"),
  cloudForcePullButton: document.querySelector("#cloudForcePullButton"),
  cloudSyncGuard: document.querySelector("#cloudSyncGuard"),
  cloudSyncGuardMessage: document.querySelector("#cloudSyncGuardMessage"),
  cloudSyncRetryButton: document.querySelector("#cloudSyncRetryButton"),
  stockForm: document.querySelector("#stockForm"),
  productionCodeEntryBanner: document.querySelector("#productionCodeEntryBanner"),
  productionCodeEntryTitle: document.querySelector("#productionCodeEntryTitle"),
  productionCodeEntryDescription: document.querySelector("#productionCodeEntryDescription"),
  productionCodeEntryRequirement: document.querySelector("#productionCodeEntryRequirement"),
  productionCodeEntryMessage: document.querySelector("#productionCodeEntryMessage"),
  productionCodeEntryCancelButton: document.querySelector("#productionCodeEntryCancelButton"),
  saleForm: document.querySelector("#saleForm"),
  expenseForm: document.querySelector("#expenseForm"),
  expenseDate: document.querySelector("#expense input[name=\"expenseDate\"]"),
  expenseCategory: document.querySelector("#expenseForm select[name=\"category\"]"),
  expenseCategoryFilter: document.querySelector("#expenseCategoryFilter"),
  expensePaidBy: document.querySelector("#expenseForm select[name=\"paidBy\"]"),
  stockStatus: document.querySelector("#stockStatus"),
  stickerStatus: document.querySelector("#stickerStatus"),
  saleStatus: document.querySelector("#saleStatus"),
  productionComposeStatus: document.querySelector("#productionComposeStatus"),
  metricStock: document.querySelector("#metricStock"),
  metricSales: document.querySelector("#metricSales"),
  metricExpense: document.querySelector("#metricExpense"),
  metricNet: document.querySelector("#metricNet"),
  metricProductionPending: document.querySelector("#metricProductionPending"),
  metricFulfillmentDue: document.querySelector("#metricFulfillmentDue"),
  quickActionGrid: document.querySelector("#quickActionGrid"),
  queueDateLabel: document.querySelector("#queueDateLabel"),
  todayWorkQueue: document.querySelector("#todayWorkQueue"),
  attentionQueue: document.querySelector("#attentionQueue"),
  labelCode: document.querySelector("#labelCode"),
  labelBarcode: document.querySelector("#labelBarcode"),
  labelDescription: document.querySelector("#labelDescription"),
  labelPrice: document.querySelector("#labelPrice"),
  printArea: document.querySelector("#printArea"),
  stockCategory: document.querySelector("#stockCategory"),
  stockSubCategory: document.querySelector("#stockSubCategory"),
  stockSkuOptions: document.querySelector("#stockSkuOptions"),
  stockSkuRestockHint: document.querySelector("#stockSkuRestockHint"),
  stockFlorist: document.querySelector("#stockFlorist"),
  stockMode: document.querySelector("#stockMode"),
  stockModeSwitch: document.querySelector("#stockModeSwitch"),
  stockDateLabel: document.querySelector("#stockDateLabel"),
  stockCashValueField: document.querySelector("#stockCashValueField"),
  stockCashFloatHint: document.querySelector("#stockCashFloatHint"),
  stockPhotoInput: document.querySelector("#stockPhotoInput"),
  stockPhotoPreview: document.querySelector("#stockPhotoPreview"),
  stockPhotoPickerLabel: document.querySelector("#stockPhotoPickerLabel"),
  salePerson: document.querySelector("#salePerson"),
  fulfillmentDate: document.querySelector("input[name=\"fulfillmentDate\"]"),
  fulfillmentMethod: document.querySelector("select[name=\"fulfillmentMethod\"]"),
  fulfillmentStatus: document.querySelector("select[name=\"fulfillmentStatus\"]"),
  salePaymentType: document.querySelector("select[name=\"paymentType\"]"),
  paymentDate: document.querySelector("input[name=\"paymentDate\"]"),
  receivedAmount: document.querySelector("input[name=\"receivedAmount\"]"),
  saleItemType: document.querySelector("#saleItemType"),
  saleProductCode: document.querySelector("#saleProductCode"),
  saleProductCodeOptions: document.querySelector("#saleProductCodeOptions"),
  stockLookupDetails: document.querySelector("#stockLookupDetails"),
  saleMovePendingToShopOption: document.querySelector("#saleMovePendingToShopOption"),
  saleMovePendingToShop: document.querySelector("#saleMovePendingToShop"),
  manualDescription: document.querySelector("#manualDescription"),
  saleItemQty: document.querySelector("#saleItemQty"),
  saleItemPrice: document.querySelector("#saleItemPrice"),
  saleItemCost: document.querySelector("#saleItemCost"),
  saleRequiresCode: document.querySelector("#saleRequiresCode"),
  addSaleItemButton: document.querySelector("#addSaleItemButton"),
  cancelSaleItemEditButton: document.querySelector("#cancelSaleItemEditButton"),
  openProductionOrderButton: document.querySelector("#openProductionOrderButton"),
  saleStepBackButton: document.querySelector("#saleStepBackButton"),
  saleStepNextButton: document.querySelector("#saleStepNextButton"),
  saveSaleButton: document.querySelector("#saveSaleButton"),
  productionOrderUrgency: document.querySelector("#productionOrderUrgency"),
  productionOrderVoucher: document.querySelector("#productionOrderVoucher"),
  productionOrderDate: document.querySelector("#productionOrderDate"),
  productionOrderPhotos: document.querySelector("#productionOrderPhotos"),
  saleProductionPhotos: document.querySelector("#saleProductionPhotos"),
  productionOrderRequirement: document.querySelector("#productionOrderRequirement"),
  productionOrderPhotoPreview: document.querySelector("#productionOrderPhotoPreview"),
  productionPhotoModal: document.querySelector("#productionPhotoModal"),
  productionPhotoModalImage: document.querySelector("#productionPhotoModalImage"),
  productionPhotoModalName: document.querySelector("#productionPhotoModalName"),
  stockPhotoModal: document.querySelector("#stockPhotoModal"),
  stockPhotoModalImage: document.querySelector("#stockPhotoModalImage"),
  stockPhotoModalName: document.querySelector("#stockPhotoModalName"),
  sendProductionOrderButton: document.querySelector("#sendProductionOrderButton"),
  cancelProductionEditButton: document.querySelector("#cancelProductionEditButton"),
  newVoucherButton: document.querySelector("#newVoucherButton"),
  holdVoucherButton: document.querySelector("#holdVoucherButton"),
  deleteDraftButton: document.querySelector("#deleteDraftButton"),
  draftList: document.querySelector("#draftList"),
  saleItemList: document.querySelector("#saleItemList"),
  saleTotalPreview: document.querySelector("#saleTotalPreview"),
  saleTableTotal: document.querySelector("#saleTableTotal"),
  saleCostTotal: document.querySelector("#saleCostTotal"),
  saleDiscountAmount: document.querySelector("#saleDiscountAmount"),
  saleDiscountDetails: document.querySelector("#saleDiscountDetails"),
  saleDiscountReason: document.querySelector("#saleDiscountReason"),
  cashierSubtotal: document.querySelector("#cashierSubtotal"),
  cashierDiscount: document.querySelector("#cashierDiscount"),
  cashierTotalDue: document.querySelector("#cashierTotalDue"),
  cashierAlreadyPaid: document.querySelector("#cashierAlreadyPaid"),
  cashierThisPayment: document.querySelector("#cashierThisPayment"),
  cashierBalanceAfter: document.querySelector("#cashierBalanceAfter"),
  salePaymentLineList: document.querySelector("#salePaymentLineList"),
  addSalePaymentLineButton: document.querySelector("#addSalePaymentLineButton"),
  saleItemModeSwitch: document.querySelector("#saleItemModeSwitch"),
  saleStepper: document.querySelector("#saleStepper"),
  voucherSearch: document.querySelector("#voucherSearch"),
  findVoucherButton: document.querySelector("#findVoucherButton"),
  loadVoucherButton: document.querySelector("#loadVoucherButton"),
  voucherPaymentDetails: document.querySelector("#voucherPaymentDetails"),
  extraPaymentDate: document.querySelector("#extraPaymentDate"),
  extraPaymentType: document.querySelector("#extraPaymentType"),
  extraPaymentAmount: document.querySelector("#extraPaymentAmount"),
  extraFulfillmentStatus: document.querySelector("#extraFulfillmentStatus"),
  addVoucherPaymentButton: document.querySelector("#addVoucherPaymentButton"),
  voucherHistorySearch: document.querySelector("#voucherHistorySearch"),
  voucherHistoryTitle: document.querySelector("#voucherHistoryTitle"),
  voucherHistoryWorkspace: document.querySelector("#voucherHistoryWorkspace"),
  personalVoucherList: document.querySelector("#personalVoucherList"),
  voucherHistoryDate: document.querySelector("#voucherHistoryDate"),
  voucherHistoryPaymentType: document.querySelector("#voucherHistoryPaymentType"),
  voucherHistorySort: document.querySelector("#voucherHistorySort"),
  voucherHistoryList: document.querySelector("#voucherHistoryList"),
  receivablesSearch: document.querySelector("#receivablesSearch"),
  receivablesDueDate: document.querySelector("#receivablesDueDate"),
  receivablesStatus: document.querySelector("#receivablesStatus"),
  receivablesSort: document.querySelector("#receivablesSort"),
  receivablesTotal: document.querySelector("#receivablesTotal"),
  receivablesCount: document.querySelector("#receivablesCount"),
  receivablesOverdueCount: document.querySelector("#receivablesOverdueCount"),
  receivablesTodayCount: document.querySelector("#receivablesTodayCount"),
  receivablesTable: document.querySelector("#receivablesTable"),
  receivablePaymentModal: document.querySelector("#receivablePaymentModal"),
  receivablePaymentTitle: document.querySelector("#receivablePaymentTitle"),
  receivablePaymentDetails: document.querySelector("#receivablePaymentDetails"),
  receivablePaymentForm: document.querySelector("#receivablePaymentForm"),
  receivablePaymentStatus: document.querySelector("#receivablePaymentStatus"),
  fulfillmentSearch: document.querySelector("#fulfillmentSearch"),
  fulfillmentFilterDate: document.querySelector("#fulfillmentFilterDate"),
  fulfillmentFilterStatus: document.querySelector("#fulfillmentFilterStatus"),
  fulfillmentFilterMethod: document.querySelector("#fulfillmentFilterMethod"),
  fulfillmentTable: document.querySelector("#fulfillmentTable"),
  thadingyutSearch: document.querySelector("#thadingyutSearch"),
  thadingyutTotalCount: document.querySelector("#thadingyutTotalCount"),
  thadingyutPendingCount: document.querySelector("#thadingyutPendingCount"),
  thadingyutCompletedCount: document.querySelector("#thadingyutCompletedCount"),
  thadingyutPendingPill: document.querySelector("#thadingyutPendingPill"),
  thadingyutCompletedPill: document.querySelector("#thadingyutCompletedPill"),
  thadingyutPendingTable: document.querySelector("#thadingyutPendingTable"),
  thadingyutCompletedTable: document.querySelector("#thadingyutCompletedTable"),
  codeCheckSearch: document.querySelector("#codeCheckSearch"),
  codeCheckTable: document.querySelector("#codeCheckTable"),
  productionOrderSearch: document.querySelector("#productionOrderSearch"),
  productionOrderDateFilter: document.querySelector("#productionOrderDateFilter"),
  productionDateOptions: document.querySelector("#productionDateOptions"),
  productionOrderList: document.querySelector("#productionOrderList"),
  productionOrderFilters: document.querySelector("#productionOrderFilters"),
  inventoryTable: document.querySelector("#inventoryTable"),
  inventorySearch: document.querySelector("#inventorySearch"),
  inventoryCategoryFilter: document.querySelector("#inventoryCategoryFilter"),
  inventorySubCategoryFilter: document.querySelector("#inventorySubCategoryFilter"),
  inventoryNoteCountFilter: document.querySelector("#inventoryNoteCountFilter"),
  inventoryTypeFilter: document.querySelector("#inventoryTypeFilter"),
  inventoryLocationFilter: document.querySelector("#inventoryLocationFilter"),
  inventoryFilter: document.querySelector("#inventoryFilter"),
  inventoryTitle: document.querySelector("#inventoryTitle"),
  printLatestButton: document.querySelector("#printLatestButton"),
  openStickerButton: document.querySelector("#openStickerButton"),
  printStickerButton: document.querySelector("#printStickerButton"),
  shareStickerButton: document.querySelector("#shareStickerButton"),
  stickerStockSelect: document.querySelector("#stickerStockSelect"),
  stickerCodeInput: document.querySelector("#stickerCodeInput"),
  stickerCopies: document.querySelector("#stickerCopies"),
  stickerCodeOptions: document.querySelector("#stickerCodeOptions"),
  addStickerCodeButton: document.querySelector("#addStickerCodeButton"),
  addOldDesignAvailableStickersButton: document.querySelector("#addOldDesignAvailableStickersButton"),
  clearStickerQueueButton: document.querySelector("#clearStickerQueueButton"),
  stickerQueue: document.querySelector("#stickerQueue"),
  stickerWidth: document.querySelector("#stickerWidth"),
  stickerHeight: document.querySelector("#stickerHeight"),
  stickerOrientation: document.querySelector("#stickerOrientation"),
  stickerCodeSize: document.querySelector("#stickerCodeSize"),
  stickerPriceSize: document.querySelector("#stickerPriceSize"),
  stickerShowPrice: document.querySelector("#stickerShowPrice"),
  stickerBorder: document.querySelector("#stickerBorder"),
  stickerDpi: document.querySelector("#stickerDpi"),
  settingStickerWidth: document.querySelector("#settingStickerWidth"),
  settingStickerHeight: document.querySelector("#settingStickerHeight"),
  settingStickerOrientation: document.querySelector("#settingStickerOrientation"),
  settingStickerCodeSize: document.querySelector("#settingStickerCodeSize"),
  settingStickerPriceSize: document.querySelector("#settingStickerPriceSize"),
  settingStickerBorder: document.querySelector("#settingStickerBorder"),
  settingStickerDpi: document.querySelector("#settingStickerDpi"),
  exportButton: document.querySelector("#exportButton"),
  reportExportButton: document.querySelector("#reportExportButton"),
  exportModal: document.querySelector("#exportModal"),
  exportForm: document.querySelector("#exportForm"),
  exportType: document.querySelector("#exportType"),
  exportSalePersonWrap: document.querySelector("#exportSalePersonWrap"),
  exportSalePerson: document.querySelector("#exportSalePerson"),
  stockExportStatusWrap: document.querySelector("#stockExportStatusWrap"),
  importButton: document.querySelector("#importButton"),
  importModal: document.querySelector("#importModal"),
  importInput: document.querySelector("#importInput"),
  importType: document.querySelector("#importType"),
  importPaste: document.querySelector("#importPaste"),
  parseImportButton: document.querySelector("#parseImportButton"),
  applyImportButton: document.querySelector("#applyImportButton"),
  importStatus: document.querySelector("#importStatus"),
  importMapping: document.querySelector("#importMapping"),
  importPreviewHead: document.querySelector("#importPreviewHead"),
  importPreviewBody: document.querySelector("#importPreviewBody"),
  resetButton: document.querySelector("#resetButton"),
  summaryDate: document.querySelector("#summaryDate"),
  summaryDateNav: document.querySelector("#summaryDateNav"),
  summaryPrevDate: document.querySelector("#summaryPrevDate"),
  summaryNextDate: document.querySelector("#summaryNextDate"),
  summaryMonth: document.querySelector("#summaryMonth"),
  summarySale: document.querySelector("#summarySale"),
  summaryCost: document.querySelector("#summaryCost"),
  summaryCostCard: document.querySelector("#summaryCostCard"),
  summaryExpense: document.querySelector("#summaryExpense"),
  summaryProfit: document.querySelector("#summaryProfit"),
  summaryChocolateSales: document.querySelector("#summaryChocolateSales"),
  summaryChocolateCost: document.querySelector("#summaryChocolateCost"),
  summaryChocolateProfit: document.querySelector("#summaryChocolateProfit"),
  dailyTransferPanel: document.querySelector("#dailyTransferPanel"),
  dailyTransferStatus: document.querySelector("#dailyTransferStatus"),
  dailyTransferPreview: document.querySelector("#dailyTransferPreview"),
  dailyTransferButton: document.querySelector("#dailyTransferButton"),
  reportInsightGrid: document.querySelector("#reportInsightGrid"),
  paymentSummary: document.querySelector("#paymentSummary"),
  paymentDetailList: document.querySelector("#paymentDetailList"),
  paymentHistoryModal: document.querySelector("#paymentHistoryModal"),
  paymentHistoryTitle: document.querySelector("#paymentHistoryTitle"),
  paymentHistoryBody: document.querySelector("#paymentHistoryBody"),
  inventorySkuSalesModal: document.querySelector("#inventorySkuSalesModal"),
  inventorySkuSalesTitle: document.querySelector("#inventorySkuSalesTitle"),
  inventorySkuSalesBody: document.querySelector("#inventorySkuSalesBody"),
  soldCostModal: document.querySelector("#soldCostModal"),
  soldCostBody: document.querySelector("#soldCostBody"),
  actionNoticeModal: document.querySelector("#actionNoticeModal"),
  actionNoticeIcon: document.querySelector("#actionNoticeIcon"),
  actionNoticeEyebrow: document.querySelector("#actionNoticeEyebrow"),
  actionNoticeTitle: document.querySelector("#actionNoticeTitle"),
  actionNoticeMessage: document.querySelector("#actionNoticeMessage"),
  actionNoticeDetails: document.querySelector("#actionNoticeDetails"),
  actionNoticeStickerButton: document.querySelector("#actionNoticeStickerButton"),
  actionNoticeStickerStatus: document.querySelector("#actionNoticeStickerStatus"),
  performanceSummary: document.querySelector("#performanceSummary"),
  staffForm: document.querySelector("#staffForm"),
  staffList: document.querySelector("#staffList"),
  salePersonForm: document.querySelector("#salePersonForm"),
  salePersonList: document.querySelector("#salePersonList"),
  categoryForm: document.querySelector("#categoryForm"),
  categoryList: document.querySelector("#categoryList"),
  expenseCategoryForm: document.querySelector("#expenseCategoryForm"),
  expenseCategoryList: document.querySelector("#expenseCategoryList"),
  salesHistory: document.querySelector("#salesHistory"),
  expenseHistory: document.querySelector("#expenseHistory"),
  expenseTable: document.querySelector("#expenseTable"),
  expenseTableTotal: document.querySelector("#expenseTableTotal"),
  expenseTableTotalLabel: document.querySelector("#expenseTableTotalLabel"),
  expensePaymentSummary: document.querySelector("#expensePaymentSummary"),
  reportExpensePaymentSummary: document.querySelector("#reportExpensePaymentSummary"),
  reportExpenseCategorySummary: document.querySelector("#reportExpenseCategorySummary"),
  financeMonth: document.querySelector("#financeMonth"),
  financeAccountsTotal: document.querySelector("#financeAccountsTotal"),
  financeRevenue: document.querySelector("#financeRevenue"),
  financeGrossProfit: document.querySelector("#financeGrossProfit"),
  financeNetProfit: document.querySelector("#financeNetProfit"),
  financeReceivable: document.querySelector("#financeReceivable"),
  financePayable: document.querySelector("#financePayable"),
  financeNetPosition: document.querySelector("#financeNetPosition"),
  financeInventoryValue: document.querySelector("#financeInventoryValue"),
  financeInventoryBouquetCash: document.querySelector("#financeInventoryBouquetCash"),
  financeInventorySkuCost: document.querySelector("#financeInventorySkuCost"),
  financePayableStatus: document.querySelector("#financePayableStatus"),
  financePayableForm: document.querySelector("#financePayableForm"),
  financePayablePaymentForm: document.querySelector("#financePayablePaymentForm"),
  financePayableSelect: document.querySelector("#financePayableSelect"),
  financePayableAccount: document.querySelector("#financePayableAccount"),
  financePayableRows: document.querySelector("#financePayableRows"),
  financeAccountantReceivableRows: document.querySelector("#financeAccountantReceivableRows"),
  financeAccountantPayableRows: document.querySelector("#financeAccountantPayableRows"),
  financeAccountRows: document.querySelector("#financeAccountRows"),
  financeOpeningForm: document.querySelector("#financeOpeningForm"),
  financeOpeningAccount: document.querySelector("#financeOpeningAccount"),
  financePnlPeriod: document.querySelector("#financePnlPeriod"),
  pnlRevenue: document.querySelector("#pnlRevenue"),
  pnlCogs: document.querySelector("#pnlCogs"),
  pnlGrossProfit: document.querySelector("#pnlGrossProfit"),
  pnlExpense: document.querySelector("#pnlExpense"),
  pnlNetProfit: document.querySelector("#pnlNetProfit"),
  financeExpenseBreakdown: document.querySelector("#financeExpenseBreakdown"),
  stockEditModal: document.querySelector("#stockEditModal"),
  stockEditForm: document.querySelector("#stockEditForm"),
  editStockPhotoField: document.querySelector("#editStockPhotoField"),
  editStockPhotoInput: document.querySelector("#editStockPhotoInput"),
  editStockPhotoPreview: document.querySelector("#editStockPhotoPreview"),
  editStockCategory: document.querySelector("#editStockCategory"),
  editStockSubCategory: document.querySelector("#editStockSubCategory"),
  editStockCashValueField: document.querySelector("#editStockCashValueField"),
  editStockCashFloatHint: document.querySelector("#editStockCashFloatHint"),
  editStockUnitCostField: document.querySelector("#editStockUnitCostField"),
  editStockQuantityField: document.querySelector("#editStockQuantityField"),
  editStockQuantityHint: document.querySelector("#editStockQuantityHint"),
  cashFloatForm: document.querySelector("#cashFloatForm"),
  cashFloatOpeningForm: document.querySelector("#cashFloatOpeningForm"),
  cashFloatAdminPanel: document.querySelector("#cashFloatAdminPanel"),
  cashFloatStatus: document.querySelector("#cashFloatStatus"),
  cashFloatAllocated: document.querySelector("#cashFloatAllocated"),
  cashFloatAvailable: document.querySelector("#cashFloatAvailable"),
  cashFloatUsed: document.querySelector("#cashFloatUsed"),
  cashFloatOpeningUnsold: document.querySelector("#cashFloatOpeningUnsold"),
  cashFloatUnsold: document.querySelector("#cashFloatUnsold"),
  cashFloatSold: document.querySelector("#cashFloatSold"),
  cashFloatEquation: document.querySelector("#cashFloatEquation"),
  cashFloatLedger: document.querySelector("#cashFloatLedger"),
  adminCashManager: document.querySelector("#adminCashManager"),
  adminCashSection: document.querySelector("#adminCashSection"),
  adminCashMonth: document.querySelector("#adminCashMonth"),
  adminCashPreviousMonth: document.querySelector("#adminCashPreviousMonth"),
  adminCashNextMonth: document.querySelector("#adminCashNextMonth"),
  adminCashAccountsSection: document.querySelector("#adminCashAccountsSection"),
  adminCashAccountsForm: document.querySelector("#adminCashAccountsForm"),
  adminCashTransferForm: document.querySelector("#adminCashTransferForm"),
  adminCashEntryType: document.querySelector("#adminCashEntryType"),
  adminCashTransferDateLabel: document.querySelector("#adminCashTransferDateLabel"),
  adminCashNewNotesHint: document.querySelector("#adminCashNewNotesHint"),
  adminDailyCashSaleForm: document.querySelector("#adminDailyCashSaleForm"),
  adminBusinessCash: document.querySelector("#adminBusinessCash"),
  adminBusinessCashBreakdown: document.querySelector("#adminBusinessCashBreakdown"),
  adminPersonalCash: document.querySelector("#adminPersonalCash"),
  adminProductionCash: document.querySelector("#adminProductionCash"),
  adminProductionOpeningLabel: document.querySelector("#adminProductionOpeningLabel"),
  adminProductionOpeningHint: document.querySelector("#adminProductionOpeningHint"),
  adminCashUsed: document.querySelector("#adminCashUsed"),
  adminExpenseShortfall: document.querySelector("#adminExpenseShortfall"),
  adminCashStatus: document.querySelector("#adminCashStatus"),
  adminBusinessTransferLedger: document.querySelector("#adminBusinessTransferLedger"),
  adminCashSummaryImports: document.querySelector("#adminCashSummaryImports"),
  adminCashBusinessAdded: document.querySelector("#adminCashBusinessAdded"),
  adminCashShortfall: document.querySelector("#adminCashShortfall"),
  adminCashLedger: document.querySelector("#adminCashLedger"),
  adminNewNotesLedger: document.querySelector("#adminNewNotesLedger"),
  adminPurchasePaymentsLedger: document.querySelector("#adminPurchasePaymentsLedger"),
  adminProductionCashUsage: document.querySelector("#adminProductionCashUsage"),
  adminProductionDailyTotals: document.querySelector("#adminProductionDailyTotals"),
  productionCashDailyModal: document.querySelector("#productionCashDailyModal"),
  productionCashDailyModalTitle: document.querySelector("#productionCashDailyModalTitle"),
  productionCashDailyModalBody: document.querySelector("#productionCashDailyModalBody"),
  dashboardLegacyHeader: document.querySelector("#dashboardLegacyHeader"),
  dashboardMetricGrid: document.querySelector("#dashboardMetricGrid"),
  dashboardHistoryPanel: document.querySelector("#dashboardHistoryPanel"),
  editStockFlorist: document.querySelector("#editStockFlorist"),
};

els.stockForm.productionDate.value = today;
els.saleForm.saleDate.value = today;
els.fulfillmentDate.value = today;
els.fulfillmentMethod.value = defaultFulfillmentMethod;
els.fulfillmentStatus.value = defaultFulfillmentStatus;
els.paymentDate.value = today;
els.extraPaymentDate.value = today;
els.productionOrderDate.value = today;
els.expenseDate.value = today;
els.voucherHistoryDate.value = yangonCalendarDate();
els.fulfillmentFilterDate.value = today;
els.summaryDate.value = today;
els.summaryMonth.value = currentMonth;
els.financeMonth.value = currentMonth;
if (els.adminCashMonth) els.adminCashMonth.value = currentMonth < ADMIN_CASH_FIRST_MONTH ? ADMIN_CASH_FIRST_MONTH : currentMonth;
els.cashFloatForm.allocationDate.value = defaultCashFloatDate;
if (els.adminCashTransferForm) els.adminCashTransferForm.transferDate.value = defaultAdminCashDate;
if (els.adminDailyCashSaleForm) els.adminDailyCashSaleForm.saleDate.value = defaultAdminCashDate;

function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    localStorage.removeItem(LEGACY_STORAGE_KEY);
    return normalizeState(JSON.parse(stored));
  }

  const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
  if (legacy) return normalizeState(JSON.parse(legacy));

  return normalizeState({});
}

function loadDeviceSession() {
  try {
    const stored = localStorage.getItem(AUTH_SESSION_KEY)
      || sessionStorage.getItem(LEGACY_AUTH_SESSION_KEY);
    if (!stored) return { staffId: "", staffName: "" };
    const parsed = JSON.parse(stored);
    const session = {
      staffId: String(parsed.staffId || ""),
      staffName: String(parsed.staffName || ""),
    };
    if (session.staffId) localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
    sessionStorage.removeItem(LEGACY_AUTH_SESSION_KEY);
    return session;
  } catch {
    try { localStorage.removeItem(AUTH_SESSION_KEY); } catch {}
    try { sessionStorage.removeItem(LEGACY_AUTH_SESSION_KEY); } catch {}
    return { staffId: "", staffName: "" };
  }
}

function saveDeviceSession(staff) {
  try {
    if (staff?.id) {
      localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ staffId: staff.id, staffName: staff.name || "" }));
    }
    else localStorage.removeItem(AUTH_SESSION_KEY);
    sessionStorage.removeItem(LEGACY_AUTH_SESSION_KEY);
  } catch {
    // The active in-memory session still works if browser storage is unavailable.
  }
}

function loadStickerSettings() {
  const defaults = {
    width: 60,
    height: 38,
    orientation: "normal",
    codeSize: 30,
    priceSize: 17,
    showPrice: "yes",
    border: "none",
    dpi: 203,
  };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(STICKER_SETTINGS_KEY) || "{}") };
  } catch {
    return defaults;
  }
}

function saveStickerSettings() {
  localStorage.setItem(STICKER_SETTINGS_KEY, JSON.stringify(stickerSettings));
}

function normalizeDateValue(value, fallback = today) {
  const text = String(value ?? "").trim();
  const fallbackDate = String(fallback || today).slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  if (/^\d{4}-\d{2}-\d{2}T/.test(text)) return text.slice(0, 10);

  const slashDate = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  const missingSlashDate = text.match(/^(\d{1,2})\/(\d{2})(\d{4})$/);
  const match = slashDate || missingSlashDate;
  if (match) {
    const [, dayText, monthText, yearText] = match;
    const day = Number(dayText);
    const month = Number(monthText);
    const year = Number(yearText);
    if (year >= 2000 && month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return `${yearText}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    }
  }

  return fallbackDate;
}

function descriptionIncludesAny(description, keywords) {
  const text = String(description || "").toLowerCase();
  return keywords.some((keyword) => text.includes(keyword.toLowerCase()));
}

function inferSaleItemRequiresCode(item) {
  if (item.requiresCode !== undefined) return Boolean(item.requiresCode);
  if (item.stockId || item.type === "stock" || item.type === "sku_stock") return true;
  if (item.productCode) return true;
  const description = item.description || "";
  if (descriptionIncludesAny(description, codeFreeDescriptionKeywords)) return false;
  return descriptionIncludesAny(description, codeRequiredDescriptionKeywords);
}

function saleItemRequiresCode(item) {
  return inferSaleItemRequiresCode(item);
}

function saleItemCodeText(item) {
  if (item.productCode) return item.productCode;
  if (item.batchCodeCount) return `Code ${item.batchCodeCount} မျိုး`;
  return saleItemRequiresCode(item) ? "Code Pending" : "Code မလို";
}

function voucherItemGroups(items, orders = [], saleId = "") {
  const batchByItem = new Map(orders
    .filter((order) => saleId && order.sourceSaleId === saleId && order.productionBatchId)
    .map((order) => [order.sourceSaleItemId, order.productionBatchId]));
  const groups = new Map();
  for (const item of items || []) {
    const key = item.productionBatchId || batchByItem.get(item.id) || item.id;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  return [...groups.values()].map((members) => {
    const first = members[0];
    if (members.length === 1) return { item: first, members };
    const codes = new Set(members.map((item) => item.productCode).filter(Boolean));
    const quantity = members.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
    const price = members.reduce((sum, item) => sum + Number(item.price || 0), 0);
    const cost = members.reduce((sum, item) => sum + Number(item.cost || 0), 0);
    const hasPending = members.some((item) => !item.productCode && saleItemRequiresCode(item));
    return { members, item: { ...first, quantity, price, unitPrice: price / quantity, cost,
      productCode: !hasPending && codes.size === 1 ? [...codes][0] : "",
      batchCodeCount: hasPending ? 0 : codes.size, requiresCode: hasPending } };
  });
}

function renderVoucherItemSummary(items) {
  if (!items?.length) return `<span class="voucher-items-empty">Item မရှိပါ</span>`;

  const rows = items
    .map((item) => {
      const quantity = Math.max(1, Number(item.quantity || 1));
      const unitPrice = Number(item.unitPrice ?? (Number(item.price || 0) / quantity));
      const linePrice = Number(item.price ?? (unitPrice * quantity));
      return `
        <li class="voucher-history-item">
          <div>
            <strong>${escapeHtml(item.description || "အမည်မရှိ")}</strong>
            <small>${escapeHtml(saleItemCodeText(item))}${quantity > 1 ? ` · ${money(unitPrice)} × ${quantity}` : ""}</small>
          </div>
          <strong class="voucher-history-item-price">${money(linePrice)}</strong>
        </li>`;
    })
    .join("");

  return `<ul class="voucher-history-items" aria-label="Voucher items">${rows}</ul>`;
}

function suggestedCodeFromDescription(description) {
  const match = String(description || "").match(/\b[A-Z]{1,3}\d{3,5}\b/i);
  return match ? normalizeCode(match[0]) : "";
}

function normalizeStaffList(rawStaff) {
  const source = Array.isArray(rawStaff) && rawStaff.length ? rawStaff : defaultStaff;
  const staff = source
    .filter((item) => !retiredStaffIds.has(item.id) &&
      (!retiredStaffNames.has(item.name) || ["login", "choose"].includes(item.salePersonMode)))
    .map((item) => ({
      ...item,
      role:
        item.name === "Sale Team"
          ? "cashier_expense"
          : String(item.name || "").trim().toLowerCase() === "accountant"
            ? "accountant"
            : item.role,
      password: item.password || "",
      passwordHash: item.passwordHash || "",
      passwordSalt: item.passwordSalt || "",
      passwordIterations: Number(item.passwordIterations || 0),
    }));

  if (!staff.some((item) => item.name === "Sale Team")) {
    staff.push({ id: "staff-sale-team", name: "Sale Team", role: "cashier_expense", password: "" });
  }

  return staff;
}

function bytesToBase64(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function base64ToBytes(value) {
  const binary = atob(value);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function deriveStaffPassword(password, salt, iterations = STAFF_PASSWORD_ITERATIONS) {
  const passwordBytes = new TextEncoder().encode(password);
  if (!globalThis.crypto?.subtle) {
    // Local HTTP on a LAN address does not expose SubtleCrypto.
    const { derivePasswordBytes } = await import("./assets/vendor/noble-pbkdf2.mjs?v=2.5.0");
    return bytesToBase64(await derivePasswordBytes(passwordBytes, salt, iterations));
  }
  const key = await crypto.subtle.importKey("raw", passwordBytes, "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations },
    key,
    256
  );
  return bytesToBase64(new Uint8Array(bits));
}

async function setStaffPassword(staff, password) {
  if (!password) {
    delete staff.password;
    delete staff.passwordHash;
    delete staff.passwordSalt;
    delete staff.passwordIterations;
    return;
  }
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const passwordHash = await deriveStaffPassword(password, salt, STAFF_PASSWORD_ITERATIONS);
  delete staff.password;
  staff.passwordSalt = bytesToBase64(salt);
  staff.passwordIterations = STAFF_PASSWORD_ITERATIONS;
  staff.passwordHash = passwordHash;
}

async function verifyStaffPassword(staff, password) {
  if (!staff || staff.removed) return false;
  if (!staff.passwordHash) return !staff.password || staff.password === password;
  const actual = await deriveStaffPassword(
    password,
    base64ToBytes(staff.passwordSalt),
    Number(staff.passwordIterations || STAFF_PASSWORD_ITERATIONS)
  );
  if (actual.length !== staff.passwordHash.length) return false;
  let difference = 0;
  for (let index = 0; index < actual.length; index += 1) {
    difference |= actual.charCodeAt(index) ^ staff.passwordHash.charCodeAt(index);
  }
  return difference === 0;
}

function normalizeFinancePayable(payable) {
  return {
    ...payable,
    id: payable.id || uid("payable"),
    orderDate: normalizeDateValue(payable.orderDate || payable.createdAt, today),
    dueDate: payable.dueDate ? normalizeDateValue(payable.dueDate, payable.orderDate || today) : "",
    supplier: payable.supplier || "",
    description: payable.description || "",
    totalAmount: Number(payable.totalAmount || 0),
    payments: Array.isArray(payable.payments)
      ? payable.payments.map((payment) => ({
          ...payment,
          id: payment.id || uid("payable-payment"),
          paymentDate: normalizeDateValue(payment.paymentDate, payable.orderDate || today),
          account: payment.account || "Cash",
          amount: Number(payment.amount || 0),
        }))
      : [],
  };
}

function reconcileSaleLinkedStock(data) {
  const stockById = new Map((data.stock || []).map((item) => [item.id, item]));
  const stockByCode = new Map(
    (data.stock || [])
      .filter((item) => item.itemType !== "sku" && normalizeCode(item.productCode))
      .map((item) => [normalizeCode(item.productCode), item])
  );
  let repaired = 0;
  const linkedStockIds = new Set();

  (data.sales || []).forEach((sale) => {
    (sale.items || []).forEach((saleItem) => {
      let stockItem = saleItem.stockId ? stockById.get(saleItem.stockId) : null;
      if (!stockItem && ["manual", "stock"].includes(saleItem.type) && saleItem.requiresCode) {
        const codeMatchedStock = stockByCode.get(normalizeCode(saleItem.productCode));
        const soldToAnotherVoucher = codeMatchedStock?.saleId && codeMatchedStock.saleId !== sale.id;
        if (codeMatchedStock && !soldToAnotherVoucher) {
          stockItem = codeMatchedStock;
          saleItem.type = "stock";
          saleItem.stockId = stockItem.id;
          saleItem.productCode = stockItem.productCode;
          repaired += 1;
        }
      }
      if (!stockItem || stockItem.itemType === "sku") return;
      linkedStockIds.add(stockItem.id);

      const saleDate = sale.saleDate || stockItem.soldAt || today;
      if (
        stockItem.status !== "sold" ||
        Number(stockItem.quantityAvailable || 0) !== 0 ||
        stockItem.saleId !== sale.id ||
        stockItem.soldAt !== saleDate
      ) {
        stockItem.status = "sold";
        stockItem.quantityAvailable = 0;
        stockItem.saleId = sale.id;
        stockItem.soldAt = saleDate;
        repaired += 1;
      }
    });
  });

  // A non-SKU item must never remain sold when its voucher no longer exists.
  // This can happen when an offline voucher deletion is merged after a reload:
  // the sale tombstone is timestamped, while older clients did not timestamp
  // the accompanying stock release. Keeping the orphan sold makes the code
  // impossible to sell again and leaves Voucher / Sold By blank in Inventory.
  (data.stock || []).forEach((stockItem) => {
    if (stockItem.itemType === "sku" || stockItem.status !== "sold" || linkedStockIds.has(stockItem.id)) return;
    stockItem.status = "available";
    stockItem.quantityAvailable = 1;
    delete stockItem.saleId;
    delete stockItem.soldAt;
    repaired += 1;
  });

  return repaired;
}

function normalizeStockCategories(savedCategories) {
  const categories = (Array.isArray(savedCategories) && savedCategories.length ? savedCategories : defaultCategories).map((category) => ({
    ...category,
    prefix: String(category.prefix || category.name?.[0] || "X").toUpperCase(),
    subcategories: Array.isArray(category.subcategories) ? category.subcategories : [],
  }));
  const giftSet = categories.find((category) => category.name === GIFT_SET_CATEGORY);
  if (giftSet) return categories;
  const usedPrefixes = new Set(categories.map((category) => category.prefix));
  let prefix = "GS";
  while (usedPrefixes.has(prefix)) prefix += "S";
  categories.push({ id: "cat-gift-set", name: GIFT_SET_CATEGORY, prefix, subcategories: [...GIFT_SET_TYPES] });
  return categories;
}

function normalizeState(raw) {
  const stock = Array.isArray(raw.stock) ? raw.stock : [];
  const sales = Array.isArray(raw.sales) ? raw.sales : [];
  const expenses = Array.isArray(raw.expenses) ? raw.expenses : [];
  const productionOrders = Array.isArray(raw.productionOrders) ? raw.productionOrders : [];
  const staff = normalizeStaffList(raw.staff);
  const salePersonNames = Array.isArray(raw.salePersons) && raw.salePersons.length
    ? raw.salePersons.map((person) => (typeof person === "string" ? person : person.name)).filter(Boolean)
    : [
        ...defaultSalePersons,
        ...staff.filter((item) => ["admin", "cashier", "cashier_expense"].includes(item.role)).map((item) => item.name),
        ...sales.map((sale) => sale.salePerson).filter(Boolean),
      ];
  const salePersons = [...new Set(salePersonNames.map((name) => name.trim()).filter(Boolean))].map((name, index) => {
    const existing = Array.isArray(raw.salePersons) ? raw.salePersons.find((person) => (typeof person === "string" ? person : person.name) === name) : null;
    return typeof existing === "object" && existing
      ? { ...existing, id: existing.id || `sale-person-${index}`, name }
      : { id: `sale-person-${index}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "name"}`, name };
  });

  const normalized = {
    purchases: Array.isArray(raw.purchases) ? raw.purchases : [],
    stockAudits: Array.isArray(raw.stockAudits) ? raw.stockAudits : [],
    stockAuditScans: Array.isArray(raw.stockAuditScans) ? raw.stockAuditScans : [],
    customBouquetShapes: Array.isArray(raw.customBouquetShapes) ? raw.customBouquetShapes : [],
    stock: stock.map((item) => ({
      ...item,
      itemType: item.itemType || "floral",
      productionDate: normalizeDateValue(item.productionDate, item.createdAt || today),
      productionStartedAt: item.productionStartedAt || "",
      florist: item.florist || item.producer || "",
      subCategory: item.subCategory || "",
      inventoryLocation: item.inventoryLocation === "pending" ? "pending" : "shop",
      productionCost: Number(item.productionCost || 0),
      cashValue: Number(item.cashValue || 0),
      salePrice: Number(item.salePrice || 0),
      unitCost: Number(item.unitCost ?? item.productionCost ?? 0),
      quantityTotal: item.itemType === "sku" ? Number(item.quantityTotal || item.quantity || item.quantityAvailable || 0) : 1,
      quantityAvailable:
        item.itemType === "sku"
          ? Number(item.quantityAvailable ?? item.quantityTotal ?? item.quantity ?? 0)
          : item.status === "sold"
            ? 0
            : 1,
      status:
        item.itemType === "sku"
          ? Number(item.quantityAvailable ?? item.quantityTotal ?? item.quantity ?? 0) > 0
            ? "available"
            : "sold"
          : item.status || "available",
      reservedAt: item.reservedAt || "",
      reservedBy: item.reservedBy || "",
      photo: item.photo && typeof item.photo === "object" && item.photo.key
        ? {
            key: String(item.photo.key),
            contentType: String(item.photo.contentType || "image/jpeg"),
            width: Number(item.photo.width || 0),
            height: Number(item.photo.height || 0),
            size: Number(item.photo.size || 0),
            uploadedAt: item.photo.uploadedAt || "",
          }
        : null,
    })),
    sales: sales.map(normalizeSale),
    archivedSales: Array.isArray(raw.archivedSales) ? raw.archivedSales.map(normalizeSale) : [],
    expenses: expenses.map((expense) => ({
      ...expense,
      category: expense.category || "Uncategorized",
      description: expense.description || expense.expenseCategory || expense.note || "",
      amount: Number(expense.amount || 0),
      paidBy: expense.paidBy || expense.paymentType || "Cash",
    })),
    expenseCategories: configuredExpenseCategories(raw.expenseCategories),
    productionOrders: productionOrders.map((order) => ({
      ...order,
      jobNumber: productionJobNumber(order),
      status: order.status || "new",
      urgency: order.urgency || "",
      photos: Array.isArray(order.photos) ? order.photos : [],
      items: Array.isArray(order.items) ? order.items : [],
      requirement: order.requirement || "",
      createdAt: order.createdAt || new Date().toISOString(),
      updatedAt: order.updatedAt || order.createdAt || new Date().toISOString(),
    })),
    staff,
    salePersons,
    saleDrafts: Array.isArray(raw.saleDrafts)
      ? raw.saleDrafts.map((draft) => ({
          ...draft,
          items: Array.isArray(draft.items)
            ? draft.items.map((item) => ({ ...item, requiresCode: inferSaleItemRequiresCode(item) }))
            : [],
          paymentLines: Array.isArray(draft.paymentLines)
            ? draft.paymentLines.map((payment) => ({ ...payment, amount: Number(payment.amount || 0) }))
            : [],
          receivedAmount: draft.receivedAmount || "",
          discountAmount: Math.max(0, Number(draft.discountAmount || 0)),
          discountReason: draft.discountReason || "",
          customerName: draft.customerName || "",
          customerPhone: draft.customerPhone || "",
          customerAddress: draft.customerAddress || "",
          fulfillmentDate: draft.fulfillmentDate || draft.saleDate || today,
          fulfillmentMethod: draft.fulfillmentMethod || defaultFulfillmentMethod,
          fulfillmentStatus: draft.fulfillmentStatus || defaultFulfillmentStatus,
          editingSaleId: draft.editingSaleId || "",
          updatedAt: draft.updatedAt || draft.createdAt || new Date().toISOString(),
        }))
      : [],
    categories: normalizeStockCategories(raw.categories),
    financeAccounts: defaultFinanceAccounts.map((defaultAccount) => {
      const saved = Array.isArray(raw.financeAccounts)
        ? raw.financeAccounts.find((account) => account.name === defaultAccount.name)
        : null;
      return {
        name: defaultAccount.name,
        openingDate: saved?.openingDate || "",
        openingBalance: Number(saved?.openingBalance || 0),
      };
    }),
    financePayables: Array.isArray(raw.financePayables) ? raw.financePayables.map(normalizeFinancePayable) : [],
    cashFloatAllocations: Array.isArray(raw.cashFloatAllocations)
      ? raw.cashFloatAllocations.map((allocation) => ({
          ...allocation,
          id: allocation.id || uid("cash-float"),
          allocationDate: normalizeDateValue(allocation.allocationDate || allocation.createdAt, today),
          source: allocation.source === "personal" ? "personal" : "business",
          florist: allocation.florist || "",
          amount: Number(allocation.amount || 0),
          note: allocation.note || "",
        })).filter((allocation) => allocation.allocationDate >= CASH_FLOAT_START_DATE)
      : [],
    wholesaleCashPurchases: Array.isArray(raw.wholesaleCashPurchases) ? raw.wholesaleCashPurchases : [],
    cashFloatOpeningUnsold: {
      effectiveDate: CASH_FLOAT_START_DATE,
      amount: raw.cashFloatOpeningUnsold?.effectiveDate === CASH_FLOAT_START_DATE
        ? Number(raw.cashFloatOpeningUnsold?.amount || 0)
        : 0,
      note: raw.cashFloatOpeningUnsold?.effectiveDate === CASH_FLOAT_START_DATE
        ? raw.cashFloatOpeningUnsold?.note || ""
        : "",
      updatedAt: raw.cashFloatOpeningUnsold?.effectiveDate === CASH_FLOAT_START_DATE
        ? raw.cashFloatOpeningUnsold?.updatedAt || ""
        : "",
      updatedBy: raw.cashFloatOpeningUnsold?.effectiveDate === CASH_FLOAT_START_DATE
        ? raw.cashFloatOpeningUnsold?.updatedBy || ""
        : "",
    },
    adminCashAccounts: {
      effectiveDate: ADMIN_CASH_START_DATE,
      businessOpening: raw.adminCashAccounts?.effectiveDate === ADMIN_CASH_START_DATE
        ? businessCashBalancesTotal(normalizeBusinessCashBalances(
            raw.adminCashAccounts?.businessOpeningByChannel,
            raw.adminCashAccounts?.businessOpening
          ))
        : 0,
      businessOpeningByChannel: raw.adminCashAccounts?.effectiveDate === ADMIN_CASH_START_DATE
        ? normalizeBusinessCashBalances(
            raw.adminCashAccounts?.businessOpeningByChannel,
            raw.adminCashAccounts?.businessOpening
          )
        : normalizeBusinessCashBalances(),
      personalOpening: raw.adminCashAccounts?.effectiveDate === ADMIN_CASH_START_DATE
        ? Number(raw.adminCashAccounts?.personalOpening || 0)
        : 0,
      productionEffectiveDate: CASH_FLOAT_START_DATE,
      productionOpening: (
        raw.adminCashAccounts?.productionEffectiveDate === CASH_FLOAT_START_DATE ||
        raw.adminCashAccounts?.effectiveDate === CASH_FLOAT_START_DATE
      )
        ? Number(raw.adminCashAccounts?.productionOpening || 0)
        : 0,
      note: raw.adminCashAccounts?.effectiveDate === ADMIN_CASH_START_DATE
        ? raw.adminCashAccounts?.note || ""
        : "",
      updatedAt: raw.adminCashAccounts?.effectiveDate === ADMIN_CASH_START_DATE
        ? raw.adminCashAccounts?.updatedAt || ""
        : "",
      updatedBy: raw.adminCashAccounts?.effectiveDate === ADMIN_CASH_START_DATE
        ? raw.adminCashAccounts?.updatedBy || ""
        : "",
      productionNote: (
        raw.adminCashAccounts?.productionEffectiveDate === CASH_FLOAT_START_DATE ||
        raw.adminCashAccounts?.effectiveDate === CASH_FLOAT_START_DATE
      ) ? raw.adminCashAccounts?.productionNote || raw.adminCashAccounts?.note || "" : "",
      productionUpdatedAt: (
        raw.adminCashAccounts?.productionEffectiveDate === CASH_FLOAT_START_DATE ||
        raw.adminCashAccounts?.effectiveDate === CASH_FLOAT_START_DATE
      ) ? raw.adminCashAccounts?.productionUpdatedAt || raw.adminCashAccounts?.updatedAt || "" : "",
      productionUpdatedBy: (
        raw.adminCashAccounts?.productionEffectiveDate === CASH_FLOAT_START_DATE ||
        raw.adminCashAccounts?.effectiveDate === CASH_FLOAT_START_DATE
      ) ? raw.adminCashAccounts?.productionUpdatedBy || raw.adminCashAccounts?.updatedBy || "" : "",
    },
    adminCashPeriods: normalizeAdminCashPeriods(raw.adminCashPeriods, raw.adminCashAccounts),
    adminCashTransfers: Array.isArray(raw.adminCashTransfers)
      ? raw.adminCashTransfers.map((transfer) => ({
          ...transfer,
          id: transfer.id || uid("cash-transfer"),
          transferDate: normalizeDateValue(transfer.transferDate || transfer.createdAt, today),
          fromAccount: ["business", "personal", "production", "new_notes", "new_notes_deposit"].includes(transfer.fromAccount) ? transfer.fromAccount : "business",
          toAccount: transfer.fromAccount === "new_notes_deposit" ? "new_notes"
            : ["business", "personal", "production", "new_notes", "outside"].includes(transfer.toAccount) ? transfer.toAccount : "production",
          businessChannel: normalizeBusinessCashChannel(transfer.businessChannel),
          toBusinessChannel: normalizeBusinessCashChannel(transfer.toBusinessChannel || transfer.businessChannel),
          amount: Number(transfer.amount || 0),
          note: transfer.note || "",
        })).filter((transfer) => transfer.transferDate >= CASH_FLOAT_START_DATE && transfer.amount > 0)
      : [],
    adminDailyCashSales: Array.isArray(raw.adminDailyCashSales)
      ? raw.adminDailyCashSales.map((sale) => ({
          ...sale,
          id: sale.id || uid("daily-cash-sale"),
          saleDate: normalizeDateValue(sale.saleDate || sale.createdAt, today),
          settlementType: sale.settlementType === "expense_shortfall" ? "expense_shortfall" : "deposit",
          businessChannel: normalizeBusinessCashChannel(sale.businessChannel),
          amount: Number(sale.amount || 0),
          note: sale.note || "",
        })).filter((sale) => sale.saleDate >= CASH_FLOAT_START_DATE && sale.amount >= 0)
      : [],
    adminDailyTransfers: Array.isArray(raw.adminDailyTransfers)
      ? raw.adminDailyTransfers.map((transfer) => ({
          ...transfer,
          id: transfer.id || `daily-transfer-${normalizeDateValue(transfer.transferDate || transfer.createdAt, today)}`,
          transferDate: normalizeDateValue(transfer.transferDate || transfer.createdAt, today),
          rows: Array.isArray(transfer.rows) ? transfer.rows.map((row) => ({
            businessChannel: normalizeBusinessCashChannel(row.businessChannel),
            label: row.label || businessCashChannelLabel(row.businessChannel),
            received: Number(row.received || 0),
            expense: Number(row.expense || 0),
            adjustment: Number(row.adjustment || 0),
            adjustmentNote: row.adjustmentNote || "",
            net: Number(row.net ?? Number(row.received || 0) - Number(row.expense || 0) + Number(row.adjustment || 0)),
          })) : [],
          createdAt: transfer.createdAt || new Date().toISOString(),
          createdBy: transfer.createdBy || "Admin",
        })).filter((transfer) => transfer.transferDate >= ADMIN_CASH_START_DATE)
      : [],
    currentStaffId: "",
  };
  normalized.stock.forEach((item) => {
    if (!isCashInventoryItem(item)) return;
    item.itemType = "sku";
    item.quantityTotal = 0;
    item.quantityAvailable = 0;
    item.status = "available";
    item.trackQuantity = false;
  });
  // Build these indexes once per normalized snapshot, not once per voucher.
  const stockCostLookup = buildStockCostLookup(normalized.stock);
  normalized.sales.forEach((sale) => {
    repairSaleItemCostsFromStock(sale.items, normalized.stock, stockCostLookup, true);
    sale.productionCost = (sale.items || []).reduce((sum, item) => sum + saleItemCost(item, normalized.stock, stockCostLookup), 0);
  });
  normalized.saleDrafts.forEach((draft) => repairSaleItemCostsFromStock(draft.items, normalized.stock, stockCostLookup));
  reconcileSaleLinkedStock(normalized);
  return normalized;
}

function normalizeSale(sale) {
  if (Array.isArray(sale.items)) {
    const items = sale.items.map((item) => ({
      ...item,
      id: item.id || uid("item"),
      quantity: Number(item.quantity || 1),
      price: Number(item.price || 0),
      unitPrice: Number(item.unitPrice || item.price || 0),
      unitCost: Number(item.unitCost ?? (Number(item.quantity || 1) ? Number(item.cost || 0) / Number(item.quantity || 1) : item.cost || 0)),
      cost: Number(item.cost || 0),
      costSource: item.costSource || (item.stockId ? "stock" : Number(item.cost || 0) ? "estimated" : "missing"),
      requiresCode: inferSaleItemRequiresCode(item),
    }));
    const subtotal = Number(sale.subtotal ?? items.reduce((sum, item) => sum + Number(item.price || 0), 0));
    const discountAmount = Math.min(subtotal, Math.max(0, Number(sale.discountAmount || 0)));
    const totalPrice = sale.totalPrice != null
      ? Math.max(0, Number(sale.totalPrice))
      : Math.max(0, subtotal - discountAmount);
    return {
      ...sale,
      items,
      customerName: sale.customerName || "",
      customerPhone: sale.customerPhone || "",
      customerAddress: sale.customerAddress || "",
      fulfillmentDate: sale.fulfillmentDate || sale.deliveryDate || sale.saleDate || today,
      fulfillmentMethod: sale.fulfillmentMethod || sale.deliveryMethod || "pickup",
      fulfillmentStatus: sale.fulfillmentStatus || (sale.delivered ? "delivered" : "pending"),
      subtotal,
      discountAmount,
      discountReason: sale.discountReason || "",
      totalPrice,
      productionCost: Number(sale.productionCost || items.reduce((sum, item) => sum + Number(item.cost || 0), 0)),
      payments: normalizePayments(sale),
    };
  }

  const item = {
    id: uid("item"),
    type: sale.productCode ? "stock" : "manual",
    stockId: sale.stockId || "",
    productCode: sale.productCode || "",
    description: sale.productCode || sale.note || "Manual item",
    quantity: 1,
    price: Number(sale.totalPrice || 0),
    unitPrice: Number(sale.totalPrice || 0),
    unitCost: Number(sale.productionCost || 0),
    cost: Number(sale.productionCost || 0),
    costSource: sale.stockId ? "stock" : Number(sale.productionCost || 0) ? "estimated" : "missing",
    requiresCode: Boolean(sale.productCode || sale.stockId),
  };

  return {
    ...sale,
    items: [item],
    customerName: sale.customerName || "",
    customerPhone: sale.customerPhone || "",
    customerAddress: sale.customerAddress || "",
    fulfillmentDate: sale.fulfillmentDate || sale.deliveryDate || sale.saleDate || today,
    fulfillmentMethod: sale.fulfillmentMethod || sale.deliveryMethod || "pickup",
    fulfillmentStatus: sale.fulfillmentStatus || (sale.delivered ? "delivered" : "pending"),
    subtotal: Number(sale.subtotal ?? sale.totalPrice ?? 0),
    discountAmount: Math.max(0, Number(sale.discountAmount || 0)),
    discountReason: sale.discountReason || "",
    totalPrice: Math.max(0, Number(sale.totalPrice ?? 0)),
    productionCost: Number(sale.productionCost || 0),
    payments: normalizePayments(sale),
  };
}

function paymentKind(payment, sale = {}) {
  if (payment?.kind === "initial" || payment?.kind === "balance") return payment.kind;
  const note = String(payment?.note || "").toLowerCase();
  if (note.includes("follow-up") || note.includes("follow up") || note.includes("edit payment")) return "balance";
  if (note.includes("initial") || note.includes("imported")) return "initial";
  return String(payment?.paymentDate || "") === String(sale.saleDate || "") ? "initial" : "balance";
}

function paymentKindLabel(payment, sale = {}) {
  return paymentKind(payment, sale) === "balance" ? "ကျန်ငွေပေး" : "အရောင်းသစ်ရငွေ";
}

function paymentKindBadge(payment, sale = {}) {
  const kind = paymentKind(payment, sale);
  return `<span class="payment-kind-badge ${kind}">${escapeHtml(paymentKindLabel(payment, sale))}</span>`;
}

function normalizePayments(sale) {
  if (Array.isArray(sale.payments)) {
    return sale.payments.map((payment) => ({
      id: payment.id || uid("payment"),
      paymentDate: payment.paymentDate || sale.saleDate || today,
      paymentType: payment.paymentType || sale.paymentType || "Cash",
      amount: Number(payment.amount || 0),
      note: payment.note || "",
      kind: paymentKind(payment, sale),
    }));
  }

  return sale.totalPrice
    ? [
        {
          id: uid("payment"),
          paymentDate: sale.paymentDate || sale.saleDate || today,
          paymentType: sale.paymentType || "Cash",
          amount: Number(sale.totalPrice || 0),
          note: "Initial payment",
          kind: "initial",
        },
      ]
    : [];
}

function saveLocalState(serializedState = null) {
  let serialized = serializedState;
  if (typeof serialized !== "string") {
    const { currentStaffId, ...businessState } = state;
    serialized = JSON.stringify(businessState);
  }
  try {
    localStorage.setItem(STORAGE_KEY, serialized);
    return true;
  } catch {
    localStorage.removeItem(LEGACY_STORAGE_KEY);
    localStorage.removeItem(SYNC_BASE_STORAGE_KEY);
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
      return true;
    } catch {
      return false;
    }
  }
}

function loadSyncBase() {
  try {
    const stored = JSON.parse(localStorage.getItem(SYNC_BASE_STORAGE_KEY) || "null");
    localStorage.removeItem(SYNC_BASE_STORAGE_KEY);
    return stored;
  } catch {
    localStorage.removeItem(SYNC_BASE_STORAGE_KEY);
    return null;
  }
}

function normalizeDeleteIntents(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(
    Object.entries(value)
      .map(([section, keys]) => [section, [...new Set((Array.isArray(keys) ? keys : []).map(String).filter(Boolean))]])
      .filter(([, keys]) => keys.length)
  );
}

function loadSyncDeleteIntents() {
  try {
    return normalizeDeleteIntents(JSON.parse(localStorage.getItem(SYNC_DELETE_INTENTS_STORAGE_KEY) || "{}"));
  } catch {
    localStorage.removeItem(SYNC_DELETE_INTENTS_STORAGE_KEY);
    return {};
  }
}

function persistSyncDeleteIntents() {
  sharedSyncDeleteIntents = normalizeDeleteIntents(sharedSyncDeleteIntents);
  try {
    if (hasDeleteIntents(sharedSyncDeleteIntents)) {
      localStorage.setItem(SYNC_DELETE_INTENTS_STORAGE_KEY, JSON.stringify(sharedSyncDeleteIntents));
    } else {
      localStorage.removeItem(SYNC_DELETE_INTENTS_STORAGE_KEY);
    }
  } catch {
    // Keep the in-memory delete intents if device storage is full.
  }
}

function hasDeleteIntents(intents = sharedSyncDeleteIntents) {
  return Object.values(intents || {}).some((keys) => Array.isArray(keys) && keys.length);
}

function deleteIntentSet(section, intents = sharedSyncDeleteIntents) {
  return new Set((intents?.[section] || []).map(String));
}

function captureExplicitDeleteIntents(previousState, nextState) {
  const before = previousState || {};
  const after = nextState || {};
  const sections = new Set([...Object.keys(before), ...Object.keys(after)]);
  sections.forEach((section) => {
    if (!Array.isArray(before[section]) && !Array.isArray(after[section])) return;
    const beforeKeys = new Set((before[section] || []).map((item) => syncEntityKey(section, item)).filter(Boolean));
    const afterKeys = new Set((after[section] || []).map((item) => syncEntityKey(section, item)).filter(Boolean));
    const intents = deleteIntentSet(section);
    beforeKeys.forEach((key) => {
      if (!afterKeys.has(key)) intents.add(key);
    });
    afterKeys.forEach((key) => intents.delete(key));
    if (intents.size) sharedSyncDeleteIntents[section] = [...intents];
    else delete sharedSyncDeleteIntents[section];
  });
  persistSyncDeleteIntents();
}

function clearAppliedDeleteIntents(appliedIntents) {
  Object.entries(normalizeDeleteIntents(appliedIntents)).forEach(([section, keys]) => {
    const remaining = deleteIntentSet(section);
    keys.forEach((key) => remaining.delete(key));
    if (remaining.size) sharedSyncDeleteIntents[section] = [...remaining];
    else delete sharedSyncDeleteIntents[section];
  });
  persistSyncDeleteIntents();
}

function cloneSharedState(value) {
  return JSON.parse(JSON.stringify(value || {}));
}

function sameSharedState(left, right) {
  return JSON.stringify(left || {}) === JSON.stringify(right || {});
}

function setSyncBase(nextState, updatedAt) {
  sharedSyncBase = nextState;
  sharedSyncUpdatedAt = Number(updatedAt || 0);
  try {
    localStorage.setItem(SYNC_VERSION_STORAGE_KEY, String(sharedSyncUpdatedAt));
  } catch {
    // The in-memory cursor remains authoritative for this session.
  }
}

function setSyncDirty(isDirty) {
  sharedSyncDirty = Boolean(isDirty);
  try {
    localStorage.setItem(SYNC_DIRTY_STORAGE_KEY, String(sharedSyncDirty));
  } catch {
    // A full device store must not prevent the cloud write from continuing.
  }
}

function setCloudSyncStatus(status, message) {
  if (els.cloudSyncStatus) {
    els.cloudSyncStatus.dataset.state = status;
    els.cloudSyncStatus.textContent = message;
  }
  const expenseStatus = els.expenseSyncStatus;
  if (liveDeviceQueues || !expenseStatus || expenseStatus.hidden) return;
  expenseStatus.dataset.state = status;
  if (status === "synced" && !sharedSyncDirty) {
    expenseStatus.textContent = "Cloud မှာ သိမ်းပြီးပါပြီ။";
  } else if (sharedSyncDirty) {
    expenseStatus.textContent = `${message}။ Cloud မှာ သိမ်းပြီးကြောင်း ပြသည်အထိ ဒီစာမျက်နှာကို ဖွင့်ထားပါ။`;
  } else {
    expenseStatus.textContent = message;
  }
}

function setCloudSyncGuard(blocked, message = "Cloud မှ နောက်ဆုံးစာရင်းယူနေသည်…", isError = false) {
  if (!els.cloudSyncGuard) return;
  els.cloudSyncGuard.hidden = !blocked;
  els.cloudSyncGuard.dataset.state = isError ? "error" : "connecting";
  if (els.cloudSyncGuardMessage) els.cloudSyncGuardMessage.textContent = message;
  if (els.cloudSyncRetryButton) els.cloudSyncRetryButton.hidden = !isError;
  if (els.appShell) els.appShell.setAttribute("aria-busy", String(blocked));
}

function syncedTimeLabel(updatedAt) {
  if (!updatedAt) return "Cloud Sync အဆင်ပြေသည်";
  return `Cloud Sync ✓ ${new Date(Number(updatedAt)).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`;
}

function entityKey(item) {
  if (!item || typeof item !== "object") return "";
  return String(item.id || item.name || item.productCode || "");
}

function syncEntityKey(section, item) {
  if (!item || typeof item !== "object") return "";
  if (section === "stock") return String(item.productCode || item.id || "");
  return entityKey(item);
}

function mergeEntityArray(section, baseItems, localItems, remoteItems, deleteIntents = sharedSyncDeleteIntents) {
  const arrays = [baseItems, localItems, remoteItems].map((items) => (Array.isArray(items) ? items : []));
  const canMergeByKey = arrays.every((items) => items.every((item) => syncEntityKey(section, item)));
  if (!canMergeByKey) return sameSharedState(localItems, baseItems) ? remoteItems : localItems;

  const [base, local, remote] = arrays;
  const baseMap = new Map(base.map((item) => [syncEntityKey(section, item), item]));
  const localMap = new Map(local.map((item) => [syncEntityKey(section, item), item]));
  const mergedMap = new Map(remote.map((item) => [syncEntityKey(section, item), item]));
  const explicitDeletes = deleteIntentSet(section, deleteIntents);

  baseMap.forEach((baseItem, key) => {
    if (!localMap.has(key)) {
      if (explicitDeletes.has(key)) mergedMap.delete(key);
      return;
    }
    const localItem = localMap.get(key);
    if (!sameSharedState(localItem, baseItem)) {
      const remoteItem = mergedMap.get(key);
      if (!remoteItem) return;
      const mergedItem = { ...remoteItem };
      for (const field of new Set([...Object.keys(baseItem), ...Object.keys(localItem)])) {
        if (JSON.stringify(localItem[field]) === JSON.stringify(baseItem[field])) continue;
        const versions = [baseItem[field], localItem[field], remoteItem[field]];
        if (section === "sales" && ["items", "payments"].includes(field) &&
            versions.every((rows) => Array.isArray(rows) && rows.every((row) => row?.id))) {
          const retained = new Set(localItem[field].map((row) => row.id));
          mergedItem[field] = mergeEntityArray(field, ...versions, {
            [field]: baseItem[field].filter((row) => !retained.has(row.id)).map((row) => row.id),
          });
          continue;
        }
        if (section === "stock" && ["quantityTotal", "quantityAvailable"].includes(field)) {
          const received = Number(remoteItem.purchaseReceivedQuantity || 0) - Number(baseItem.purchaseReceivedQuantity || 0);
          if (received > 0 && Number.isFinite(Number(localItem[field]))) {
            mergedItem[field] = Number(localItem[field]) + received;
            continue;
          }
        }
        if (field in localItem) mergedItem[field] = localItem[field];
        else delete mergedItem[field];
      }
      mergedMap.set(key, mergedItem);
    }
  });
  localMap.forEach((localItem, key) => {
    if (!baseMap.has(key)) mergedMap.set(key, localItem);
  });

  const localOrder = [...new Set(local.map((item) => syncEntityKey(section, item)))];
  return [
    ...localOrder.filter((key) => mergedMap.has(key)).map((key) => mergedMap.get(key)),
    ...[...mergedMap].filter(([key]) => !localOrder.includes(key)).map(([, item]) => item),
  ];
}

function mergeSharedChanges(baseState, localState, remoteState, deleteIntents = sharedSyncDeleteIntents) {
  const base = baseState || {};
  const local = localState || {};
  const remote = remoteState || {};
  const merged = {};
  const keys = new Set([...Object.keys(base), ...Object.keys(local), ...Object.keys(remote)]);

  keys.forEach((key) => {
    if (key === "purchases") {
      merged[key] = remote[key] || [];
      return;
    }
    if (Array.isArray(local[key]) || Array.isArray(base[key]) || Array.isArray(remote[key])) {
      merged[key] = mergeEntityArray(key, base[key], local[key], remote[key], deleteIntents);
    } else {
      merged[key] = sameSharedState(local[key], base[key]) ? remote[key] : local[key];
    }
  });
  return merged;
}

function buildSharedPatch(baseState, localState, deleteIntents = sharedSyncDeleteIntents) {
  const base = baseState || {};
  const local = localState || {};
  const patch = { arrays: {}, values: {} };
  const keys = new Set([...Object.keys(base), ...Object.keys(local)]);

  keys.forEach((key) => {
    if (key === "purchases") return;
    if (Array.isArray(base[key]) || Array.isArray(local[key])) {
      const baseItems = Array.isArray(base[key]) ? base[key] : [];
      const localItems = Array.isArray(local[key]) ? local[key] : [];
      const patchItemKey = (item) => syncEntityKey(key, item);
      const canPatchByKey = [...baseItems, ...localItems].every((item) => patchItemKey(item));
      if (!canPatchByKey) {
        if (!sameSharedState(baseItems, localItems)) patch.values[key] = localItems;
        return;
      }

      const baseMap = new Map(baseItems.map((item) => [patchItemKey(item), item]));
      const localMap = new Map(localItems.map((item) => [patchItemKey(item), item]));
      const upserts = [...localMap].filter(([itemKey, item]) => !baseMap.has(itemKey) || !sameSharedState(item, baseMap.get(itemKey))).map(([, item]) => item);
      const explicitDeletes = deleteIntentSet(key, deleteIntents);
      const deletes = [...baseMap.keys()].filter((itemKey) => !localMap.has(itemKey) && explicitDeletes.has(itemKey));
      if (upserts.length || deletes.length) patch.arrays[key] = { upserts, deletes };
      return;
    }

    if (!sameSharedState(base[key], local[key])) patch.values[key] = local[key];
  });
  return patch;
}

function sharedStatePayload() {
  const { currentStaffId, ...sharedState } = state;
  return sharedState;
}

function loadPendingStockAudit() {
  try {
    const stored = JSON.parse(localStorage.getItem(STOCK_AUDIT_PENDING_KEY) || "{}");
    return Object.fromEntries(STOCK_AUDIT_SECTIONS.map((section) => [
      section, Array.isArray(stored?.[section]) ? stored[section].filter((row) => row?.id) : [],
    ]));
  } catch {
    return {};
  }
}

function recoverPendingStockAudit(target, pending, deleteIntents = {}) {
  for (const section of STOCK_AUDIT_SECTIONS) {
    if (!pending[section]?.length) continue;
    const rows = new Map((target[section] || []).map((row) => [row.id, row]));
    const deleted = new Set(deleteIntents[section] || []);
    for (const row of pending[section]) {
      if (deleted.has(row.id)) continue;
      if (!rows.has(row.id) || syncRecordTimestamp(row) > syncRecordTimestamp(rows.get(row.id))) {
        rows.set(row.id, row);
      }
    }
    target[section] = [...rows.values()];
  }
  return target;
}

function persistPendingStockAudit() {
  try {
    if (STOCK_AUDIT_SECTIONS.some((section) => pendingStockAudit[section]?.length)) {
      localStorage.setItem(STOCK_AUDIT_PENDING_KEY, JSON.stringify(pendingStockAudit));
    } else {
      localStorage.removeItem(STOCK_AUDIT_PENDING_KEY);
    }
    return true;
  } catch {
    return false;
  }
}

function saveState({ stockAudit = false } = {}) {
  // Serialize once and use the same immutable save snapshot for local storage
  // and the cloud diff. This avoids cloning and serializing the whole business
  // data set separately for each destination on every save.
  const serializedSnapshot = JSON.stringify(sharedStatePayload());
  const snapshot = JSON.parse(serializedSnapshot || "{}");
  captureExplicitDeleteIntents(sharedSyncLocalSnapshot, snapshot);
  let savedAuditLocally = false;
  if (stockAudit) {
    pendingStockAudit = Object.fromEntries(STOCK_AUDIT_SECTIONS.map((section) => {
      const known = new Set((sharedSyncLocalSnapshot[section] || []).map((row) => row.id));
      const pending = new Set((pendingStockAudit[section] || []).map((row) => row.id));
      return [section, snapshot[section].filter((row) => !known.has(row.id) || pending.has(row.id))];
    }));
    savedAuditLocally = persistPendingStockAudit();
  }
  sharedSyncLocalSnapshot = snapshot;
  const savedLocally = saveLocalState(serializedSnapshot);
  setSyncDirty(true);
  setCloudSyncStatus("saving", savedLocally ? "Cloud သို့ သိမ်းနေသည်…" : "Device storage ပြည့်နေသည် — Cloud သို့ သိမ်းနေသည်…");
  queueSharedStateSave();
  return savedLocally || savedAuditLocally;
}

function stateBusinessScore(data) {
  return (
    (data.stock || []).length * 4 +
    (data.sales || []).length * 5 +
    (data.expenses || []).length * 3 +
    (data.purchases || []).length * 3 +
    (data.productionOrders || []).length * 3 +
    (data.saleDrafts || []).length +
    (data.financePayables || []).length * 2 +
    (data.financePayables || []).reduce((sum, payable) => sum + (payable.payments || []).length, 0) +
    (data.cashFloatAllocations || []).length * 2 +
    (data.adminCashPeriods || []).length * 2 +
    (data.adminCashTransfers || []).length * 2 +
    (data.adminDailyCashSales || []).length * 2 +
    (data.adminDailyTransfers || []).length * 2 +
    Math.max(0, (data.salePersons || []).length - defaultSalePersons.length) +
    Math.max(0, (data.staff || []).length - defaultStaff.length) +
    Math.max(0, (data.categories || []).filter((category) => category.id !== "cat-gift-set").length - defaultCategories.length)
  );
}

function captureActiveSaleWorkspace() {
  const hasActiveWorkspace = Boolean(
    editingSaleId ||
      activeSaleDraftId ||
      editingSaleItemId ||
      saleItems.length ||
      salePaymentDraft.length
  );
  if (!hasActiveWorkspace) return null;
  return {
    editingSaleId,
    activeSaleDraftId,
    editingSaleItemId,
    activeSaleStep,
    saleItems: saleItems.map((item) => ({ ...item })),
    salePaymentDraft: salePaymentDraft.map((payment) => ({ ...payment })),
  };
}

function restoreActiveSaleWorkspace(workspace) {
  if (!workspace) return;
  editingSaleId = workspace.editingSaleId;
  activeSaleDraftId = workspace.activeSaleDraftId;
  editingSaleItemId = workspace.editingSaleItemId;
  activeSaleStep = workspace.activeSaleStep;
  saleItems = workspace.saleItems;
  repairSaleItemCostsFromStock(saleItems);
  salePaymentDraft = workspace.salePaymentDraft;
}

function applySharedState(nextState) {
  const activeSaleWorkspace = captureActiveSaleWorkspace();
  const currentStaffId = state.currentStaffId;
  const normalized = normalizeState(nextState || {});
  if (expenseOwnershipEnabled && cloudStaff?.role !== "admin") {
    normalized.expenses = normalized.expenses.filter((expense) => expenseVisibleForStaff(expense, cloudStaff));
  }
  normalized.currentStaffId = currentStaffId;
  Object.keys(state).forEach((key) => delete state[key]);
  Object.assign(state, normalized);
  sharedSyncLocalSnapshot = cloneSharedState(sharedStatePayload());
  saveLocalState();
  selectedStockId = "";
  editingStockId = "";
  editingExpenseId = "";
  editingSaleId = "";
  activeSaleDraftId = "";
  saleItems = [];
  salePaymentDraft = [];
  editingSaleItemId = "";
  restoreActiveSaleWorkspace(activeSaleWorkspace);
}

function syncRecordTimestamp(item) {
  if (!item || typeof item !== "object") return 0;
  const candidates = [
    item.updatedAt,
    item.createdAt,
    item.completedAt,
    item.productionStartedAt,
    item.scannedAt,
    item.startedAt,
  ];
  for (const value of candidates) {
    const timestamp = typeof value === "number" ? value : Date.parse(value || "");
    if (Number.isFinite(timestamp) && timestamp > 0) return timestamp;
  }
  return 0;
}

function mergeSharedWithoutBase(
  localState,
  remoteState,
  deleteIntents = sharedSyncDeleteIntents,
  lastKnownCursor = sharedSyncUpdatedAt
) {
  const local = localState || {};
  const remote = remoteState || {};
  const merged = cloneSharedState(remote);
  const keys = new Set([...Object.keys(remote), ...Object.keys(local)]);
  keys.forEach((key) => {
    if (key === "purchases") return;
    if (Array.isArray(local[key]) || Array.isArray(remote[key])) {
      const remoteItems = Array.isArray(remote[key]) ? remote[key] : [];
      const localItems = Array.isArray(local[key]) ? local[key] : [];
      const mergedMap = new Map(remoteItems.map((item) => [syncEntityKey(key, item), item]));
      const localChanges = new Set();
      deleteIntentSet(key, deleteIntents).forEach((itemKey) => mergedMap.delete(itemKey));
      localItems.forEach((item) => {
        const itemKey = syncEntityKey(key, item);
        if (!itemKey) return;
        const localTimestamp = syncRecordTimestamp(item);
        const remoteItem = mergedMap.get(itemKey);
        const remoteTimestamp = syncRecordTimestamp(remoteItem);
        // Without a three-way merge baseline, an old browser cache must never
        // republish its full history. Only records that were demonstrably
        // created or edited after this device's last cloud cursor are local
        // changes; everything else remains cloud-authoritative.
        if (localTimestamp > Number(lastKnownCursor || 0) && localTimestamp > remoteTimestamp) {
          const received = key === "stock"
            ? Number(remoteItem?.purchaseReceivedQuantity || 0) - Number(item.purchaseReceivedQuantity || 0)
            : 0;
          mergedMap.set(itemKey, received > 0 ? {
            ...item,
            quantityTotal: Number(item.quantityTotal || 0) + received,
            quantityAvailable: Number(item.quantityAvailable || 0) + received,
            purchaseReceivedQuantity: remoteItem.purchaseReceivedQuantity,
          } : item);
          localChanges.add(itemKey);
        }
      });
      const localOrder = [...new Set(localItems
        .map((item) => syncEntityKey(key, item))
        .filter((itemKey) => localChanges.has(itemKey)))];
      merged[key] = [
        ...localOrder.map((itemKey) => mergedMap.get(itemKey)).filter(Boolean),
        ...[...mergedMap].filter(([itemKey]) => !localOrder.includes(itemKey)).map(([, item]) => item),
      ];
    }
  });
  return merged;
}

function applySyncEnvelope(baseState, envelope, { full = false } = {}) {
  const nextState = full ? {} : cloneSharedState(baseState || {});
  const grouped = new Map();
  (envelope.entities || []).forEach((change) => {
    if (!grouped.has(change.section)) grouped.set(change.section, []);
    grouped.get(change.section).push(change);
  });

  grouped.forEach((changes, section) => {
    if (full) {
      nextState[section] = changes
        .filter((change) => !change.deleted && change.data)
        .sort((left, right) => Number(left.sortOrder || 0) - Number(right.sortOrder || 0) || Number(right.updatedAt || 0) - Number(left.updatedAt || 0))
        .map((change) => change.data);
      return;
    }

    const items = Array.isArray(nextState[section]) ? [...nextState[section]] : [];
    changes.forEach((change) => {
      const itemIndex = items.findIndex((item) => syncEntityKey(section, item) === String(change.entityKey));
      if (change.deleted) {
        if (itemIndex >= 0) items.splice(itemIndex, 1);
        return;
      }
      if (!change.data) return;
      if (itemIndex >= 0) items[itemIndex] = change.data;
      else items.splice(Math.max(0, Math.min(items.length, Number(change.sortOrder || 0))), 0, change.data);
    });
    nextState[section] = items;
  });

  (envelope.values || []).forEach((change) => {
    if (change.deleted) delete nextState[change.key];
    else nextState[change.key] = change.data;
  });
  return nextState;
}

async function fetchSyncPage(since = 0, options = {}) {
  const params = new URLSearchParams({
    since: String(Number(since || 0)),
    entityOffset: String(Number(options.entityOffset || 0)),
    valueOffset: String(Number(options.valueOffset || 0)),
    pageSize: String(SHARED_SYNC_PAGE_SIZE),
    includeEntities: options.includeEntities === false ? "0" : "1",
    includeValues: options.includeValues === false ? "0" : "1",
    activeOnly: options.activeOnly ? "1" : "0",
    until: String(Number(options.snapshotVersion || 0)),
    t: String(Date.now()),
  });
  const response = await fetch(`${SHARED_SYNC_ENDPOINT}?${params}`, { cache: "no-store", credentials: "include" });
  if (!response.ok) {
    const detail = await response.json().catch(() => ({}));
    const error = new Error(detail?.error || `Cloud read failed (${response.status})`);
    error.status = response.status;
    error.code = detail?.code || "";
    throw error;
  }
  return response.json();
}

async function fetchSyncEnvelope(since = 0, { activeOnly = Number(since || 0) === 0 } = {}) {
  const combined = { cursor: Number(since || 0), entities: [], values: [], hasMore: false };
  let entityOffset = 0;
  let valueOffset = 0;
  let includeEntities = true;
  let includeValues = true;
  let snapshotVersion = 0;

  for (let pageIndex = 0; pageIndex < 100 && (includeEntities || includeValues); pageIndex += 1) {
    const page = await fetchSyncPage(since, { entityOffset, valueOffset, includeEntities, includeValues, activeOnly, snapshotVersion });
    snapshotVersion = Number(page.snapshotVersion || snapshotVersion || 0);
    combined.entities.push(...(page.entities || []));
    combined.values.push(...(page.values || []));
    combined.cursor = Math.max(combined.cursor, Number(page.cursor || 0));

    if (!("entitiesHasMore" in page) && page.hasMore) {
      throw new Error("Cloud sync pagination requires the latest server version");
    }

    includeEntities = Boolean(page.entitiesHasMore);
    includeValues = Boolean(page.valuesHasMore);
    entityOffset = Number(page.nextEntityOffset ?? entityOffset + (page.entities || []).length);
    valueOffset = Number(page.nextValueOffset ?? valueOffset + (page.values || []).length);

    if (!page.hasMore) break;
    if (pageIndex === 99) throw new Error("Cloud data has too many sync pages");
  }
  return combined;
}

async function fetchCompleteSharedState() {
  const record = await fetchFullSharedState();
  return {
    state: normalizeState(record.state || {}),
    updatedAt: Number(record.updatedAt || 0),
    bootstrap: "full-state",
  };
}

async function fetchFullSharedState() {
  const response = await fetch(`/api/state?t=${Date.now()}`, {
    cache: "no-store",
    credentials: "include",
  });
  if (!response.ok) {
    const detail = await response.json().catch(() => ({}));
    const error = new Error(detail?.error || `Cloud state read failed (${response.status})`);
    error.status = response.status;
    error.code = detail?.code || "";
    throw error;
  }
  return response.json();
}

async function fetchRecoverySharedState() {
  const response = await fetch(`/recovery-state.json?t=${Date.now()}`, {
    cache: "no-store",
    credentials: "include",
  });
  if (!response.ok) throw new Error(`Recovery data failed (${response.status})`);
  return response.json();
}

async function pushSharedState() {
  if (sharedSyncPaused) return false;
  if (!sharedSyncReady || !sharedSyncDirty) return sharedSyncReady && !sharedSyncDirty;
  if (sharedSyncSavePromise) return sharedSyncSavePromise;
  sharedSyncSaving = true;
  // A write cursor also includes other devices' writes. Our local snapshot
  // has not read those changes yet, so keep the last read cursor for the pull.
  const lastReadCursor = sharedSyncUpdatedAt;
  const pendingDeleteIntents = cloneSharedState(sharedSyncDeleteIntents);
  // saveState() already made a stable snapshot before queueing this request.
  // Reuse it rather than cloning the entire shared state again. The patch
  // builder only emits deletes backed by explicit delete intents, preserving
  // the server-side no-accidental-delete safeguard.
  const snapshot = sharedSyncLocalSnapshot || cloneSharedState(sharedStatePayload());
  const auditPendingAtWrite = pendingStockAudit;
  sharedSyncSavePromise = (async () => {
    try {
      const patch = buildSharedPatch(sharedSyncBase || {}, snapshot, pendingDeleteIntents);
      const response = await fetch(SHARED_SYNC_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          patch,
          baseCursor: lastReadCursor,
          actor: {
            actorId: state.currentStaffId || "",
            actorName: currentStaff()?.name || "Unknown",
          },
        }),
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => "");
        throw new Error(`Cloud save failed (${response.status})${detail ? `: ${detail.slice(0, 120)}` : ""}`);
      }

      const result = await response.json();
      if (sharedSyncPaused) return false;
      if (result.skipped) throw new Error("Cloud rejected an outdated record");
      const changedWhileSaving = sharedSyncLocalSnapshot !== snapshot;
      setSyncBase(snapshot, lastReadCursor);
      if (pageDataEnabled) { homePageSummary = null; voucherPageResult = null; }
      clearAppliedDeleteIntents(pendingDeleteIntents);
      if (auditPendingAtWrite === pendingStockAudit) {
        pendingStockAudit = {};
        persistPendingStockAudit();
      }
      setSyncDirty(changedWhileSaving || hasDeleteIntents());
      if (!sharedSyncDirty && restoredStaffSync?.staffId === state.currentStaffId) {
        const { staffId, revision } = restoredStaffSync;
        restoredStaffSync = null;
        void import("./assets/staff-pending-sync.mjs").then(({ clearPendingStaffSync }) =>
          clearPendingStaffSync(staffId, revision)).catch(() => {});
      }
      window.b3SharedSync = { ready: true, updatedAt: sharedSyncUpdatedAt, dirty: sharedSyncDirty };
      setCloudSyncStatus(sharedSyncDirty ? "saving" : "synced", sharedSyncDirty ? "Cloud သို့ သိမ်းနေသည်…" : syncedTimeLabel(Date.now()));
      return !sharedSyncDirty;
    } catch (error) {
      if (sharedSyncPaused) return false;
      sharedSyncReady = false;
      window.b3SharedSync = { ready: false, error: true, dirty: sharedSyncDirty, message: error?.message || "Cloud save failed" };
      setCloudSyncStatus("error", `Cloud Save မရပါ${error?.message ? ` (${error.message})` : ""}`);
      return false;
    } finally {
      sharedSyncSaving = false;
      sharedSyncSavePromise = null;
      if (sharedSyncDirty) queueSharedStateSave();
      else if (sharedSyncReady) scheduleSharedSyncPoll();
    }
  })();
  return sharedSyncSavePromise;
}

async function flushSharedStateSave() {
  clearTimeout(sharedSyncTimer);
  sharedSyncTimer = null;
  if (sharedSyncSavePromise) await sharedSyncSavePromise;
  if (!sharedSyncDirty) return sharedSyncReady;
  if (sharedSyncReady) await pushSharedState();
  else await pullSharedState();
  if (sharedSyncSavePromise) await sharedSyncSavePromise;
  return sharedSyncReady && !sharedSyncDirty;
}

function queueSharedStateSave() {
  if (sharedSyncPaused) return;
  clearTimeout(sharedSyncTimer);
  sharedSyncTimer = setTimeout(() => {
    if (sharedSyncReady) pushSharedState();
    else pullSharedState();
  }, sharedSyncReady ? 75 : 750);
}

function pageReadsWithoutWorkspace(view = activeRenderView) {
  return view === "home" || view === "vouchers";
}

function hasPageWorkspace() {
  return sharedSyncInitialSettled && Boolean(sharedSyncBase);
}

async function loadPageWorkspace() {
  if (!pageDataEnabled || hasPageWorkspace()) return true;
  if (!pageWorkspaceLoad) {
    setCloudSyncGuard(true);
    pageWorkspaceLoad = pullSharedStateAndReschedule({ initial: true, requireWorkspace: true })
      .then(() => {
        if (hasPageWorkspace()) return true;
        if (cloudStaff) setCloudSyncGuard(true, "Cloud စာရင်းမရသေးပါ။ Retry နှိပ်ပြီး ပြန်ယူပါ။", true);
        return false;
      })
      .finally(() => { pageWorkspaceLoad = null; });
  }
  return pageWorkspaceLoad;
}

async function fetchPageData(path, options = {}) {
  const response = await fetch(path, { cache: "no-store", credentials: "include", ...options });
  if (response.status === 401) {
    cloudStaff = null;
    state.currentStaffId = "";
    setCloudSyncGuard(false);
    renderAll();
    els.loginStatus.textContent = "Staff account ပြန်ဝင်ပါ";
  }
  if (!response.ok) throw new Error(`Cloud page read failed (${response.status})`);
  return response.json();
}

function renderHomePageSummary() {
  if (!pageDataEnabled || !cloudStaff) return;
  const panel = els.homePageSummary;
  const stats = homePageSummary?.staffId === cloudStaff.id ? homePageSummary.data : null;
  panel.hidden = cloudStaff.role === "production" || Boolean(activeHomeGroup) || (!stats?.sales && !stats?.production);
  if (panel.hidden) return;
  panel.innerHTML = [
    stats.sales && `<article class="metric"><span>ဒီနေ့ Voucher</span><strong>${Number(stats.sales.count)}</strong><small>${money(stats.sales.total)} ရောင်းရငွေ</small></article>`,
    stats.production && `<article class="metric"><span>Production လုပ်ရန်ကျန်</span><strong>${Number(stats.production.open)}</strong><small>ရက်ကျော် ${Number(stats.production.overdue)} ခု</small></article>`,
  ].filter(Boolean).join("");
}

function refreshHomePage() {
  if (!pageDataEnabled || !cloudStaff || homePageRequest ||
      (homePageSummary?.staffId === cloudStaff.id && Date.now() - homePageSummary.loadedAt < PAGE_DATA_REFRESH_MS)) return;
  const staffId = cloudStaff.id;
  homePageRequest = fetchPageData("/api/pages/home")
    .then((data) => {
      if (cloudStaff?.id !== staffId) return;
      homePageSummary = { staffId, data, loadedAt: Date.now() };
      if (!hasPageWorkspace() && !pageWorkspaceLoad && activeRenderView === "home") {
        setCloudSyncStatus("synced", "Cloud ချိတ်ဆက်ပြီး");
      }
      if (activeRenderView === "home") renderHome();
    })
    .catch(() => {
      if (cloudStaff?.id !== staffId || homePageSummary?.staffId === staffId) return;
      const panel = els.homePageSummary;
      if (activeRenderView !== "home" || activeHomeGroup) return;
      panel.hidden = false;
      panel.innerHTML = '<div role="status">ဒီနေ့စာရင်း မရသေးပါ။ <button class="button secondary" type="button" data-retry-home-page>ပြန်ယူရန်</button></div>';
    })
    .finally(() => { homePageRequest = null; });
}

async function pullSharedState({ initial = false, requireWorkspace = false } = {}) {
  if (sharedSyncPaused) return;
  if (staffSessionEnabled && !cloudStaff) return;
  if (pageDataEnabled && !requireWorkspace && !sharedSyncDirty && !hasPageWorkspace() && pageReadsWithoutWorkspace()) {
    if (activeRenderView === "home") refreshHomePage();
    else renderVoucherHistory();
    return;
  }
  if (sharedSyncSaving || sharedSyncPulling) return;
  sharedSyncPulling = true;
  sharedSyncLastPullAt = Date.now();
  // Keep the cached workspace usable while a retry or background refresh runs.
  // The full-screen spinner is only needed when there is no business data to work from.
  const hasUsableCachedData = stateBusinessScore(state) > 0;
  if (!sharedSyncReady && !hasUsableCachedData) setCloudSyncGuard(true);
  setCloudSyncStatus("connecting", "Cloud မှ စာရင်းယူနေသည်…");
  try {
    const baseAtRead = sharedSyncBase;
    const completeRead = initial || !sharedSyncBase;
    const record = completeRead
      ? await fetchCompleteSharedState()
      : await fetchSyncEnvelope(sharedSyncUpdatedAt);
    if (sharedSyncPaused || sharedSyncSaving || sharedSyncBase !== baseAtRead) return;
    // An empty delta is the common polling case. Do not clone/normalize the
    // entire history (or replace the merge baseline) when nothing changed.
    if (!initial && sharedSyncBase && !sharedSyncDirty && !hasDeleteIntents() &&
        !(record.entities || []).length && !(record.values || []).length) {
      sharedSyncUpdatedAt = Number(record.cursor ?? sharedSyncUpdatedAt);
      try { localStorage.setItem(SYNC_VERSION_STORAGE_KEY, String(sharedSyncUpdatedAt)); } catch {}
      sharedSyncReady = true;
      sharedSyncFailureCount = 0;
      setCloudSyncGuard(false);
      window.b3SharedSync = { ready: true, updatedAt: sharedSyncUpdatedAt, dirty: false };
      setCloudSyncStatus("synced", syncedTimeLabel(Date.now()));
      return;
    }
    const remoteState = completeRead
      ? normalizeState(record.state || {})
      : normalizeState(applySyncEnvelope(sharedSyncBase, record));
    const remoteUpdatedAt = Number(record.updatedAt ?? record.cursor ?? sharedSyncUpdatedAt ?? 0);
    const localScore = stateBusinessScore(state);
    const remoteScore = stateBusinessScore(remoteState);

    sharedSyncReady = true;
    sharedSyncFailureCount = 0;
    sharedSyncInitialSettled = true;
    setCloudSyncGuard(false);
    if (sharedSyncDirty) {
      const mergedState = sharedSyncBase
        ? mergeSharedChanges(sharedSyncBase, sharedStatePayload(), remoteState, sharedSyncDeleteIntents)
        : mergeSharedWithoutBase(sharedStatePayload(), remoteState, sharedSyncDeleteIntents);
      recoverPendingStockAudit(mergedState, pendingStockAudit, sharedSyncDeleteIntents);
      const changed = !sameSharedState(sharedStatePayload(), mergedState);
      applySharedState(mergedState);
      setSyncBase(remoteState, remoteUpdatedAt);
      setSyncDirty(true);
      if (changed) renderAll();
      await pushSharedState();
      return;
    }

    const hasRemoteChanges = completeRead || (record.entities || []).length > 0 || (record.values || []).length > 0;
    if (remoteUpdatedAt > 0 && hasRemoteChanges) {
      applySharedState(remoteState);
      setSyncBase(remoteState, remoteUpdatedAt);
      setSyncDirty(false);
      renderAll();
      setCloudSyncStatus("synced", syncedTimeLabel(Date.now()));
      return;
    }

    if (initial && remoteUpdatedAt === 0 && localScore > 0) {
      setSyncBase(remoteState, 0);
      setSyncDirty(true);
      await pushSharedState();
      return;
    }

    setSyncBase(remoteState, remoteUpdatedAt);
    window.b3SharedSync = { ready: true, updatedAt: sharedSyncUpdatedAt, localScore, remoteScore, dirty: false };
    if (pageDataEnabled && completeRead) renderAll();
    setCloudSyncStatus("synced", syncedTimeLabel(Date.now()));
  } catch (error) {
    if (sharedSyncPaused) return;
    sharedSyncReady = false;
    sharedSyncFailureCount += 1;
    if (staffSessionEnabled && error?.status === 401) {
      cloudStaff = null;
      state.currentStaffId = "";
      renderAll();
      els.loginStatus.textContent = "Staff account ပြန်ဝင်ပါ";
      return;
    }
    const cachedBusinessDataAvailable = stateBusinessScore(state) > 0;
    if (cachedBusinessDataAvailable) sharedSyncInitialSettled = true;
    if (error?.code === "D1_DAILY_READ_LIMIT") {
      // Never replace a device's newer cached work with an older recovery
      // snapshot. Keep it editable and dirty so it can merge after recovery.
      if (cachedBusinessDataAvailable) {
        window.b3SharedSync = {
          ready: false,
          error: true,
          quota: true,
          offline: true,
          dirty: sharedSyncDirty,
          message: error?.message || "Cloud database daily read limit reached",
        };
        setCloudSyncGuard(false);
        setCloudSyncStatus("error", "Cloud quota ပြည့်နေသည် — ဒီ Device ၏ နောက်ဆုံးစာရင်းကို မပြောင်းဘဲ သုံးနေသည်");
        return;
      }
      try {
        const recovery = await fetchRecoverySharedState();
        const recoveredState = normalizeState(recovery?.state || {});
        applySharedState(recoveredState);
        setSyncBase(recoveredState, Number(recovery?.updatedAt || 0));
        setSyncDirty(false);
        sharedSyncLocalSnapshot = cloneSharedState(sharedStatePayload());
        renderAll();
        setCloudSyncGuard(true, "Cloud quota ပြည့်နေသည်။ Recovery စာရင်းကို ဖတ်ရန်သာ ပြထားသည် — အသစ်မထည့်သေးပါနှင့်။", true);
        setCloudSyncStatus("error", "Cloud quota ပြည့်နေသည် — Recovery စာရင်း (read-only)");
        window.b3SharedSync = {
          ready: false,
          error: true,
          recovery: true,
          readOnly: true,
          dirty: false,
          updatedAt: sharedSyncUpdatedAt,
        };
        return;
      } catch (recoveryError) {
        console.error("Recovery snapshot failed", recoveryError);
      }
    }
    window.b3SharedSync = {
      ready: false,
      error: true,
      offline: cachedBusinessDataAvailable,
      dirty: sharedSyncDirty,
      message: error?.message || "Cloud read failed",
    };
    if (cachedBusinessDataAvailable) {
      setCloudSyncGuard(false);
      setCloudSyncStatus(
        "error",
        error?.code === "D1_DAILY_READ_LIMIT"
          ? "Cloud quota ပြည့်နေသည် — ဒီ Device မှာသိမ်းထားသောစာရင်းကို သုံးနေသည်"
          : "Cloud မရသေးပါ — ဒီ Device မှာသိမ်းထားသောစာရင်းကို သုံးနေသည်"
      );
    } else {
      setCloudSyncStatus("error", `Cloud Sync မရပါ${error?.message ? ` (${error.message})` : ""}`);
      setCloudSyncGuard(true, "Cloud စာရင်းမရသေးပါ။ Sale မထည့်ခင် internet စစ်ပြီး Retry နှိပ်ပါ။", true);
    }
  } finally {
    sharedSyncPulling = false;
  }
}

function sharedSyncPollDelay() {
  if (document.visibilityState !== "visible") return SHARED_SYNC_HIDDEN_POLL_MS;
  return Math.min(SHARED_SYNC_MAX_POLL_MS, SHARED_SYNC_ACTIVE_POLL_MS * (2 ** Math.min(sharedSyncFailureCount, 3)));
}

function scheduleSharedSyncPoll(delay = sharedSyncPollDelay()) {
  clearTimeout(sharedSyncPollTimer);
  if (sharedSyncPaused) return;
  sharedSyncPollTimer = setTimeout(async () => {
    if (document.visibilityState === "visible") await pullSharedState();
    scheduleSharedSyncPoll();
  }, delay);
}

function refreshSharedSyncIfStale() {
  const elapsed = Date.now() - sharedSyncLastPullAt;
  if (!sharedSyncLastPullAt || elapsed >= SHARED_SYNC_ACTIVE_POLL_MS) {
    return pullSharedStateAndReschedule();
  }
  scheduleSharedSyncPoll(Math.max(1000, SHARED_SYNC_ACTIVE_POLL_MS - elapsed));
  return Promise.resolve();
}

async function pullSharedStateAndReschedule(options = {}) {
  clearTimeout(sharedSyncPollTimer);
  await pullSharedState(options);
  scheduleSharedSyncPoll();
}

function startSharedSync() {
  if (!location.protocol.startsWith("http")) return;
  if ((!staffSessionEnabled || cloudStaff) && stateBusinessScore(state) === 0) setCloudSyncGuard(true);
  pullSharedStateAndReschedule();
  window.addEventListener("online", () => {
    if (durableVoucherQueue) void flushPendingVouchers();
    if (liveDeviceQueues) void flushLiveExpenseQueue();
    void pullSharedStateAndReschedule();
  });
  window.addEventListener("focus", refreshSharedSyncIfStale);
  window.addEventListener("pageshow", refreshSharedSyncIfStale);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") refreshSharedSyncIfStale();
    else scheduleSharedSyncPoll();
  });
}

window.b3ForcePullSharedData = async () => {
  const record = await fetchCompleteSharedState();
  applySharedState(record.state || {});
  sharedSyncReady = true;
  setSyncBase(record.state || {}, record.updatedAt);
  setSyncDirty(false);
  renderAll();
  return window.b3SharedSync = { ready: true, updatedAt: sharedSyncUpdatedAt, forced: true, remoteScore: stateBusinessScore(state) };
};

function uid(prefix) {
  if (globalThis.crypto?.randomUUID) return `${prefix}-${globalThis.crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function money(value) {
  return `${Number(value || 0).toLocaleString("en-US")} MMK`;
}

function productionTimestampText(item) {
  const value = item?.productionStartedAt || item?.createdAt || "";
  if (!value) return "Time မမှတ်ထားပါ";
  const timestamp = new Date(value);
  if (Number.isNaN(timestamp.getTime())) return String(value);
  return timestamp.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

function setTheme(theme) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  const toggleLabel = nextTheme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  [els.themeToggle, els.loginThemeToggle, els.cloudThemeToggle].filter(Boolean).forEach((button) => {
    button.setAttribute("aria-pressed", String(nextTheme === "dark"));
    button.setAttribute("aria-label", toggleLabel);
    button.setAttribute("title", toggleLabel);
  });
  if (els.themeToggleLabel) els.themeToggleLabel.textContent = nextTheme === "dark" ? "Light Mode" : "Dark Mode";
}

function initializeTheme() {
  setTheme(localStorage.getItem(THEME_STORAGE_KEY) || "light");
}

function toggleThemeMode() {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
}

window.toggleThemeMode = toggleThemeMode;
[els.themeToggle, els.loginThemeToggle, els.cloudThemeToggle].filter(Boolean).forEach((button) => {
  button.addEventListener("click", toggleThemeMode);
});

function initializeNavigationGroups() {
  const nav = document.querySelector("#sideNav");
  if (!nav || nav.querySelector(".nav-section-label")) return;
  [
    ['[data-nav="dashboard"]', "✨ ပင်မ"],
    ['[data-nav="stock"]', "🧰 နေ့စဉ်လုပ်ငန်း"],
    ['[data-nav="stock-inventory"]', "📚 စီမံခန့်ခွဲမှု"],
    [".sync-note", "👤 အကောင့်"],
  ].forEach(([selector, label]) => {
    const link = nav.querySelector(selector);
    if (!link) return;
    const heading = document.createElement("span");
    heading.className = "nav-section-label";
    heading.textContent = label;
    nav.insertBefore(heading, link);
  });
}

function normalizeCode(code) {
  return code.trim().toUpperCase();
}

function selectedCategory() {
  return state.categories.find((category) => category.name === els.stockCategory.value);
}

function nextProductCode(categoryName) {
  const category = state.categories.find((item) => item.name === categoryName);
  const prefix = String(category?.prefix || categoryName?.[0] || "X").toUpperCase();
  const escapedPrefix = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const codePattern = new RegExp(`^${escapedPrefix}(\\d+)$`, "i");
  const numbers = state.stock
    .map((item) => normalizeCode(item.productCode).match(codePattern)?.[1])
    .filter(Boolean);
  const width = Math.max(4, ...numbers.map((value) => value.length));
  const next = numbers.length ? Math.max(...numbers.map(Number)) + 1 : 1;
  return `${prefix}${String(next).padStart(width, "0")}`;
}

function maybeAutoProductCode(force = false) {
  if (editingStockId || !els.stockCategory.value) return;
  const current = normalizeCode(els.stockForm.productCode.value || "");
  if (force || !current || /^FS-\d+$/i.test(current) || /^FS-\d*$/i.test(current)) {
    els.stockForm.productCode.value = nextProductCode(els.stockCategory.value);
  }
}

function forceAutoProductCode() {
  if (!editingStockId && els.stockCategory.value) {
    els.stockForm.productCode.value = nextProductCode(els.stockCategory.value);
  }
}

function isMoneyBouquetCategory(categoryName) {
  const value = String(categoryName || "").trim().toLowerCase();
  return value.includes("money") || value.includes("ငွေသား");
}

function isCashInventoryItem(item) {
  return String(item?.category || "").trim() === "ငွေသား";
}

function inventoryLocationLabel(location) {
  return location === "pending" ? "ဆိုင်ထဲမရောက်သေး" : "ဆိုင်အရောင်း";
}

function isShopInventoryItem(item) {
  return item?.inventoryLocation !== "pending";
}

function isQuantityTrackedSku(item) {
  return item?.itemType === "sku" && !isCashInventoryItem(item);
}

function skuQuantityCorrection(item, requestedTotal) {
  const currentTotal = Math.max(0, Math.trunc(Number(item?.quantityTotal || 0)));
  const currentAvailable = Math.min(
    currentTotal,
    Math.max(0, Math.trunc(Number(item?.quantityAvailable || 0)))
  );
  const soldQuantity = Math.max(0, currentTotal - currentAvailable);
  const quantityTotal = Number(requestedTotal);
  if (!Number.isInteger(quantityTotal) || quantityTotal < soldQuantity) {
    return { valid: false, soldQuantity, currentTotal, currentAvailable };
  }
  return {
    valid: true,
    soldQuantity,
    quantityTotal,
    quantityAvailable: quantityTotal - soldQuantity,
  };
}

function isCashFloatVoucherItem(item, stockItems = state.stock) {
  const code = normalizeCode(item?.productCode);
  const stockItem =
    (item?.stockId && (stockItems || []).find((stock) => stock.id === item.stockId)) ||
    (stockItems || []).find((stock) => normalizeCode(stock.productCode) === code);
  return code.startsWith("MM") || isCashInventoryItem(stockItem);
}

function cashFloatVoucherItemValue(item, stockItems = state.stock) {
  if (!isCashFloatVoucherItem(item, stockItems)) return 0;
  const code = normalizeCode(item?.productCode);
  const stockItem =
    (item?.stockId && (stockItems || []).find((stock) => stock.id === item.stockId)) ||
    (stockItems || []).find((stock) => normalizeCode(stock.productCode) === code);
  const quantity = Math.max(1, Number(item?.quantity || 1));
  const unitValue = Number(
    item?.unitCost ||
    stockItem?.unitCost ||
    stockItem?.productionCost ||
    stockItem?.salePrice ||
    item?.unitPrice ||
    Number(item?.price || 0) / quantity ||
    0
  );
  return Math.max(0, unitValue) * quantity;
}

function cashFloatVoucherUsageDate(sale) {
  return normalizeDateValue(sale?.fulfillmentDate || sale?.saleDate);
}

function cashFloatVoucherValue(sale, stockItems = state.stock, asOfDate = today) {
  const usageDate = cashFloatVoucherUsageDate(sale);
  if (usageDate < CASH_FLOAT_START_DATE || usageDate > normalizeDateValue(asOfDate)) return 0;
  return (sale?.items || []).reduce((sum, item) => sum + cashFloatVoucherItemValue(item, stockItems), 0);
}

function cashFloatTotals(excludeStockId = "", excludeSaleId = "") {
  const periodMonth = normalizeDateValue(today).slice(0, 7);
  const monthlyPeriod = (state.adminCashPeriods || []).find((period) => period.month === periodMonth);
  const inActivePeriod = (dateValue) => monthlyPeriod
    ? normalizeDateValue(dateValue).slice(0, 7) === periodMonth
    : normalizeDateValue(dateValue) >= CASH_FLOAT_START_DATE;
  const allocations = (state.cashFloatAllocations || []).filter(
    (item) => inActivePeriod(item.allocationDate)
  );
  const cashBouquets = state.stock.filter(
    (item) =>
      item.id !== excludeStockId &&
      Number(item.cashValue || 0) > 0 &&
      inActivePeriod(item.productionDate)
  );
  const voucherMmUsed = state.sales
    .filter((sale) => sale.id !== excludeSaleId && inActivePeriod(cashFloatVoucherUsageDate(sale)))
    .reduce((sum, sale) => sum + cashFloatVoucherValue(sale), 0);
  const productionTransfers = (state.adminCashTransfers || []).filter(
    (item) => inActivePeriod(item.transferDate) && normalizeDateValue(item.transferDate) <= today
  );
  const transfersIn = productionTransfers
    .filter((item) => item.toAccount === "production")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const transfersOut = productionTransfers
    .filter((item) => item.fromAccount === "production")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const productionOpening = monthlyPeriod
    ? Number(adminCashTotals(periodMonth).productionOpening || 0)
    : Number(state.adminCashAccounts?.productionOpening || 0);
  const allocated = productionOpening + allocations.reduce((sum, item) => sum + Number(item.amount || 0), 0) + transfersIn;
  const bouquetUsed = cashBouquets.reduce((sum, item) => sum + Number(item.cashValue || 0), 0);
  const bouquetCashUsed = bouquetUsed + voucherMmUsed;
  const wholesaleUsed = (state.wholesaleCashPurchases || [])
    .filter((purchase) => purchase.date >= CASH_FLOAT_START_DATE && inActivePeriod(purchase.date) && purchase.date <= today)
    .reduce((sum, purchase) => sum + Number(purchase.amount), 0);
  const used = bouquetCashUsed + wholesaleUsed + transfersOut;
  const unsold = cashBouquets
    .filter((item) => item.status !== "sold")
    .reduce((sum, item) => sum + Number(item.cashValue || 0), 0);
  const sold = cashBouquets
    .filter((item) => item.status === "sold")
    .reduce((sum, item) => sum + Number(item.cashValue || 0), 0) + voucherMmUsed;
  return { allocated, used, bouquetCashUsed, available: allocated - used, unsold, sold, voucherMmUsed, transfersIn, transfersOut, productionOpening };
}

function cashFloatAvailableBalance(excludeStockId = "", excludeSaleId = "") {
  return cashFloatTotals(excludeStockId, excludeSaleId).available;
}

function moneyBouquetCashValue(denomination, noteCount) {
  const cashValue = denomination * noteCount;
  return MONEY_BOUQUET_DENOMINATIONS.includes(denomination) && Number.isSafeInteger(noteCount) && noteCount > 0 &&
    Number.isSafeInteger(cashValue) ? cashValue : 0;
}

function moneyBouquetDetails(denomination, noteCount, shape, paperColor = "") {
  denomination = Number(denomination);
  noteCount = Number(noteCount);
  const cashValue = moneyBouquetCashValue(denomination, noteCount);
  const shapeLabel = bouquetShapeLabel(shape);
  if (!cashValue || !shapeLabel) return null;
  const description = `${denomination} × ${noteCount} ${shapeLabel}`;
  const color = paperColor.trim();
  return { denomination, noteCount, shape, cashValue, description: color ? `${description} (${color})` : description };
}

function normalizeBouquetShapeName(value) {
  const name = String(value ?? "").normalize("NFC").trim().replace(/\s+/g, " ");
  return name.length <= 60 ? name : "";
}

function bouquetShapeLabel(shape) {
  if (Object.hasOwn(BOUQUET_SHAPES, shape)) return BOUQUET_SHAPES[shape];
  return typeof shape === "string" && shape.startsWith("custom:") ? normalizeBouquetShapeName(shape.slice(7)) : "";
}

function readBouquetShape(form) {
  const selection = form.bouquetShape.value;
  if (selection !== "other") return selection;
  const name = normalizeBouquetShapeName(form.customBouquetShape.value);
  if (!name) return "";
  const key = name.toLowerCase();
  const builtIn = Object.keys(BOUQUET_SHAPES).find((shape) => BOUQUET_SHAPES[shape].toLowerCase() === key);
  if (builtIn) return builtIn;
  const existing = state.customBouquetShapes.find((shape) => shape?.id === `custom:${key}`);
  return `custom:${existing?.name || name}`;
}

function rememberBouquetShape(shape) {
  if (typeof shape !== "string" || !shape.startsWith("custom:")) return;
  const name = bouquetShapeLabel(shape);
  const id = `custom:${name.toLowerCase()}`;
  if (name && !state.customBouquetShapes.some((entry) => entry?.id === id)) {
    state.customBouquetShapes.push({ id, name, createdAt: new Date().toISOString() });
  }
}

function readMoneyBouquetFields(form) {
  return moneyBouquetDetails(form.subCategory.value, form.bouquetNoteCount.value, readBouquetShape(form), form.paperColor.value);
}

function editableMoneyBouquet(item) {
  const bouquet = item?.moneyBouquet;
  return bouquet && moneyBouquetDetails(bouquet.denomination, bouquet.noteCount, bouquet.shape) ? bouquet : null;
}

function flowerBouquetDetails(flowerType, count, shape, paperColor) {
  const shapeLabel = bouquetShapeLabel(shape);
  if (!Object.hasOwn(FLOWER_BOUQUET_TYPES, flowerType) || !shapeLabel) return null;
  const unit = FLOWER_BOUQUET_TYPES[flowerType];
  const bloomCount = unit ? Number(count) : null;
  if (bloomCount !== null && (!Number.isSafeInteger(bloomCount) || bloomCount < 1)) return null;
  const color = paperColor.trim();
  const flowerBouquet = { flowerType, shape };
  if (bloomCount !== null) flowerBouquet.bloomCount = bloomCount;
  const quantityText = bloomCount === null ? "" : ` ${bloomCount} ${unit}`;
  return { flowerBouquet, description: `${flowerType}${quantityText} ${shapeLabel}${color ? ` (${color})` : ""}` };
}

function readFlowerBouquetFields(form) {
  return flowerBouquetDetails(form.subCategory.value, form.bloomCount.value, readBouquetShape(form), form.paperColor.value);
}

function flowerBouquetLayout(category) {
  if (category === CHOCOLATE_BOUQUET_CATEGORY) return "chocolate";
  return category === FLOWER_BOUQUET_CATEGORY ? "flowers" : "";
}

function giftProductKind(category) {
  if (category === DOLL_BOUQUET_CATEGORY) return "doll";
  if (category === GIFT_SET_CATEGORY) return "gift";
  return "";
}

function stockSubcategoryLabel(value) {
  return value === "မုန့်ဘူး" ? "မု့န် box" : value;
}

function giftProductDetails(kind, type, count, toyPresence, otherName, paperColor) {
  const types = kind === "doll" ? DOLL_BOUQUET_TYPES : kind === "gift" ? GIFT_SET_TYPES : [];
  if (!types.includes(type)) return null;
  const product = { kind, type };
  let description = stockSubcategoryLabel(type);
  if (type === OTHER_GIFT_PRODUCT) {
    const name = String(otherName || "").trim().replace(/\s+/g, " ");
    if (!name || name.length > 80) return null;
    product.otherName = name;
    description = name;
  }
  if (kind === "doll") {
    const quantity = Number(count);
    if (!Number.isSafeInteger(quantity) || quantity < 1) return null;
    product.quantity = quantity;
    description += ` ${quantity} ရုပ်`;
  } else if (GIFT_SET_TOY_TYPES.includes(type)) {
    if (!["included", "not-included"].includes(toyPresence)) return null;
    product.toyPresence = toyPresence;
    description += toyPresence === "included" ? " အရုပ်ပါ" : " အရုပ်မပါ";
  }
  const color = paperColor.trim();
  return { giftProduct: product, description: color ? `${description} (${color})` : description };
}

function readGiftProductFields(form, kind) {
  return giftProductDetails(kind, form.subCategory.value, form.bloomCount.value, form.giftToyPresence.value, form.giftOtherName.value, form.paperColor.value);
}

function renderGiftProductFields(form, kind) {
  const fields = form.querySelector("[data-gift-product-fields]");
  const type = form.subCategory.value;
  const showToy = kind === "gift" && GIFT_SET_TOY_TYPES.includes(type);
  const showOther = Boolean(kind) && type === OTHER_GIFT_PRODUCT;
  fields.hidden = !showToy && !showOther;
  for (const [input, visible] of [[form.giftToyPresence, showToy], [form.giftOtherName, showOther]]) {
    input.closest("label").hidden = !visible;
    input.disabled = !visible;
    input.required = visible;
    if (!visible) input.value = "";
  }
  form.giftOtherName.setCustomValidity(showOther && !form.giftOtherName.value.trim() ? "အမျိုးအစားနာမည် ထည့်ပါ" : "");
}

function bouquetAddOnUnit(type) {
  if (Object.hasOwn(FLOWER_BOUQUET_TYPES, type)) return FLOWER_BOUQUET_TYPES[type];
  return type !== OTHER_GIFT_PRODUCT && DOLL_BOUQUET_TYPES.includes(type) ? "ရုပ်" : "";
}

function bouquetAddOnDetails(type, count) {
  const quantity = Number(count);
  if (!bouquetAddOnUnit(type) || !Number.isSafeInteger(quantity) || quantity < 1) return null;
  return { type, quantity };
}

function bouquetAddOnText(addOns) {
  return (Array.isArray(addOns) ? addOns : [])
    .map((entry) => bouquetAddOnDetails(entry?.type, entry?.quantity))
    .filter(Boolean)
    .map(({ type, quantity }) => `${type} ${quantity} ${bouquetAddOnUnit(type)}`)
    .join(" + ");
}

function describeBouquetWithAddOns(description, addOns, paperColor = "") {
  const extra = bouquetAddOnText(addOns);
  if (!extra) return description;
  const colorSuffix = paperColor && description.endsWith(` (${paperColor})`) ? ` (${paperColor})` : "";
  const base = colorSuffix ? description.slice(0, -colorSuffix.length) : description;
  return `${base} + ${extra}${colorSuffix}`;
}

function stockDescriptionWithoutAddOns(item) {
  const description = String(item.description || "");
  const extra = bouquetAddOnText(item.bouquetAddOns);
  if (!extra) return description;
  const color = (item.moneyBouquet || item.flowerBouquet || item.giftProduct) && item.paperColor;
  const colorSuffix = color && description.endsWith(` (${color})`) ? ` (${color})` : "";
  const suffix = ` + ${extra}${colorSuffix}`;
  return description.endsWith(suffix) ? `${description.slice(0, -suffix.length)}${colorSuffix}` : description;
}

function readBouquetAddOnRow(row) {
  return bouquetAddOnDetails(row.querySelector("[data-bouquet-add-on-type]").value, row.querySelector("[data-bouquet-add-on-count]").value);
}

function readBouquetAddOns(form) {
  const entries = Array.from(form.querySelectorAll("[data-bouquet-add-on-row]"), readBouquetAddOnRow);
  return entries.every(Boolean) ? entries : null;
}

function renderBouquetAddOnUnit(row) {
  const type = row.querySelector("[data-bouquet-add-on-type]").value;
  const labels = { "လုံး": "လုံးရေ", "ပွင့်": "အပွင့်ရေ", "ရုပ်": "အရုပ်ရေ" };
  row.querySelector("[data-bouquet-add-on-unit]").textContent = labels[bouquetAddOnUnit(type)] || "အရေအတွက်";
}

function closeBouquetAddOnEditor(row) {
  const entry = readBouquetAddOnRow(row);
  if (!entry) {
    const type = row.querySelector("[data-bouquet-add-on-type]");
    (type.value ? row.querySelector("[data-bouquet-add-on-count]") : type).reportValidity();
    return false;
  }
  const summary = row.querySelector("[data-edit-bouquet-add-on]");
  summary.textContent = bouquetAddOnText([entry]);
  summary.setAttribute("aria-label", `${summary.textContent} ပြင်မယ်`);
  summary.hidden = false;
  row.querySelector("[data-bouquet-add-on-editor]").hidden = true;
  return true;
}

function appendBouquetAddOnRow(panel, entry) {
  const row = document.querySelector("#bouquetAddOnRowTemplate").content.firstElementChild.cloneNode(true);
  const select = row.querySelector("[data-bouquet-add-on-type]");
  const options = [...Object.keys(FLOWER_BOUQUET_TYPES), ...DOLL_BOUQUET_TYPES].filter(bouquetAddOnUnit);
  populateSelect(select, options.map((value) => ({ value, label: value })), "Add-on ရွေးပါ");
  if (entry) {
    select.value = entry.type;
    row.querySelector("[data-bouquet-add-on-count]").value = entry.quantity;
  }
  panel.querySelector("[data-bouquet-add-on-list]").append(row);
  renderBouquetAddOnUnit(row);
  if (entry) closeBouquetAddOnEditor(row);
  return select;
}

function initializeBouquetAddOns(form) {
  const panel = form.querySelector("[data-bouquet-add-ons]");
  panel.append(document.querySelector("#bouquetAddOnsTemplate").content.cloneNode(true));
  const addButton = panel.querySelector("[data-add-bouquet-add-on]");
  const finishOpenRow = () => {
    const editor = panel.querySelector("[data-bouquet-add-on-editor]:not([hidden])");
    return !editor || closeBouquetAddOnEditor(editor.closest("[data-bouquet-add-on-row]"));
  };
  addButton.addEventListener("click", () => {
    if (finishOpenRow()) appendBouquetAddOnRow(panel).focus();
  });
  panel.addEventListener("click", (event) => {
    const row = event.target.closest("[data-bouquet-add-on-row]");
    if (!row) return;
    if (event.target.closest("[data-remove-bouquet-add-on]")) {
      row.remove();
      addButton.focus();
    } else if (event.target.closest("[data-confirm-bouquet-add-on]")) {
      if (closeBouquetAddOnEditor(row)) row.querySelector("[data-edit-bouquet-add-on]").focus();
    } else if (event.target.closest("[data-edit-bouquet-add-on]") && finishOpenRow()) {
      row.querySelector("[data-edit-bouquet-add-on]").hidden = true;
      row.querySelector("[data-bouquet-add-on-editor]").hidden = false;
      row.querySelector("[data-bouquet-add-on-type]").focus();
    }
  });
  panel.addEventListener("change", (event) => {
    if (event.target.matches("[data-bouquet-add-on-type]")) renderBouquetAddOnUnit(event.target.closest("[data-bouquet-add-on-row]"));
  });
  panel.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || !event.target.matches("[data-bouquet-add-on-count]")) return;
    event.preventDefault();
    const row = event.target.closest("[data-bouquet-add-on-row]");
    if (closeBouquetAddOnEditor(row)) row.querySelector("[data-edit-bouquet-add-on]").focus();
  });
  form.addEventListener("reset", () => loadBouquetAddOns(form, []));
}

function loadBouquetAddOns(form, savedEntries) {
  const panel = form.querySelector("[data-bouquet-add-ons]");
  panel.querySelector("[data-bouquet-add-on-list]").replaceChildren();
  for (const entry of Array.isArray(savedEntries) ? savedEntries : []) {
    const normalized = bouquetAddOnDetails(entry?.type, entry?.quantity);
    if (normalized) appendBouquetAddOnRow(panel, normalized);
  }
}

function renderBouquetShapeOptions(form, selection = form.bouquetShape.value) {
  const select = form.bouquetShape;
  const isStockEntry = form === els.stockForm;
  select.replaceChildren(new Option("ပုံစံရွေးပါ", "", !isStockEntry, !isStockEntry));
  for (const [value, label] of Object.entries(BOUQUET_SHAPES)) {
    const isDefault = isStockEntry && value === "upright";
    select.add(new Option(label, value, isDefault, isDefault));
  }
  const customOptions = new Map();
  for (const entry of state.customBouquetShapes) {
    const name = normalizeBouquetShapeName(entry?.name);
    if (name) customOptions.set(name.toLowerCase(), name);
  }
  // Keep a saved selection editable even if its name is not yet in the shared list.
  if (selection.startsWith("custom:")) {
    const name = bouquetShapeLabel(selection);
    if (name) customOptions.set(name.toLowerCase(), name);
  }
  for (const name of customOptions.values()) select.add(new Option(name, `custom:${name}`));
  select.add(new Option("အခြား", "other"));
  if (selection || !isStockEntry) select.value = selection;
}

function initializeMoneyBouquetFields(form, render) {
  const fields = form.querySelector("[data-money-bouquet-fields]");
  fields.append(document.querySelector("#moneyBouquetFieldsTemplate").content.cloneNode(true));
  if (form === els.stockForm) form.bouquetNoteCount.id = "stockBouquetNoteCount";
  renderBouquetShapeOptions(form);
  form.bouquetNoteCount.addEventListener("input", render);
  form.subCategory.addEventListener("change", render);
  form.paperColor.addEventListener("input", render);
  form.bloomCount.addEventListener("input", render);
  form.bouquetShape.addEventListener("change", render);
  form.customBouquetShape.addEventListener("input", render);
  form.querySelector("[data-gift-product-fields]").append(document.querySelector("#giftProductFieldsTemplate").content.cloneNode(true));
  form.giftToyPresence.addEventListener("change", render);
  form.giftOtherName.addEventListener("input", render);
}

function renderStockPaperColorRequirement(form, isFloral) {
  const required = isFloral && form.category.value !== GIFT_SET_CATEGORY;
  form.paperColor.required = required;
  form.querySelector("[data-paper-color-required]").hidden = !required;
}

function renderStockBouquetFields(form, moneyEnabled, flowersEnabled, giftKind = "") {
  const fields = form.querySelector("[data-money-bouquet-fields]");
  const hasShape = moneyEnabled || flowersEnabled;
  const structured = hasShape || Boolean(giftKind);
  fields.hidden = !moneyEnabled && (form === els.stockForm || !flowersEnabled);
  form.bouquetNoteCount.closest("label").hidden = !moneyEnabled;
  form.bouquetNoteCount.disabled = !moneyEnabled;
  form.bouquetNoteCount.required = moneyEnabled;
  form.bouquetShape.closest("label").hidden = !hasShape;
  form.bouquetShape.disabled = !hasShape;
  form.bouquetShape.required = hasShape;
  const customShape = hasShape && form.bouquetShape.value === "other";
  form.customBouquetShape.closest("label").hidden = !customShape;
  form.customBouquetShape.disabled = !customShape;
  form.customBouquetShape.required = customShape;
  form.customBouquetShape.setCustomValidity(customShape && !normalizeBouquetShapeName(form.customBouquetShape.value) ? "ပုံစံအသစ်နာမည် ထည့်ပါ" : "");
  const unit = flowersEnabled ? FLOWER_BOUQUET_TYPES[form.subCategory.value] : "";
  const needsBloomCount = Boolean(unit) || giftKind === "doll";
  const countField = form.querySelector("[data-flower-bloom-count]");
  countField.hidden = !needsBloomCount;
  countField.querySelector("[data-flower-count-label]").textContent = giftKind === "doll" ? "အရုပ်ရေ" : unit === "လုံး" ? "ချောကလက် လုံးရေ" : "အပွင့်အရေအတွက်";
  form.bloomCount.disabled = !needsBloomCount;
  form.bloomCount.required = needsBloomCount;
  if ((flowersEnabled || giftKind) && !needsBloomCount) form.bloomCount.value = "";
  renderGiftProductFields(form, giftKind);

  form.subCategory.required = structured;
  form.querySelector("[data-stock-description-field]").hidden = structured;
  form.description.required = !structured;
  form.paperColor.setCustomValidity(structured && form.paperColor.required && !form.paperColor.value.trim() ? "စက္ကူအရောင် ထည့်ပါ" : "");
  if (!structured && form.description.readOnly) form.description.value = "";
  form.description.readOnly = structured;
  const moneyDetails = moneyEnabled ? readMoneyBouquetFields(form) : null;
  const flowerDetails = flowersEnabled ? readFlowerBouquetFields(form) : null;
  const details = flowerDetails ?? (giftKind ? readGiftProductFields(form, giftKind) : null);
  if (structured) form.description.value = moneyDetails?.description ?? details?.description ?? "";

  const flowerPreview = form.querySelector("[data-flower-bouquet-preview]");
  flowerPreview.hidden = !details;
  flowerPreview.textContent = details?.description || "";
  const isCashOutput = form.cashValue.matches("output");
  if (!isCashOutput) form.cashValue.readOnly = moneyEnabled;
  fields.querySelector("[data-money-bouquet-preview]").hidden = !moneyDetails;
  if (!moneyEnabled) return;
  const cashValue = moneyBouquetCashValue(Number(form.subCategory.value), Number(form.bouquetNoteCount.value));
  form.cashValue.value = isCashOutput ? (cashValue ? money(cashValue) : "—") : cashValue || "";
  fields.querySelector("[data-money-bouquet-preview]").textContent = moneyDetails?.description || "";
}

function wholesaleCashTotal(perUnit, quantity) {
  const total = perUnit * quantity;
  return Number.isSafeInteger(perUnit) && perUnit >= 0 &&
    Number.isSafeInteger(quantity) && quantity > 0 && Number.isSafeInteger(total)
    ? total
    : null;
}

function renderWholesaleCashTotal(form) {
  const total = wholesaleCashTotal(Number(form.wholesaleCashPerUnit.value), Number(form.quantity.value));
  form.wholesaleCashTotal.value = total === null ? "—" : money(total);
}

function renderStockCashValueField() {
  const form = els.stockForm;
  const isSku = els.stockMode.value === "sku";
  const categoryFields = form.querySelector("[data-stock-category-fields]");
  categoryFields.hidden = !form.category.value;
  categoryFields.disabled = categoryFields.hidden;
  renderStockPaperColorRequirement(form, !isSku);
  const isAfterStart = normalizeDateValue(form.productionDate.value) >= CASH_FLOAT_START_DATE;
  const isCashBouquet =
    (els.stockMode.value || "floral") === "floral" && isMoneyBouquetCategory(form.category.value);
  const flowerLayout = !isSku ? flowerBouquetLayout(form.category.value) : "";
  const giftKind = els.stockMode.value !== "sku" ? giftProductKind(form.category.value) : "";
  layoutStockFields(form, isSku ? "sku" : isCashBouquet ? "money" : flowerLayout || giftKind);
  els.stockCashValueField.hidden = !isCashBouquet;
  const wholesaleCashInput = form.wholesaleCashPerUnit;
  if (wholesaleCashInput) {
    const showWholesaleCash = isSku && !productionBatchStock && form.category.value.trim() === "လက်ကား";
    wholesaleCashInput.closest("label").hidden = !showWholesaleCash;
    wholesaleCashInput.disabled = !showWholesaleCash;
    if (!showWholesaleCash) wholesaleCashInput.value = "";
    renderWholesaleCashTotal(form);
  }
  renderStockBouquetFields(form, isCashBouquet, Boolean(flowerLayout), giftKind);
  if (!isCashBouquet) form.cashValue.value = "";
  els.stockCashFloatHint.textContent = isAfterStart
    ? `Production Cash Float လက်ကျန် ${money(cashFloatAvailableBalance())}`
    : `${CASH_FLOAT_START_DATE} မတိုင်ခင် Stock ဖြစ်သောကြောင့် Cash Float လက်ကျန်မှ မနုတ်ပါ`;
}

function layoutStockFields(form, kind) {
  const previousKind = form.dataset.bouquetLayout || "";
  if (previousKind === kind) return;
  form.dataset.bouquetLayout = kind;
  const moneyFields = form.querySelector("[data-money-bouquet-fields]");
  const flowerFields = form.querySelector("[data-stock-flower-fields]");
  const skuFields = form.querySelector("[data-stock-sku-fields]");
  const addOnPanel = form.querySelector("[data-bouquet-add-ons]");
  const skuFieldNames = ["description", "quantity", "unitCost", "salePrice", "inventoryLocation"];
  skuFields.hidden = kind !== "sku";
  flowerFields.hidden = !kind || kind === "money" || kind === "sku";
  const shapeField = form.bouquetShape.closest("label");
  const customShapeField = form.customBouquetShape.closest("label");
  const moneyPreview = moneyFields.querySelector("[data-money-bouquet-preview]");
  moneyPreview.before(shapeField, customShapeField);
  const fieldsToRestore = ["subCategory", "paperColor", "cashValue"];
  if (previousKind === "sku") fieldsToRestore.push(...skuFieldNames);
  for (const name of fieldsToRestore) {
    form.querySelector(`[data-stock-field-home="${name}"]`).after(form.elements.namedItem(name).closest("label"));
  }
  if (kind === "sku") {
    skuFields.append(...["subCategory", ...skuFieldNames].map((name) => form.elements.namedItem(name).closest("label")));
    form.querySelector("[data-stock-add-on-home]").after(addOnPanel);
  } else if (kind === "money") {
    moneyFields.prepend(form.subCategory.closest("label"));
    moneyPreview.before(form.paperColor.closest("label"), customShapeField, els.stockCashValueField);
    moneyFields.append(addOnPanel);
  } else if (kind) {
    flowerFields.prepend(form.subCategory.closest("label"));
    flowerFields.querySelector("[data-flower-bouquet-preview]").before(shapeField, form.paperColor.closest("label"), customShapeField);
    flowerFields.append(addOnPanel);
  } else {
    form.querySelector("[data-stock-add-on-home]").after(addOnPanel);
  }
}

function renderEditStockCashValueField() {
  const form = els.stockEditForm;
  const item = state.stock.find((stockItem) => stockItem.id === editingStockId);
  renderStockPaperColorRequirement(form, item?.itemType !== "sku");
  const isCashBouquet =
    item?.itemType !== "sku" &&
    isMoneyBouquetCategory(form.category.value);
  const isAfterStart = normalizeDateValue(form.productionDate.value) >= CASH_FLOAT_START_DATE;
  els.editStockCashValueField.hidden = !isCashBouquet;
  form.cashValue.required = isCashBouquet;
  const isFlowerBouquet = Boolean(item?.flowerBouquet && flowerBouquetLayout(form.category.value));
  const giftKind = item?.giftProduct ? giftProductKind(form.category.value) : "";
  renderStockBouquetFields(form, isCashBouquet && Boolean(editableMoneyBouquet(item)), isFlowerBouquet, giftKind);
  if (!isCashBouquet) form.cashValue.value = "";
  els.editStockCashFloatHint.textContent = isAfterStart
    ? `ပြင်ဆင်ပြီးနောက် Production Cash Float လက်ကျန် ${money(cashFloatAvailableBalance(editingStockId))}`
    : `${CASH_FLOAT_START_DATE} မတိုင်ခင် Stock ဖြစ်သောကြောင့် Cash Float လက်ကျန်မှ မနုတ်ပါ`;
}

function renderStockEntryMode() {
  const mode = els.stockMode.value || "floral";
  document.querySelectorAll("[data-stock-entry-mode]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.stockEntryMode === mode);
  });
  document.querySelectorAll("[data-stock-mode]").forEach((node) => {
    node.hidden = !node.dataset.stockMode.split(/\s+/).includes(mode);
  });

  const form = els.stockForm;
  form.querySelector("[data-bouquet-add-ons]").disabled = mode !== "floral";
  form.florist.required = mode === "floral";
  form.quantity.required = mode === "sku";
  els.stockDateLabel.innerHTML = `${mode === "sku" && !productionBatchStock ? "ဝယ်ယူသည့်ရက်" : "ထုတ်လုပ်သည့်ရက်"} <span class="req">*</span>`;
  form.productCode.placeholder = mode === "sku" ? "BB-001 / DOLL-01" : "FS-0001";
  if (mode === "sku") form.productCode.setAttribute("list", "stockSkuOptions");
  else form.productCode.removeAttribute("list");
  form.description.placeholder =
    mode === "sku" ? "ဥပမာ - Mini Blind Box" : "ဥပမာ - နှင်းဆီပန်းစည်း အနီရောင် အလတ်စား";
  if (mode === "sku" && !form.quantity.value) form.quantity.value = "1";
  if (mode === "floral") maybeAutoProductCode();
  if (mode !== "sku") showSkuRestockHint(null);
  renderStockCashValueField();
}

function existingSkuForCode(code = els.stockForm.productCode.value) {
  const normalizedCode = normalizeCode(code || "");
  if (!normalizedCode) return null;
  return state.stock.find((item) => item.itemType === "sku" && normalizeCode(item.productCode || "") === normalizedCode) || null;
}

function showSkuRestockHint(item) {
  if (!els.stockSkuRestockHint) return;
  els.stockSkuRestockHint.hidden = !item;
  els.stockSkuRestockHint.innerHTML = item
    ? isCashInventoryItem(item)
      ? `<strong>${escapeHtml(item.productCode)} ငွေသား denomination</strong><span>${escapeHtml(item.description || "-")} · Non-stock / အရေအတွက်မကန့်သတ်ပါ</span><b>Voucher ထဲမှာ သုံးမည့်အရေအတွက်ကိုသာ ထည့်ပါ။</b>`
      : `<strong>${escapeHtml(item.productCode)} ရှိပြီးသား SKU တွေ့ပါပြီ</strong><span>${escapeHtml(item.description || "-")} · လက်ကျန် ${escapeHtml(item.quantityAvailable || 0)} ခု · ယခင်ဝယ်ဈေး ${money(Math.round(item.latestPurchaseUnitCost ?? stockUnitCost(item)))}</span><b>အသစ်ဝင်တဲ့ အရေအတွက်နဲ့ ယခုတစ်ခေါက် ဝယ်ဈေးကို ထည့်ပါ။</b>`
    : "";
}

function autofillExistingSku() {
  if (productionBatchStock) return;
  if ((els.stockMode.value || "floral") !== "sku") return;
  const item = existingSkuForCode();
  showSkuRestockHint(item);
  if (!item) return;

  const form = els.stockForm;
  form.productCode.value = item.productCode || "";
  form.category.value = item.category || "";
  renderSubcategories();
  form.subCategory.value = item.subCategory || "";
  form.description.value = item.description || "";
  const isCashDenomination = isCashInventoryItem(item);
  form.unitCost.value = isCashDenomination ? Number(item.unitCost ?? item.productionCost ?? 0) || "" : "";
  form.salePrice.value = Number(item.salePrice || 0) || "";
  if (!form.quantity.value) form.quantity.value = "1";
  els.stockStatus.textContent = isCashDenomination
    ? `${item.productCode} ငွေသား denomination — Stock quantity မတွက်ပါ`
    : `${item.productCode} ရှိပြီးသား SKU — အရေအတွက်နဲ့ ယခုဝယ်ဈေး ထည့်ပါ`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function voucherPopupButton(sale, fallback = "-") {
  const voucherNumber = sale?.voucherNumber || fallback;
  if (!sale?.id) return `<strong>${escapeHtml(voucherNumber)}</strong>`;
  return `<button class="text-button voucher-popup-link" type="button" data-view-voucher="${escapeHtml(sale.id)}" aria-label="${escapeHtml(voucherNumber)} Voucher အကျဉ်းချုပ်ကြည့်ရန်" title="Voucher အကျဉ်းချုပ်ကြည့်ရန်">${escapeHtml(voucherNumber)}</button>`;
}

function voucherPopupButtonByNumber(voucherNumber, fallback = "-") {
  const normalizedNumber = String(voucherNumber || "").trim().toLowerCase();
  const sale = state.sales.find((item) => String(item.voucherNumber || "").trim().toLowerCase() === normalizedNumber);
  return sale ? voucherPopupButton(sale, fallback) : `<strong>${escapeHtml(voucherNumber || fallback)}</strong>`;
}

function lucideMarkup(name, className = "") {
  return `<i data-lucide="${escapeHtml(name)}"${className ? ` class="${escapeHtml(className)}"` : ""} aria-hidden="true"></i>`;
}

function setButtonIconLabel(button, icon, label) {
  if (!button) return;
  button.innerHTML = `${lucideMarkup(icon)} ${escapeHtml(label)}`;
}

let lucideRefreshQueued = false;

function refreshLucideIcons() {
  if (!window.lucide?.createIcons || lucideRefreshQueued) return;
  lucideRefreshQueued = true;
  window.requestAnimationFrame(() => {
    lucideRefreshQueued = false;
    window.lucide.createIcons();
  });
}

function initializeLucideIcons() {
  refreshLucideIcons();
  const observer = new MutationObserver((mutations) => {
    const hasPendingIcon = mutations.some((mutation) =>
      Array.from(mutation.addedNodes).some(
        (node) =>
          node.nodeType === Node.ELEMENT_NODE &&
          (node.matches?.("i[data-lucide]") || node.querySelector?.("i[data-lucide]"))
      )
    );
    if (hasPendingIcon) refreshLucideIcons();
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

function byDateDesc(a, b, key) {
  return String(b[key] || "").localeCompare(String(a[key] || ""));
}

function currentStaff() {
  if (staffSessionEnabled) return cloudStaff;
  const staffById = state.staff.find((staff) => staff.id === state.currentStaffId);
  if (staffById) return staffById;
  const session = loadDeviceSession();
  const staffByName = session.staffName
    ? state.staff.find((staff) => String(staff.name || "").trim().toLowerCase() === session.staffName.trim().toLowerCase())
    : null;
  if (!staffByName) return undefined;
  state.currentStaffId = staffByName.id;
  saveDeviceSession(staffByName);
  return staffByName;
}

function roleHasPermission(role, permission) {
  return rolePermissions[role]?.includes(permission);
}

function hasPermission(permission) {
  const staff = currentStaff();
  if (!staff) return false;
  if (staff.role !== "admin" && Array.isArray(staff.pageAccess)) {
    if (permission === "home") return true;
    if (["settings", "purchase"].includes(permission)) return false;
    if (permission === "inventory") return ["stock-inventory", "shop-inventory", "stock-audit"].some((view) => staff.pageAccess.includes(view));
    if (permission === "finance-details") return staff.pageAccess.includes("finance") && staff.role === "accountant";
    if (["finance-full", "profit"].includes(permission)) return staff.pageAccess.includes("finance") && staff.role !== "accountant";
    return staff.pageAccess.includes(permission);
  }
  if (
    String(staff.name || "").trim().toLowerCase() === "accountant" &&
    ["finance", "finance-details"].includes(permission)
  ) return true;
  return roleHasPermission(staff.role, permission);
}

function isSaleAccess() {
  return ["cashier", "cashier_expense", "accountant"].includes(currentStaff()?.role);
}

function requestedView() {
  return (location.hash || "#home").replace("#", "") || "home";
}

function inventoryMenuView(view) {
  if (view === "inventory") return "shop-inventory";
  return view;
}

function permissionForView(view) {
  if (Array.isArray(currentStaff()?.pageAccess) && currentStaff()?.role !== "admin") return view;
  if (view === "stock-audit") return "inventory";
  return ["stock-inventory", "shop-inventory"].includes(view) ? "inventory" : view;
}

function canOpenView(view) {
  if (view === "production" && !productionOrdersEnabled) return false;
  return hasPermission(permissionForView(view));
}

function firstAllowedView() {
  const staff = currentStaff();
  return rolePermissions[staff?.role]?.includes("home") ? "home" : inventoryMenuView(rolePermissions[staff?.role]?.[0] || "dashboard");
}

function showView(nextView = requestedView(), { render = true } = {}) {
  // Keep the requested URL until staff permissions are available.
  if (!currentStaff()) return;
  const requestedMenuView = inventoryMenuView(nextView);
  const view = canOpenView(requestedMenuView) ? requestedMenuView : firstAllowedView();
  if (view !== "stock" && activeRenderView === "stock" && productionBatchStock) cancelProductionCodeEntry();
  const purchaseDialog = document.querySelector("#purchaseDetails");
  if (view !== "purchase" && purchaseDialog?.open) purchaseDialog.close();
  const sectionView = ["stock-inventory", "shop-inventory"].includes(view) ? "inventory" : view;
  if (view === "vouchers" && activeRenderView !== view) {
    els.voucherHistoryDate.value = yangonCalendarDate();
  }
  if (sectionView === "inventory" && els.inventoryLocationFilter) {
    els.inventoryLocationFilter.value = view === "stock-inventory" ? "pending" : "shop";
    if (els.inventoryTitle) els.inventoryTitle.textContent = view === "stock-inventory" ? "Stock Inventory" : "Shop Inventory";
  }
  document.querySelectorAll("[data-view]").forEach((section) => {
    section.classList.toggle("is-active", section.dataset.view === sectionView);
  });
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.nav === view);
  });
  const currentViewTitle = document.querySelector("#currentViewTitle");
  if (currentViewTitle) {
    const activeLabel = document.querySelector(`[data-nav="${view}"] .nav-label strong`);
    const fallbackTitles = {
      home: "Home",
      sticker: "Sticker Print",
      production: "Production",
    };
    currentViewTitle.textContent = activeLabel?.textContent?.trim() || fallbackTitles[view] || "B3 Floral EBS";
  }
  if (els.appBackButton) {
    const lockedToProduction = currentStaff()?.role === "production";
    const atHomeRoot = view === "home" && (!activeHomeGroup || lockedToProduction);
    els.appBackButton.disabled = atHomeRoot;
    els.appBackButton.setAttribute("aria-disabled", String(atHomeRoot));
  }
  els.appHomeButton?.classList.toggle("is-active", view === "home" && (!activeHomeGroup ||
    currentStaff()?.role === "production"));
  if (location.hash !== `#${view}`) {
    history.replaceState(null, "", `#${view}`);
  }
  if (pageDataEnabled && activeRenderView === "vouchers" && view !== "vouchers") {
    voucherPageRequest?.controller.abort();
    voucherPageRequest = null;
    clearTimeout(voucherPageSearchTimer);
  }
  activeRenderView = view;
  if (render) {
    renderDropdowns();
    renderActiveView();
  }
}

function goToView(view) {
  location.hash = `#${view}`;
  showView(view);
}

function newProductionOrderCount() {
  if (!productionOrdersEnabled) return 0;
  return state.productionOrders.filter((order) => (order.status || "new") === "new").length;
}

function pendingProductionOrderCount() {
  if (!productionOrdersEnabled) return 0;
  return (state.productionOrders || []).filter((order) => order.status !== "done").length;
}

function productionDueDate(order) {
  const date = normalizeDateValue(order.fulfillmentDate || order.orderDate || order.saleDate, "undated");
  return date === "undated" ? "" : date;
}

function yangonCalendarDate(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Yangon" }).format(now);
}

function productionDueGroup(order, date) {
  if (order.status === "done") return "done";
  const dueDate = productionDueDate(order);
  if (!dueDate) return "undated";
  if (dueDate < date) return "overdue";
  return dueDate === date ? "today" : "upcoming";
}

function productionOrderCounts(date) {
  const counts = { open: 0, overdue: 0, done: 0 };
  for (const order of state.productionOrders) {
    const group = productionDueGroup(order, date);
    if (group === "done") counts.done += 1;
    else counts.open += 1;
    if (group === "overdue") counts.overdue += 1;
  }
  return counts;
}

function todayFulfillmentDueCount() {
  return state.sales.filter(
    (sale) =>
      (sale.fulfillmentStatus || "pending") !== "delivered" &&
      fulfillmentDueDate(sale) === today
  ).length;
}

function fulfillmentAttentionCount() {
  return state.sales.filter(
    (sale) =>
      (sale.fulfillmentStatus || "pending") !== "delivered" &&
      fulfillmentDueDate(sale) <= today
  ).length;
}

function thadingyutPendingCount() {
  return state.sales.filter(
    (sale) =>
      fulfillmentDueDate(sale) === THADINGYUT_ORDER_DATE &&
      !isThadingyutOrderComplete(sale)
  ).length;
}

function thadingyutProductionOrders(sale) {
  const voucherNumber = String(sale?.voucherNumber || "").trim().toLowerCase();
  if (!voucherNumber) return [];
  return (state.productionOrders || []).filter(
    (order) => String(order.voucherNumber || "").trim().toLowerCase() === voucherNumber
  );
}

function isThadingyutOrderComplete(sale) {
  const productionOrders = thadingyutProductionOrders(sale);
  return productionOrders.length > 0 && productionOrders.every((order) => order.status === "done");
}

function pendingCodeItemsForSale(sale) {
  return (sale.items || []).filter((item) => saleItemRequiresCode(item) && !item.productCode);
}

function productionOrderForSaleItem(item, voucherNumber = els.saleForm?.voucherNumber?.value || "", saleId = editingSaleId, orders = state.productionOrders) {
  if (!item?.id) return null;
  const normalizedVoucher = String(voucherNumber || "").trim().toLowerCase();
  return (orders || []).find((order) => {
    if (order.sourceSaleItemId === item.id || order.linkedSaleItemId === item.id) return true;
    const sameSale = saleId && (order.sourceSaleId === saleId || order.linkedSaleId === saleId);
    const sameVoucher = normalizedVoucher && String(order.voucherNumber || "").trim().toLowerCase() === normalizedVoucher;
    return (sameSale || sameVoucher) && (order.items || []).some((orderItem) => orderItem.id === item.id);
  }) || null;
}

function productionOrderBadge(order) {
  return `<span class="production-job-linked">
    <strong>Production တင်ပြီး</strong>
    <small>${escapeHtml(productionJobNumber(order))} · ${escapeHtml(productionOrderStatusLabel(order.status))}</small>
  </span>`;
}

function codeCheckAttentionCount() {
  return state.sales.reduce((sum, sale) => sum + pendingCodeItemsForSale(sale).length, 0);
}

function receivablesAttentionCount() {
  return state.sales.filter((sale) => saleBalance(sale) > 0).length;
}

function saleStepIndex(step = activeSaleStep) {
  return Math.max(0, saleStepOrder.indexOf(step));
}

function updateSaleStepNav() {
  const index = saleStepIndex();
  if (els.saleStepBackButton) {
    els.saleStepBackButton.disabled = index === 0;
  }
  if (els.saleStepNextButton) {
    els.saleStepNextButton.disabled = index >= saleStepOrder.length - 1;
  }
}

function moveSaleStep(direction) {
  const nextIndex = saleStepIndex() + direction;
  if (nextIndex < 0 || nextIndex >= saleStepOrder.length) return;
  setSaleStep(saleStepOrder[nextIndex], { scroll: true });
}

function renderNavBadges() {
  const productionCount = newProductionOrderCount();
  document.querySelectorAll('[data-nav-badge="production"]').forEach((badge) => {
    badge.textContent = productionCount;
    badge.hidden = productionCount <= 0;
  });

  const fulfillmentCount = fulfillmentAttentionCount();
  document.querySelectorAll('[data-nav-badge="fulfillment"]').forEach((badge) => {
    badge.textContent = fulfillmentCount;
    badge.hidden = fulfillmentCount <= 0;
  });

  const thadingyutCount = thadingyutPendingCount();
  document.querySelectorAll('[data-nav-badge="thadingyut"]').forEach((badge) => {
    badge.textContent = thadingyutCount;
    badge.hidden = thadingyutCount <= 0;
  });

  const codeCheckCount = codeCheckAttentionCount();
  document.querySelectorAll('[data-nav-badge="codecheck"]').forEach((badge) => {
    badge.textContent = codeCheckCount;
    badge.hidden = codeCheckCount <= 0;
  });

  const receivablesCount = receivablesAttentionCount();
  document.querySelectorAll('[data-nav-badge="receivables"]').forEach((badge) => {
    badge.textContent = receivablesCount;
    badge.hidden = receivablesCount <= 0;
  });
}

function setSaleStep(step, options = {}) {
  if (!saleStepOrder.includes(step)) return;
  activeSaleStep = step;
  document.querySelectorAll("[data-sale-step]").forEach((button) => {
    const isActive = button.dataset.saleStep === step;
    button.classList.toggle("is-active", isActive);
    if (isActive) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  document.querySelectorAll("[data-step-panel]").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.stepPanel === step);
  });
  updateSaleStepNav();
  if (options.scroll) {
    document.querySelector(`[data-step-panel="${step}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

window.setSaleStep = setSaleStep;

function clearFieldErrors() {
  document.querySelectorAll(".field-error").forEach((field) => field.classList.remove("field-error"));
}

function requireField(control, label, step) {
  if (control?.value) return true;
  clearFieldErrors();
  setSaleStep(step);
  control.classList.add("field-error");
  control.focus();
  els.saleStatus.textContent = `${label} ထည့်ပါ`;
  showSaleNotice("warning", "လိုအပ်ချက်ရှိနေပါတယ်", `${label} ထည့်ပေးပါ`, [
    step === "info" ? "Step 1 - Voucher Info ကိုစစ်ပါ" : "Step 3 - Payment ကိုစစ်ပါ",
  ]);
  return false;
}

function validateSaleRequiredFields() {
  const form = els.saleForm;
  form.voucherNumber.value = form.voucherNumber.value.trim();
  renderSalePerson();
  return (
    requireField(form.saleDate, "Sale Date", "info") &&
    requireField(form.voucherNumber, "Voucher Number", "info") &&
    requireField(form.salePerson, "Sale Person", "info") &&
    requireField(els.paymentDate, "Payment Date", "payment") &&
    requireField(els.salePaymentType, "Payment Type", "payment")
  );
}

function currentPaymentInput() {
  const amount = Number(els.receivedAmount.value || 0);
  if (!amount) return null;
  return {
    id: uid("payment"),
    paymentDate: els.paymentDate.value || today,
    paymentType: els.salePaymentType.value || "Cash",
    amount,
  };
}

function pendingSalePayments({ includeCurrent = false } = {}) {
  const payments = salePaymentDraft.map((payment) => ({ ...payment, amount: Number(payment.amount || 0) }));
  const current = includeCurrent ? currentPaymentInput() : null;
  if (current) payments.push(current);
  return payments;
}

function pendingSalePaymentTotal({ includeCurrent = false } = {}) {
  return pendingSalePayments({ includeCurrent }).reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
}

function renderSalePaymentLines() {
  setSaleCashExactFeedback();
  if (!els.salePaymentLineList) return;
  const current = currentPaymentInput();
  const rows = salePaymentDraft
    .map(
      (payment, index) => `
        <div class="payment-line-row">
          <span>${index + 1}</span>
          <strong>${escapeHtml(payment.paymentType)}</strong>
          <small>${escapeHtml(payment.paymentDate)}</small>
          <b>${money(payment.amount)}</b>
          <button class="icon-button danger" type="button" data-remove-sale-payment-line="${payment.id}" title="Remove payment line">${lucideMarkup("trash-2")}</button>
        </div>
      `
    )
    .join("");

  const currentHint = current
    ? `<div class="payment-line-row current-line">
        <span>+</span>
        <strong>${escapeHtml(current.paymentType)}</strong>
        <small>${escapeHtml(current.paymentDate)}</small>
        <b>${money(current.amount)}</b>
      </div>`
    : "";

  els.salePaymentLineList.innerHTML = rows + currentHint;
  els.salePaymentLineList.hidden = !(rows || currentHint);
}

function isInPeriod(date) {
  if (reportMode === "month") return date?.slice(0, 7) === els.summaryMonth.value;
  return date === els.summaryDate.value;
}

function activeStaff() {
  return state.staff.filter((staff) => !staff.removed);
}

function productionStaff() {
  return activeStaff().filter((staff) => staff.role === "production");
}

function stockFloristOptions() {
  return stockFloristNames.map((name) => ({ value: name, label: name }));
}

function salesStaff() {
  return activeStaff().filter((staff) => ["cashier", "cashier_expense", "accountant", "admin"].includes(staff.role));
}

function activeSalePersons() {
  return (state.salePersons || []).filter((person) => !person.removed);
}

function staffSalePersonMode(staff) {
  if (staff?.salePersonMode === "login" || staff?.salePersonMode === "choose") return staff.salePersonMode;
  const sharedAccount = staff?.id === "staff-sale-team" ||
    ["sale team", "shop sale"].includes(String(staff?.name || "").trim().toLowerCase());
  return ["cashier", "cashier_expense"].includes(staff?.role) && !sharedAccount ? "login" : "choose";
}

function populateSelect(select, options, placeholder = "") {
  select.innerHTML = [
    placeholder ? `<option value="">${escapeHtml(placeholder)}</option>` : "",
    ...options.map((option) => `<option value="${escapeHtml(option.value)}">${escapeHtml(option.label)}</option>`),
  ].join("");
}

function renderSalePerson(selectedName = els.salePerson.value) {
  const staff = currentStaff();
  const draft = activeSaleDraftId && state.saleDrafts.find((item) => item.id === activeSaleDraftId);
  const sale = editingSaleId && state.sales.find((item) => item.id === editingSaleId);
  const savedName = draft?.salePerson || sale?.salePerson || "";
  if (staffSalePersonMode(staff) === "login") {
    const name = savedName || staff.name;
    populateSelect(els.salePerson, [{ value: name, label: name }]);
    els.salePerson.disabled = true;
    return;
  }

  const names = new Set(activeSalePersons().map((person) => person.name));
  if (savedName) names.add(savedName);
  populateSelect(els.salePerson, [...names].map((name) => ({ value: name, label: name })), "Choose sale person");
  els.salePerson.disabled = false;
  els.salePerson.value = names.has(selectedName) ? selectedName : "";
}

function renderLogin() {
  const select = els.loginStaff;
  const currentOptions = Array.from(select.options);
  const nextOptions = (staffSessionEnabled ? staffLoginDirectory : activeStaff()).map((staff) => ({ value: staff.id, label: `${staff.name} (${roleLabels[staff.role]})` }));
  const unchanged = currentOptions.length === nextOptions.length &&
    nextOptions.every(({ value, label }, index) => currentOptions[index].value === value && currentOptions[index].text === label);
  if (!staffUsernameLogin && !unchanged) {
    const selectedStaffId = select.value;
    populateSelect(select, nextOptions);
    if (selectedStaffId && nextOptions.some((option) => option.value === selectedStaffId)) {
      select.value = selectedStaffId;
    } else if (currentOptions.length) {
      select.value = "";
      els.loginPassword.value = "";
      els.loginStatus.textContent = "Staff account ပြန်ရွေးပါ";
    }
  }

  const loggedIn = Boolean(currentStaff());
  els.loginScreen.hidden = loggedIn;
  document.body.classList.toggle("is-locked", !loggedIn);
}

function renderPermissions() {
  const staff = currentStaff();
  if (!staff) return;

  els.currentStaffName.textContent = staff.name;
  els.currentStaffRole.textContent = roleLabels[staff.role] || staff.role;

  document.querySelectorAll("[data-permission]").forEach((section) => {
    const permission = section.dataset.view === "stock-audit" ? permissionForView("stock-audit") : section.dataset.permission;
    section.classList.toggle("is-denied", !hasPermission(permission));
  });

  document.querySelectorAll("[data-dashboard-permission]").forEach((node) => {
    node.hidden = !hasPermission(node.dataset.dashboardPermission);
  });

  document.querySelectorAll("[data-content-permission]").forEach((node) => {
    node.hidden = !hasPermission(node.dataset.contentPermission);
  });

  document.querySelectorAll("[data-nav]").forEach((link) => {
    const nav = link.dataset.nav;
    link.classList.toggle("is-denied", !hasPermission(permissionForView(nav)));
  });

  const restrictFinancialSummary = !Array.isArray(staff.pageAccess) && isSaleAccess();
  document.body.classList.toggle("is-sale-access", restrictFinancialSummary);
  document.querySelectorAll("[data-report-sensitive]").forEach((node) => {
    node.hidden = restrictFinancialSummary;
  });
}

function renderDropdowns(view = activeRenderView) {
  if (view === "stock") {
    renderBouquetShapeOptions(els.stockForm);
    const previousCategory = els.stockCategory.value;
    populateSelect(
      els.stockCategory,
      state.categories.map((category) => ({ value: category.name, label: category.name })),
      "အမျိုးအစားရွေးပါ"
    );
    if (previousCategory) els.stockCategory.value = previousCategory;
    renderSubcategories();

    if (!els.stockFlorist.options.length) {
      populateSelect(els.stockFlorist, stockFloristOptions(), "Florist ရွေးပါ");
    }
    renderStockCashValueField();
  }

  if (view === "expense") {
    const previousExpenseCategory = els.expenseCategory?.value;
    const previousExpenseCategoryFilter = els.expenseCategoryFilter?.value;
    if (els.expenseCategory) {
      const editingExpense = state.expenses.find((expense) => expense.id === editingExpenseId);
      const categories = [...new Set([...state.expenseCategories, ...(editingExpense ? [expenseCategoryName(editingExpense.category)] : [])])];
      populateSelect(
        els.expenseCategory,
        categories.map((name) => ({ value: name, label: name })),
        "Expense category ရွေးပါ"
      );
      if (previousExpenseCategory && categories.includes(previousExpenseCategory)) {
        els.expenseCategory.value = previousExpenseCategory;
      }
    }

    if (els.expenseCategoryFilter) {
      const expenseFilterCategories = [...new Set([
        ...state.expenseCategories,
        ...state.expenses.map((expense) => expenseCategoryName(expense.category)),
      ])].sort((a, b) => a.localeCompare(b));
      populateSelect(
        els.expenseCategoryFilter,
        expenseFilterCategories.map((name) => ({ value: name, label: name })),
        "Category အားလုံး"
      );
      if (previousExpenseCategoryFilter && expenseFilterCategories.includes(previousExpenseCategoryFilter)) {
        els.expenseCategoryFilter.value = previousExpenseCategoryFilter;
      }
    }
  }

  if (["inventory", "shop-inventory", "stock-inventory"].includes(view)) {
    const previousInventoryCategory = els.inventoryCategoryFilter.value;
    const previousInventorySubCategory = els.inventorySubCategoryFilter.value;
    populateSelect(
      els.inventoryCategoryFilter,
      state.categories.map((category) => ({ value: category.name, label: category.name })),
      "All Categories"
    );
    if (previousInventoryCategory) els.inventoryCategoryFilter.value = previousInventoryCategory;
    renderInventorySubcategoryFilter(previousInventorySubCategory);
  }

  if (view === "sticker") {
    populateSelect(
      els.stickerStockSelect,
      state.stock
        .slice()
        .sort((a, b) => String(a.productCode || "").localeCompare(String(b.productCode || "")))
        .map((item) => ({
          value: item.id,
          label: `${item.productCode} - ${item.description || ""}${item.status === "sold" ? " (sold)" : ""}`,
        })),
      "ထုတ်မည့် code ရွေးပါ"
    );
    if (selectedStockId) els.stickerStockSelect.value = selectedStockId;
    els.stickerCodeOptions.innerHTML = state.stock
      .map((item) => `<option value="${escapeHtml(item.productCode)}">${escapeHtml(item.description || "")}</option>`)
      .join("");
  } else {
    if (els.stickerStockSelect.firstChild) els.stickerStockSelect.replaceChildren();
    if (els.stickerCodeOptions.firstChild) els.stickerCodeOptions.replaceChildren();
  }

  if (view === "stock" && els.stockSkuOptions) {
    els.stockSkuOptions.innerHTML = state.stock
      .filter((item) => item.itemType === "sku")
      .sort((a, b) => String(a.productCode || "").localeCompare(String(b.productCode || ""), undefined, { numeric: true }))
      .map((item) => `<option value="${escapeHtml(item.productCode)}" label="${escapeHtml(isCashInventoryItem(item) ? `${item.description || ""} | Non-stock` : `${item.description || ""} | Available ${item.quantityAvailable || 0}`)}"></option>`)
      .join("");
  } else if (els.stockSkuOptions?.firstChild) {
    els.stockSkuOptions.replaceChildren();
  }

  if (view === "sale") {
    renderSalePerson();
    renderSaleCodeOptions();
  } else if (els.saleProductCodeOptions?.firstChild) {
    els.saleProductCodeOptions.replaceChildren();
  }
}

function renderSaleCodeOptions() {
  if (!els.saleProductCodeOptions) return;
  const shopItems = state.stock.filter((item) => isShopInventoryItem(item));
  const pendingItems = state.stock.filter((item) => !isShopInventoryItem(item));
  els.saleProductCodeOptions.innerHTML = [...shopItems, ...pendingItems]
    .map((item) => {
      const locationLabel = isShopInventoryItem(item) ? "Shop" : "ဆိုင်ထဲမရောက်သေး";
      const label =
        item.itemType === "sku"
          ? isCashInventoryItem(item)
            ? `${item.description || ""} | ${locationLabel} | Non-stock | ${money(item.salePrice)}`
            : `${item.description || ""} | ${locationLabel} | Qty ${item.quantityAvailable || 0} | ${money(item.salePrice)}`
          : `${item.description || ""} | ${locationLabel} | ${item.status || "available"}`;
      return `<option value="${escapeHtml(item.productCode)}" label="${escapeHtml(label)}"></option>`;
    })
    .join("");
}

function renderStockSubcategory(form, kind, previousValue = "") {
  const category = state.categories.find((item) => item.name === form.category.value);
  const title = form.querySelector("[data-stock-subcategory-title]");
  let label = "အမျိုးအစားခွဲ";
  let placeholder = "မရွေးထား";
  let options = (category?.subcategories || []).map((value) => ({ value, label: value }));
  if (kind === "chocolate") {
    populateSelect(form.subCategory, [{ value: "ချောကလက်", label: "ချောကလက်" }]);
    form.subCategory.value = "ချောကလက်";
    form.subCategory.closest("label").hidden = true;
    return;
  }
  if (kind === "money") {
    label = "ငွေစက္ကူတန်ဖိုး";
    placeholder = "တန်ဖိုးရွေးပါ";
    options = MONEY_BOUQUET_DENOMINATIONS.map((value) => ({ value, label: money(value) }));
  } else if (kind === "flowers") {
    label = "ပန်းအမျိုးအစား";
    placeholder = "ပန်းအမျိုးအစားရွေးပါ";
    options = Object.keys(FLOWER_BOUQUET_TYPES).map((value) => ({ value, label: value }));
  } else if (kind === "doll" || kind === "gift") {
    label = kind === "doll" ? "အရုပ်အမျိုးအစား" : "Gift Set အမျိုးအစား";
    placeholder = "အမျိုးအစားရွေးပါ";
    options = (kind === "doll" ? DOLL_BOUQUET_TYPES : GIFT_SET_TYPES).map((value) => ({ value, label: stockSubcategoryLabel(value) }));
  }
  title.innerHTML = kind ? `${label} <span class="req">*</span>` : label;
  if (!kind && form === els.stockEditForm && category && previousValue && !options.some(({ value }) => value === previousValue)) {
    options.push({ value: previousValue, label: stockSubcategoryLabel(previousValue) });
  }
  form.subCategory.closest("label").hidden = options.length === 0;
  populateSelect(form.subCategory, options, placeholder);
  if (options.some(({ value }) => String(value) === String(previousValue))) form.subCategory.value = previousValue;
}

function renderSubcategories() {
  const form = els.stockForm;
  let kind = "";
  if (els.stockMode.value !== "sku") {
    if (isMoneyBouquetCategory(form.category.value)) kind = "money";
    else kind = flowerBouquetLayout(form.category.value) || giftProductKind(form.category.value);
  }
  renderStockSubcategory(form, kind, kind ? form.subCategory.value : "");
}

function renderInventorySubcategoryFilter(previousValue = "") {
  const category = state.categories.find((item) => item.name === els.inventoryCategoryFilter.value);
  if (isMoneyBouquetCategory(category?.name) && !isCashInventoryItem({ category: category.name })) {
    els.inventorySubCategoryFilter.setAttribute("aria-label", "ငွေစက္ကူတန်ဖိုး");
    populateSelect(
      els.inventorySubCategoryFilter,
      MONEY_BOUQUET_DENOMINATIONS.map((value) => ({ value, label: money(value) })),
      "ငွေစက္ကူတန်ဖိုး ရွေးရန်"
    );
    if (previousValue) els.inventorySubCategoryFilter.value = previousValue;
    return;
  }
  els.inventorySubCategoryFilter.setAttribute("aria-label", "Inventory sub category filter");
  const subcategories = category
    ? category.subcategories
    : [...new Set(state.categories.flatMap((item) => item.subcategories || []))];
  const builtInSubcategories = [];
  if (!category || category.name === FLOWER_BOUQUET_CATEGORY) builtInSubcategories.push(...Object.keys(FLOWER_BOUQUET_TYPES));
  if (!category || category.name === DOLL_BOUQUET_CATEGORY) builtInSubcategories.push(...DOLL_BOUQUET_TYPES);
  if (!category || category.name === GIFT_SET_CATEGORY) builtInSubcategories.push(...GIFT_SET_TYPES);
  const visibleSubcategories = [...new Set([...(subcategories || []), ...builtInSubcategories])];
  populateSelect(
    els.inventorySubCategoryFilter,
    visibleSubcategories.map((subCategory) => ({ value: subCategory, label: stockSubcategoryLabel(subCategory) })),
    "All Sub Categories"
  );
  if (previousValue) els.inventorySubCategoryFilter.value = previousValue;
}

function renderStockEditCategoryOptions(previousCategory = "", previousSubCategory = "") {
  populateSelect(
    els.editStockCategory,
    state.categories.map((category) => ({ value: category.name, label: category.name })),
    "Choose"
  );
  if (previousCategory) els.editStockCategory.value = previousCategory;
  renderStockEditSubcategories(previousSubCategory);
}

function renderStockEditSubcategories(previousValue = "") {
  const form = els.stockEditForm;
  const item = state.stock.find((stockItem) => stockItem.id === editingStockId);
  const bouquet = isMoneyBouquetCategory(form.category.value) ? editableMoneyBouquet(item) : null;
  const flowerLayout = flowerBouquetLayout(form.category.value);
  const flowers = flowerLayout ? item?.flowerBouquet : null;
  const giftKind = item?.giftProduct ? giftProductKind(form.category.value) : "";
  const kind = bouquet ? "money" : flowers ? flowerLayout : giftKind;
  renderStockSubcategory(form, kind, bouquet?.denomination ?? flowers?.flowerType ?? item?.giftProduct?.type ?? previousValue);
}

function setControlValue(control, value) {
  if (control) control.value = value;
}

function stickerSettingValue(settingControl, fallbackControl, fallbackValue) {
  return settingControl?.value || fallbackControl?.value || fallbackValue;
}

function applyStickerSettings() {
  setControlValue(els.stickerWidth, stickerSettings.width);
  setControlValue(els.stickerHeight, stickerSettings.height);
  setControlValue(els.stickerOrientation, stickerSettings.orientation);
  setControlValue(els.stickerCodeSize, stickerSettings.codeSize);
  setControlValue(els.stickerPriceSize, stickerSettings.priceSize);
  setControlValue(els.stickerShowPrice, stickerSettings.showPrice);
  setControlValue(els.stickerBorder, stickerSettings.border);
  setControlValue(els.stickerDpi, stickerSettings.dpi);
  setControlValue(els.settingStickerWidth, stickerSettings.width);
  setControlValue(els.settingStickerHeight, stickerSettings.height);
  setControlValue(els.settingStickerOrientation, stickerSettings.orientation);
  setControlValue(els.settingStickerCodeSize, stickerSettings.codeSize);
  setControlValue(els.settingStickerPriceSize, stickerSettings.priceSize);
  setControlValue(els.settingStickerBorder, stickerSettings.border);
  setControlValue(els.settingStickerDpi, stickerSettings.dpi);
  const root = document.documentElement;
  root.style.setProperty("--sticker-width", `${stickerSettings.width}mm`);
  root.style.setProperty("--sticker-height", `${stickerSettings.height}mm`);
  root.style.setProperty("--sticker-code-size", `${stickerSettings.codeSize}px`);
  root.style.setProperty("--sticker-price-size", `${stickerSettings.priceSize}px`);
  root.style.setProperty("--sticker-price-display", stickerSettings.showPrice === "yes" ? "block" : "none");
  root.style.setProperty("--sticker-border", stickerSettings.border === "light" ? "1px solid #d7d7d7" : "0");
  root.style.setProperty("--sticker-transform", stickerSettings.orientation === "rotate" ? "rotate(90deg)" : "none");
}

function updateStickerSettings(event) {
  const target = event?.target;
  [
    [els.stickerWidth, els.settingStickerWidth],
    [els.stickerHeight, els.settingStickerHeight],
    [els.stickerOrientation, els.settingStickerOrientation],
    [els.stickerCodeSize, els.settingStickerCodeSize],
    [els.stickerPriceSize, els.settingStickerPriceSize],
    [els.stickerBorder, els.settingStickerBorder],
    [els.stickerDpi, els.settingStickerDpi],
  ].forEach(([stickerControl, settingControl]) => {
    if (target === stickerControl && settingControl) settingControl.value = stickerControl.value;
    if (target === settingControl && stickerControl) stickerControl.value = settingControl.value;
  });
  stickerSettings = {
    width: Number(stickerSettingValue(els.settingStickerWidth, els.stickerWidth, 60)),
    height: Number(stickerSettingValue(els.settingStickerHeight, els.stickerHeight, 38)),
    orientation: stickerSettingValue(els.settingStickerOrientation, els.stickerOrientation, "normal"),
    codeSize: Number(stickerSettingValue(els.settingStickerCodeSize, els.stickerCodeSize, 30)),
    priceSize: Number(stickerSettingValue(els.settingStickerPriceSize, els.stickerPriceSize, 17)),
    showPrice: els.stickerShowPrice.value,
    border: stickerSettingValue(els.settingStickerBorder, els.stickerBorder, "none"),
    dpi: Number(stickerSettingValue(els.settingStickerDpi, els.stickerDpi, 203)),
  };
  saveStickerSettings();
  applyStickerSettings();
  els.labelPrice.hidden = stickerSettings.showPrice !== "yes";
  renderPrintArea();
}

function getSelectedStock() {
  return state.stock.find((item) => item.id === selectedStockId);
}

function latestStockForSticker(stock, lastEntryId) {
  const lastEntry = stock.find((item) => item.id === lastEntryId);
  if (lastEntry) return lastEntry;
  let latest = null;
  let latestTime = -Infinity;
  for (const item of stock) {
    const time = Date.parse(item.lastStockEntryAt || item.createdAt || item.productionDate) || 0;
    if (time > latestTime) {
      latest = item;
      latestTime = time;
    }
  }
  return latest;
}

function stockByCode(code) {
  const normalized = normalizeCode(code);
  return state.stock.find((item) => item.productCode === normalized);
}

function setSelectedStock(id) {
  selectedStockId = id;
  if (els.stickerStockSelect.value !== id) els.stickerStockSelect.value = id;
  const item = getSelectedStock();
  if (item) els.stickerCodeInput.value = item.productCode;
  else els.stickerCodeInput.value = "";
  renderSticker();
}

function stickerItemsToPrint() {
  const queueItems = stickerQueue.flatMap((entry) => {
    const item = state.stock.find((stockItem) => stockItem.id === entry.id);
    return item ? Array.from({ length: entry.quantity }, () => item) : [];
  });
  if (queueItems.length) return queueItems;
  const selected = getSelectedStock();
  return selected ? [selected] : [];
}

function stickerDescription(item) {
  const description = String(item?.description || "No description").trim();
  const paperColor = String(item?.paperColor || "").trim();
  const isFloral = (item?.itemType || "floral") !== "sku";
  if ((item?.moneyBouquet || item?.flowerBouquet || item?.giftProduct) && description.endsWith(` (${paperColor})`)) return description;
  return isFloral && paperColor && paperColor !== "-"
    ? `${description} (${paperColor})`
    : description;
}

function stickerPriceCode(item) {
  const salePrice = Number(item?.salePrice || 0);
  return `88${Math.max(0, Math.round(salePrice))}66`;
}

// Code 128-B supports the printable ASCII product codes used by B3. Keeping the
// encoder local means barcode printing also works when the shop is offline.
const CODE128_PATTERNS = [
  "212222", "222122", "222221", "121223", "121322", "131222", "122213", "122312", "132212", "221213",
  "221312", "231212", "112232", "122132", "122231", "113222", "123122", "123221", "223211", "221132",
  "221231", "213212", "223112", "312131", "311222", "321122", "321221", "312212", "322112", "322211",
  "212123", "212321", "232121", "111323", "131123", "131321", "112313", "132113", "132311", "211313",
  "231113", "231311", "112133", "112331", "132131", "113123", "113321", "133121", "313121", "211331",
  "231131", "213113", "213311", "213131", "311123", "311321", "331121", "312113", "312311", "332111",
  "314111", "221411", "431111", "111224", "111422", "121124", "121421", "141122", "141221", "112214",
  "112412", "122114", "122411", "142112", "142211", "241211", "221114", "413111", "241112", "134111",
  "111242", "121142", "121241", "114212", "124112", "124211", "411212", "421112", "421211", "212141",
  "214121", "412121", "111143", "111341", "131141", "114113", "114311", "411113", "411311", "113141",
  "114131", "311141", "411131", "211412", "211214", "211232", "2331112",
];

function code128Values(value) {
  const text = String(value || "?").replace(/[^\x20-\x7e]/g, "?");
  const data = Array.from(text, (character) => character.charCodeAt(0) - 32);
  const checksum = (104 + data.reduce((sum, code, index) => sum + code * (index + 1), 0)) % 103;
  return [104, ...data, checksum, 106];
}

function code128Bars(value) {
  return code128Values(value).map((code) => CODE128_PATTERNS[code]);
}

function barcodeSvg(value) {
  const patterns = code128Bars(value);
  const quietZone = 10;
  const barcodeWidth = patterns.reduce(
    (total, pattern) => total + Array.from(pattern, Number).reduce((sum, width) => sum + width, 0),
    quietZone * 2
  );
  let x = quietZone;
  const bars = [];
  patterns.forEach((pattern) => {
    Array.from(pattern, Number).forEach((width, index) => {
      if (index % 2 === 0) bars.push(`<rect x="${x}" y="0" width="${width}" height="38"/>`);
      x += width;
    });
  });
  return `<svg class="barcode-svg" viewBox="0 0 ${barcodeWidth} 38" preserveAspectRatio="none" role="img" aria-label="Barcode ${escapeHtml(value)}">${bars.join("")}</svg>`;
}

function stickerLabelHtml(item) {
  const priceLine = stickerSettings.showPrice === "yes"
    ? `<b>${escapeHtml(stickerPriceCode(item))}</b>`
    : "";
  return `
    <div class="print-label">
      <strong>${escapeHtml(item.productCode)}</strong>
      <div class="label-barcode">${barcodeSvg(item.productCode)}</div>
      <small>${escapeHtml(stickerDescription(item))}</small>
      ${priceLine}
    </div>
  `;
}

function renderPrintArea(items = stickerItemsToPrint()) {
  els.printArea.innerHTML = items.map(stickerLabelHtml).join("");
}

function canvasBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("PNG ဖိုင် ပြုလုပ်၍မရပါ"));
    }, "image/png");
  });
}

function wrapCanvasText(context, text, maxWidth, maxLines = 2) {
  const words = String(text || "No description").trim().split(/\s+/);
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const candidate = line ? `${line} ${word}` : word;
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });
  if (line) lines.push(line);
  if (lines.length <= maxLines) return lines;
  const visible = lines.slice(0, maxLines);
  let last = visible[maxLines - 1];
  while (last && context.measureText(`${last}…`).width > maxWidth) last = last.slice(0, -1);
  visible[maxLines - 1] = `${last}…`;
  return visible;
}

async function stickerPngFile(item, index = 0) {
  // Most compact thermal label printers use 203 DPI; 300 DPI is selectable for
  // higher-resolution models. The vendor app should use Original / 100%.
  const dpi = Number(stickerSettings.dpi || 203);
  const pxPerMm = dpi / 25.4;
  const width = Math.max(1, Math.round(Number(stickerSettings.width || 60) * pxPerMm));
  const height = Math.max(1, Math.round(Number(stickerSettings.height || 38) * pxPerMm));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("ဒီ browser တွင် PNG ပြုလုပ်၍မရပါ");

  context.fillStyle = "#fff";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#000";
  context.textAlign = "center";
  context.textBaseline = "middle";

  const rotated = stickerSettings.orientation === "rotate";
  if (rotated) {
    context.translate(width / 2, height / 2);
    context.rotate(Math.PI / 2);
    context.translate(-height / 2, -width / 2);
  }
  const contentWidth = rotated ? height : width;
  const contentHeight = rotated ? width : height;
  const cssScale = dpi / 96;
  const codeSize = Number(stickerSettings.codeSize || 30) * cssScale;
  const descriptionSize = 12 * cssScale;
  const priceSize = Number(stickerSettings.priceSize || 17) * cssScale;
  const barcodeHeight = Math.min(9 * pxPerMm, contentHeight * 0.27);
  const gap = 1.3 * pxPerMm;

  context.font = `700 ${descriptionSize}px Arial, sans-serif`;
  const descriptionLines = wrapCanvasText(context, stickerDescription(item), contentWidth * 0.9, 2);
  const lineHeights = [codeSize * 1.05, barcodeHeight, ...descriptionLines.map(() => descriptionSize * 1.2)];
  if (stickerSettings.showPrice === "yes") lineHeights.push(priceSize * 1.1);
  const totalHeight = lineHeights.reduce((sum, value) => sum + value, 0) + gap * (lineHeights.length - 1);
  let y = Math.max(0, (contentHeight - totalHeight) / 2);
  const drawLine = (text, size, weight = 700) => {
    const lineHeight = size * (size === codeSize ? 1.05 : 1.15);
    context.font = `${weight} ${size}px Arial, "Segoe UI", sans-serif`;
    context.fillText(text, contentWidth / 2, y + lineHeight / 2, contentWidth * 0.94);
    y += lineHeight + gap;
  };

  drawLine(item.productCode, codeSize, 900);
  const barcodePatterns = code128Bars(item.productCode);
  const barcodeModules = barcodePatterns.reduce(
    (total, pattern) => total + Array.from(pattern, Number).reduce((sum, moduleWidth) => sum + moduleWidth, 0),
    20
  );
  const barcodeWidth = contentWidth * 0.9;
  const moduleWidth = barcodeWidth / barcodeModules;
  let barcodeX = (contentWidth - barcodeWidth) / 2 + 10 * moduleWidth;
  barcodePatterns.forEach((pattern) => {
    Array.from(pattern, Number).forEach((barWidth, patternIndex) => {
      const renderedWidth = barWidth * moduleWidth;
      if (patternIndex % 2 === 0) context.fillRect(barcodeX, y, renderedWidth, barcodeHeight);
      barcodeX += renderedWidth;
    });
  });
  y += barcodeHeight + gap;
  descriptionLines.forEach((line) => drawLine(line, descriptionSize, 400));
  if (stickerSettings.showPrice === "yes") drawLine(stickerPriceCode(item), priceSize, 900);

  if (stickerSettings.border === "light") {
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.strokeStyle = "#aaa";
    context.lineWidth = Math.max(1, Math.round(pxPerMm * 0.2));
    context.strokeRect(context.lineWidth / 2, context.lineWidth / 2, width - context.lineWidth, height - context.lineWidth);
    context.restore();
  }

  const blob = await canvasBlob(canvas);
  const safeCode = String(item.productCode || `sticker-${index + 1}`).replace(/[^a-z0-9_-]+/gi, "-");
  return new File([blob], `${safeCode}-${stickerSettings.width}x${stickerSettings.height}mm-${dpi}dpi.png`, { type: "image/png" });
}

async function shareStickerPng() {
  const items = stickerItemsToPrint();
  if (!items.length) {
    els.stickerStatus.textContent = "Product Code ရွေးပြီးမှ PNG Share နှိပ်ပါ";
    return;
  }
  await exportStickerPng(items, els.shareStickerButton, (message) => {
    els.stickerStatus.textContent = message;
  });
}

async function exportStickerPng(items, button, setStatus) {
  // Web Share is unavailable on an HTTP LAN address (for example 192.168.x.x).
  // Open a tab immediately while the tap still counts as a user gesture so iOS
  // users can use the browser's Share button instead of being sent to Downloads.
  const isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const previewWindow = !navigator.share && isMobileDevice ? window.open("", "_blank") : null;
  button.disabled = true;
  setStatus("PNG ပြုလုပ်နေပါတယ်…");
  try {
    // One image per unique code; its requested copy count is retained in the file name.
    const grouped = new Map();
    items.forEach((item) => {
      const entry = grouped.get(item.id) || { item, quantity: 0 };
      entry.quantity += 1;
      grouped.set(item.id, entry);
    });
    const files = await Promise.all(Array.from(grouped.values()).map(async ({ item, quantity }, index) => {
      const file = await stickerPngFile(item, index);
      if (quantity === 1) return file;
      return new File([file], file.name.replace(".png", `-x${quantity}.png`), { type: file.type });
    }));

    if (navigator.share && (!navigator.canShare || navigator.canShare({ files }))) {
      await navigator.share({
        files,
        title: "B3 Floral Sticker — XPrinter",
        text: `${stickerSettings.width} × ${stickerSettings.height} mm · ${stickerSettings.dpi} DPI · PNG ကိုသိမ်းပြီး XPrinter app ရဲ့ Image/Picture Print မှဖွင့်ပါ`,
      });
      setStatus("XPrinter app ရဲ့ Image/Picture Print မှ PNG ကို ဖွင့်နိုင်ပါတယ်");
      return;
    }

    if (previewWindow && files.length === 1) {
      const previewUrl = URL.createObjectURL(files[0]);
      previewWindow.location.replace(previewUrl);
      window.setTimeout(() => URL.revokeObjectURL(previewUrl), 5 * 60 * 1000);
      setStatus("PNG ပွင့်လာပါပြီ — Browser ရဲ့ Share ခလုတ်ကိုနှိပ်ပါ");
      return;
    }

    if (previewWindow) previewWindow.close();

    files.forEach((file) => {
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    setStatus("PNG ကို Download လုပ်ပြီးပါပြီ");
  } catch (error) {
    if (previewWindow && !previewWindow.closed) previewWindow.close();
    setStatus(error?.name === "AbortError" ? "Share မလုပ်တော့ပါ" : error?.message || "PNG Share မလုပ်နိုင်ပါ");
  } finally {
    button.disabled = false;
  }
}

function exportSavedStockSticker() {
  const notice = els.actionNoticeModal;
  const stockId = notice.dataset.stickerStockId;
  if (!stockId || !hasPermission("sticker")) return;
  const item = state.stock.find((stockItem) => stockItem.id === stockId);
  if (!item) {
    els.actionNoticeStickerStatus.textContent = "Sticker ထုတ်ရန် Stock မတွေ့ပါ";
    return;
  }
  return exportStickerPng([item], els.actionNoticeStickerButton, (message) => {
    if (notice.dataset.stickerStockId === stockId) els.actionNoticeStickerStatus.textContent = message;
  });
}

function renderStickerQueue() {
  const visibleQueue = stickerQueue.length > 40 ? stickerQueue.slice(0, 20) : stickerQueue;
  const queueSummary = stickerQueue.length > 40
    ? `<strong class="sticker-queue-summary">Design အဟောင်း Available ${escapeHtml(stickerQueue.length)} ခု ရွေးထားပါတယ်</strong>`
    : "";
  const queueRemainder = stickerQueue.length > 40
    ? `<span class="muted">နောက်ထပ် ${escapeHtml(stickerQueue.length - visibleQueue.length)} ခု · PC Print နှိပ်လျှင် အားလုံးထုတ်ပါမယ်</span>`
    : "";
  els.stickerQueue.innerHTML = stickerQueue.length
    ? queueSummary + visibleQueue
        .map((entry) => {
          const item = state.stock.find((stockItem) => stockItem.id === entry.id);
          if (!item) return "";
          return `<button class="sticker-chip" type="button" data-remove-sticker="${item.id}">${escapeHtml(item.productCode)} × ${entry.quantity} <span>${lucideMarkup("x")}</span></button>`;
        })
        .join("") + queueRemainder
    : `<span class="muted">Bulk ထုတ်မယ်ဆိုရင် code ရိုက်ပြီး Add နှိပ်ပါ။ မထည့်ရင် Product Code ရွေးပြီး တစ်ခုထဲထုတ်ပါမယ်။</span>`;
  renderPrintArea();
}

function oldDesignAvailableStickerItems() {
  const cutoff = Date.parse(STICKER_BARCODE_DESIGN_DEPLOYED_AT);
  return state.stock
    .filter((item) => {
      if ((item.itemType || "floral") !== "floral") return false;
      const createdAt = Date.parse(item.createdAt || "");
      if (!Number.isFinite(createdAt) || createdAt >= cutoff) return false;
      return item.status === "available" && Number(item.quantityAvailable || 0) > 0;
    })
    .sort((a, b) => String(a.productCode || "").localeCompare(String(b.productCode || ""), undefined, { numeric: true }));
}

function addOldDesignAvailableStickersToQueue() {
  const items = oldDesignAvailableStickerItems();
  if (!items.length) {
    els.stickerStatus.textContent = "Design အဟောင်း Available sticker မတွေ့ပါ";
    return;
  }
  stickerQueue = items.map((item) => ({ id: item.id, quantity: 1 }));
  selectedStockId = items[0].id;
  els.stickerStockSelect.value = selectedStockId;
  els.stickerCodeInput.value = items[0].productCode || "";
  els.stickerStatus.textContent = `${items.length} ခု ရွေးပြီးပါပြီ — PC Print နှိပ်ပါ`;
  renderSticker();
}

function addStickerCodeToQueue() {
  const item = stockByCode(els.stickerCodeInput.value) || state.stock.find((stockItem) => stockItem.id === els.stickerStockSelect.value);
  if (!item) {
    els.stickerStatus.textContent = "Product Code ရွေးပါ";
    return;
  }
  selectedStockId = item.id;
  const quantity = Math.max(1, Math.min(100, Number(els.stickerCopies.value || 1)));
  const queued = stickerQueue.find((entry) => entry.id === item.id);
  if (queued) queued.quantity += quantity;
  else stickerQueue.push({ id: item.id, quantity });
  els.stickerCodeInput.value = "";
  els.stickerCopies.value = "1";
  els.stickerStatus.textContent = `${item.productCode} × ${quantity} list ထဲထည့်ပြီး`;
  renderSticker();
}

function renderSticker() {
  applyStickerSettings();
  const item = getSelectedStock();
  if (!item) {
    els.labelCode.textContent = "No stock selected";
    els.labelBarcode.innerHTML = "";
    els.labelDescription.textContent = "Stock ထည့်ပြီး sticker ထုတ်ပါ";
    els.labelPrice.textContent = "88…66";
    els.labelPrice.hidden = stickerSettings.showPrice !== "yes";
    renderPrintArea();
    return;
  }

  els.labelCode.textContent = item.productCode;
  els.labelBarcode.innerHTML = barcodeSvg(item.productCode);
  els.labelDescription.textContent = stickerDescription(item);
  els.labelPrice.textContent = stickerPriceCode(item);
  els.labelPrice.hidden = stickerSettings.showPrice !== "yes";
  renderStickerQueue();
}

function openModal(modal) {
  modal.hidden = false;
  document.body.classList.add("has-modal");
}

function closeModal(modal, { confirmed = false } = {}) {
  modal.hidden = true;
  document.body.classList.remove("has-modal");
  if (modal === els.stockEditModal) {
    editingStockId = "";
    editStockPhotoDraft = null;
    els.editStockPhotoInput.value = "";
    els.stockEditForm.reset();
  }
  if (modal === els.actionNoticeModal) {
    const confirmView = modal.dataset.confirmView;
    delete modal.dataset.confirmView;
    delete modal.dataset.stickerStockId;
    if (confirmed && confirmView) {
      goToView(confirmView);
      window.scrollTo({ top: 0 });
    }
  }
}

function showActionNotice({ type = "success", eyebrow = "Cashier", title, message, details = [], confirmView = "", stickerStockId = "" }) {
  if (!els.actionNoticeModal) return;
  const icons = {
    success: "circle-check",
    warning: "triangle-alert",
    error: "circle-alert",
    info: "info",
  };
  els.actionNoticeModal.dataset.noticeType = type;
  els.actionNoticeModal.dataset.confirmView = confirmView;
  els.actionNoticeModal.dataset.stickerStockId = stickerStockId;
  const canExportSticker = Boolean(stickerStockId) && hasPermission("sticker");
  els.actionNoticeStickerButton.hidden = !canExportSticker;
  els.actionNoticeStickerStatus.hidden = !canExportSticker;
  els.actionNoticeStickerStatus.textContent = "";
  els.actionNoticeIcon.innerHTML = lucideMarkup(icons[type] || icons.info);
  els.actionNoticeEyebrow.textContent = eyebrow;
  els.actionNoticeTitle.textContent = title;
  els.actionNoticeMessage.textContent = message;
  const detailItems = details.filter(Boolean);
  els.actionNoticeDetails.hidden = detailItems.length === 0;
  els.actionNoticeDetails.innerHTML = detailItems.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
  openModal(els.actionNoticeModal);
}

function showSaleNotice(type, title, message, details = []) {
  showActionNotice({ type, eyebrow: "Cashier Voucher", title, message, details });
}

function cloneSaleForCompare(sale) {
  return sale ? JSON.parse(JSON.stringify(sale)) : null;
}

function paymentLinesText(payments) {
  return (payments || [])
    .filter((payment) => Number(payment.amount || 0) > 0)
    .map((payment) => `${money(payment.amount)} (${payment.paymentType || "Cash"} • ${payment.paymentDate || today})`);
}

function saleItemSignature(item) {
  return [
    item.type || "",
    item.stockId || "",
    item.productCode || "",
    item.description || "",
    Number(item.quantity || 1),
    Number(item.price || 0),
  ].join("|");
}

function describeSaleChanges(beforeSale, sale, addedPayments = []) {
  if (!beforeSale) {
    return [
      `Voucher item: ${(sale.items || []).length} ခု`,
      `Total: ${money(sale.totalPrice)}`,
      ...paymentLinesText(addedPayments).map((line) => `ငွေလက်ခံ: ${line}`),
      `Balance: ${money(saleBalance(sale))}`,
    ];
  }

  const details = [];
  const fieldChecks = [
    ["Voucher Number", beforeSale.voucherNumber, sale.voucherNumber],
    ["Sale Date", beforeSale.saleDate, sale.saleDate],
    ["Sale Person", beforeSale.salePerson, sale.salePerson],
    ["Customer Name", beforeSale.customerName, sale.customerName],
    ["Customer Phone", beforeSale.customerPhone, sale.customerPhone],
    ["Customer Address", beforeSale.customerAddress, sale.customerAddress],
    ["Pickup / Delivery Date", beforeSale.fulfillmentDate, sale.fulfillmentDate],
    ["Pickup / Delivery Method", fulfillmentMethodLabel(beforeSale.fulfillmentMethod), fulfillmentMethodLabel(sale.fulfillmentMethod)],
    ["ပစ္စည်းပေးအခြေအနေ", fulfillmentStatusLabel(beforeSale.fulfillmentStatus), fulfillmentStatusLabel(sale.fulfillmentStatus)],
  ];
  fieldChecks.forEach(([label, before, after]) => {
    if (String(before || "") !== String(after || "")) details.push(`${label}: ${before || "-"} → ${after || "-"}`);
  });

  const beforeItems = beforeSale.items || [];
  const afterItems = sale.items || [];
  const beforeItemText = beforeItems.map(saleItemSignature).sort().join("||");
  const afterItemText = afterItems.map(saleItemSignature).sort().join("||");
  if (beforeItemText !== afterItemText) details.push(`Item list ပြင်ပြီး: ${beforeItems.length} ခု → ${afterItems.length} ခု`);

  if (Number(beforeSale.totalPrice || 0) !== Number(sale.totalPrice || 0)) {
    details.push(`Total Amount: ${money(beforeSale.totalPrice)} → ${money(sale.totalPrice)}`);
  }
  if (Number(beforeSale.discountAmount || 0) !== Number(sale.discountAmount || 0)) {
    details.push(`Discount: ${money(beforeSale.discountAmount)} → ${money(sale.discountAmount)}`);
  }
  if (String(beforeSale.discountReason || "") !== String(sale.discountReason || "")) details.push("Discount reason ပြင်ပြီး");

  if (String(beforeSale.note || "") !== String(sale.note || "")) details.push("Note ပြင်ပြီး");

  details.push(...paymentLinesText(addedPayments).map((line) => `ငွေထပ်သွင်း: ${line}`));

  if (!details.length) details.push("ပြောင်းလဲချက်မတွေ့ပါ၊ voucher ကိုပြန်သိမ်းထားပါတယ်");
  details.push(`Paid: ${money(salePaid(sale))}`);
  details.push(`Balance: ${money(saleBalance(sale))}`);
  return details;
}

async function addStock(form) {
  if (!hasPermission("stock")) return;
  if (productionBatchStock) return saveNewProductionBatchSku(form);
  const submitButton = form.querySelector('button[type="submit"]');
  const productionTimestamp = new Date().toISOString();
  const mode = form.stockMode.value || "floral";
  const productCode = normalizeCode(form.productCode.value);
  const existingItem = editingStockId ? state.stock.find((item) => item.id === editingStockId) : null;
  const duplicateItem = state.stock.find((item) => item.productCode === productCode && item.id !== editingStockId);
  const addOns = mode === "floral" ? readBouquetAddOns(form) : [];
  if (!addOns) {
    els.stockStatus.textContent = "Add-on ပစ္စည်းနဲ့ အရေအတွက်ကို ဖြည့်ပါ";
    return;
  }

  if (duplicateItem && !(mode === "sku" && duplicateItem.itemType === "sku" && !editingStockId)) {
    els.stockStatus.textContent = "Code duplicate ဖြစ်နေသည်";
    return;
  }
  if (mode === "floral" && !existingItem && !stockPhotoDraft) {
    els.stockStatus.textContent = "ပန်းစည်းဓာတ်ပုံရိုက်ပြီးမှ Stock သိမ်းပါ";
    els.stockPhotoInput.focus();
    return;
  }

  const isCashDenomination = mode === "sku" && String(form.category.value || "").trim() === "ငွေသား";
  const quantity = mode === "sku" ? (isCashDenomination ? 0 : Math.max(1, Number(form.quantity.value || 1))) : 1;
  const isCashBouquet =
    mode === "floral" &&
    isMoneyBouquetCategory(form.category.value);
  const isCashFloatTracked =
    isCashBouquet && normalizeDateValue(form.productionDate.value) >= CASH_FLOAT_START_DATE;
  const bouquetDetails = isCashBouquet ? readMoneyBouquetFields(form) : null;
  const isFlowerBouquet = mode === "floral" && Boolean(flowerBouquetLayout(form.category.value));
  const flowerDetails = isFlowerBouquet ? readFlowerBouquetFields(form) : null;
  const giftKind = mode === "floral" ? giftProductKind(form.category.value) : "";
  const giftDetails = giftKind ? readGiftProductFields(form, giftKind) : null;
  if (giftKind && !giftDetails) {
    els.stockStatus.textContent = "ပစ္စည်းအမျိုးအစားနဲ့ လိုအပ်တဲ့ အချက်တွေကို ဖြည့်ပါ";
    return;
  }
  if (isFlowerBouquet && !flowerDetails) {
    els.stockStatus.textContent = "ပန်းအမျိုးအစားနဲ့ လိုအပ်တဲ့ အရေအတွက်ကို ဖြည့်ပါ";
    (form.bloomCount.required ? form.bloomCount : form.subCategory).focus();
    return;
  }
  const cashValue = bouquetDetails?.cashValue || 0;
  const hasSkuUnitCost = mode === "sku" && String(form.unitCost.value || "").trim() !== "";
  const unitCost = mode === "sku" ? Math.max(0, Number(form.unitCost.value || 0)) : cashValue;
  const florist = mode === "sku" ? "" : form.florist.value;
  const availableCashFloat = cashFloatAvailableBalance(existingItem?.id || "");
  if (isCashBouquet && cashValue <= 0) {
    els.stockStatus.textContent = "ငွေစက္ကူတန်ဖိုး၊ အရွက်ရေနဲ့ ပုံစံကို မှန်ကန်စွာ ရွေးပါ";
    form.subCategory.focus();
    return;
  }
  if (isCashFloatTracked && cashValue > availableCashFloat) {
    els.stockStatus.textContent = `Production Cash Float မလုံလောက်ပါ — လက်ကျန် ${money(availableCashFloat)}`;
    form.bouquetNoteCount.focus();
    return;
  }
  const wholesaleCashInput = form.wholesaleCashPerUnit;
  const wholesalePaid = mode === "sku" && form.category.value.trim() === "လက်ကား" && wholesaleCashInput?.value
    ? wholesaleCashTotal(Number(wholesaleCashInput.value), Number(form.quantity.value))
    : 0;
  if (wholesalePaid === null) {
    els.stockStatus.textContent = "တစ်စည်းမှာပါသည့် ငွေသားပမာဏနဲ့ အရေအတွက်ကို စစ်ပါ";
    wholesaleCashInput.focus();
    return;
  }
  let wholesalePurchase = null;
  if (wholesalePaid > 0) {
    const date = normalizeDateValue(form.productionDate.value);
    if (date < CASH_FLOAT_START_DATE || date > today) {
      els.stockStatus.textContent = `ငွေသားစာရင်းရက်စွဲကို ${CASH_FLOAT_START_DATE} မှ ယနေ့အတွင်း ရွေးပါ`;
      form.productionDate.focus();
      return;
    }
    const purchaseMonth = date.slice(0, 7);
    const todayMonth = today.slice(0, 7);
    const purchaseBalance = purchaseMonth !== todayMonth && state.adminCashPeriods?.some((period) => period.month === todayMonth)
      ? Math.min(availableCashFloat, adminCashTotals(purchaseMonth).productionAvailable)
      : availableCashFloat;
    if (wholesalePaid > purchaseBalance) {
      els.stockStatus.textContent = `Production Cash Float မလုံလောက်ပါ — လက်ကျန် ${money(purchaseBalance)}`;
      wholesaleCashInput.focus();
      return;
    }
    wholesalePurchase = {
      id: uid("wholesale-cash"),
      date,
      createdAt: productionTimestamp,
      recordedBy: currentStaff()?.name || "Production",
      productCode,
      description: form.description.value.trim(),
      quantity,
      amount: wholesalePaid,
    };
  }
  if (mode === "sku" && duplicateItem) {
    let restockCosts;
    const restockDate = normalizeDateValue(form.productionDate.value);
    const restockValue = (hasSkuUnitCost ? unitCost : skuInventoryUnitCost(duplicateItem)) * quantity;
    if (hasSkuUnitCost && !isCashDenomination) {
      submitButton.disabled = true;
      try {
        const { skuRestockCosts } = await import("./assets/sku-restock-cost.mjs?v=3");
        restockCosts = skuRestockCosts(duplicateItem, Number(duplicateItem.quantityAvailable || 0), quantity, restockValue);
      } catch {
        els.stockStatus.textContent = "ဝယ်ရင်းဈေး မတွက်နိုင်ပါ။ ပြန်စမ်းပါ။";
        return;
      } finally {
        submitButton.disabled = false;
      }
    }
    if (!isCashDenomination) {
      duplicateItem.skuFirstStockDate ||= duplicateItem.productionDate;
      (duplicateItem.skuStockChanges ||= []).push({ date: restockDate, quantity, value: restockValue });
    }
    duplicateItem.itemType = "sku";
    duplicateItem.productionDate = restockDate;
    duplicateItem.description = form.description.value.trim();
    duplicateItem.category = form.category.value;
    duplicateItem.subCategory = form.subCategory.value;
    duplicateItem.paperColor = "-";
    if (restockCosts) {
      Object.assign(duplicateItem, restockCosts);
    } else if (hasSkuUnitCost) {
      duplicateItem.unitCost = unitCost;
      duplicateItem.productionCost = unitCost;
    }
    duplicateItem.salePrice = Number(form.salePrice.value || duplicateItem.salePrice || 0);
    duplicateItem.florist = "";
    duplicateItem.inventoryLocation = form.inventoryLocation.value === "pending" ? "pending" : "shop";
    duplicateItem.quantityTotal = isCashDenomination ? 0 : Number(duplicateItem.quantityTotal || 0) + quantity;
    duplicateItem.quantityAvailable = isCashDenomination ? 0 : Number(duplicateItem.quantityAvailable || 0) + quantity;
    duplicateItem.status = isCashDenomination || duplicateItem.quantityAvailable > 0 ? "available" : "sold";
    duplicateItem.trackQuantity = !isCashDenomination;
    duplicateItem.lastStockEntryAt = productionTimestamp;
    duplicateItem.updatedAt = productionTimestamp;
    selectedStockId = duplicateItem.id;
    latestStockEntryId = duplicateItem.id;
    if (wholesalePurchase) (state.wholesaleCashPurchases ||= []).unshift(wholesalePurchase);
    saveState();
    form.reset();
    form.stockMode.value = "sku";
    form.productionDate.value = today;
    form.quantity.value = "1";
    showSkuRestockHint(null);
    renderStockEntryMode();
    renderDropdowns();
    els.stockStatus.textContent = isCashDenomination
      ? `${duplicateItem.productCode} ကို Non-stock ငွေသား denomination အဖြစ်သိမ်းပြီး`
      : `${duplicateItem.productCode} restock +${quantity} သိမ်းပြီး`;
    renderAll();
    showActionNotice({
      type: "success",
      eyebrow: "Stock Record",
      title: "Stock ထည့်ပြီးပါပြီ",
      message: isCashDenomination
        ? `${duplicateItem.productCode} ကို အရေအတွက်မကန့်သတ်သော ငွေသား denomination အဖြစ်သိမ်းပြီးပါပြီ။`
        : `${duplicateItem.productCode} ကို ${quantity} ခု ထပ်ဖြည့်ပြီးပါပြီ။`,
      details: [
        duplicateItem.description || "Description မရှိပါ",
        isCashDenomination ? "Non-stock · Voucher quantity ကိုသာတွက်မည်" : `လက်ကျန်စုစုပေါင်း: ${duplicateItem.quantityAvailable || 0} ခု`,
        "Cloud ကို အလိုအလျောက် Sync လုပ်နေပါသည်",
      ],
    });
    return;
  }

  const item = existingItem || {
    id: uid("stock"),
    status: "available",
    createdAt: productionTimestamp,
    productionStartedAt: productionTimestamp,
  };
  const category = form.category.value;
  const subCategory = form.subCategory.value;
  const paperColor = mode === "sku" ? "-" : form.paperColor.value.trim();
  const structuredDescription = bouquetDetails?.description ?? flowerDetails?.description ?? giftDetails?.description;
  const description = describeBouquetWithAddOns(structuredDescription ?? form.description.value.trim(), addOns, structuredDescription ? paperColor : "");

  let uploadedPhoto = existingItem?.photo || null;
  if (mode === "floral" && stockPhotoDraft) {
    submitButton.disabled = true;
    els.stockStatus.textContent = "Photo upload တင်နေပါတယ်…";
    try {
      uploadedPhoto = await uploadStockPhoto(stockPhotoDraft, item.id, productCode);
    } catch (error) {
      submitButton.disabled = false;
      els.stockStatus.textContent = error?.message || "Photo upload မရပါ။ Stock မသိမ်းရသေးပါ";
      return;
    }
  }

  Object.assign(item, {
    itemType: mode,
    productCode,
    productionDate: normalizeDateValue(form.productionDate.value),
    description,
    category,
    subCategory,
    paperColor,
    productionCost: unitCost,
    unitCost,
    cashValue,
    salePrice: Number(form.salePrice.value || 0),
    florist,
    inventoryLocation: form.inventoryLocation.value === "pending" ? "pending" : "shop",
    createdBy: item.createdBy || currentStaff()?.name || "Production",
    quantityTotal: mode === "sku" ? quantity : 1,
    quantityAvailable: mode === "sku" ? quantity : 1,
    status: mode === "sku" ? (isCashDenomination || quantity > 0 ? "available" : "sold") : item.status || "available",
    trackQuantity: mode === "sku" ? !isCashDenomination : undefined,
    photo: mode === "floral" ? uploadedPhoto : null,
  });
  if (bouquetDetails) {
    const { denomination, noteCount, shape } = bouquetDetails;
    item.moneyBouquet = { denomination, noteCount, shape };
  } else {
    delete item.moneyBouquet;
  }
  if (flowerDetails) item.flowerBouquet = flowerDetails.flowerBouquet;
  else delete item.flowerBouquet;
  if (giftDetails) item.giftProduct = giftDetails.giftProduct;
  else delete item.giftProduct;
  if (addOns.length) item.bouquetAddOns = addOns;
  else delete item.bouquetAddOns;
  rememberBouquetShape(bouquetDetails?.shape ?? flowerDetails?.flowerBouquet.shape);
  if (existingItem) syncSaleCostsForStock(item.id);

  if (!existingItem) state.stock.unshift(item);
  const productionLink = !existingItem ? completeProductionCodeLink(item) : null;
  selectedStockId = item.id;
  if (!existingItem) latestStockEntryId = item.id;
  editingStockId = "";
  if (wholesalePurchase) (state.wholesaleCashPurchases ||= []).unshift(wholesalePurchase);
  saveState();
  stockPhotoDraft = null;
  els.stockPhotoInput.value = "";
  form.reset();
  form.stockMode.value = mode;
  form.productionDate.value = today;
  form.quantity.value = "1";
  showSkuRestockHint(null);
  renderStockEntryMode();
  renderDropdowns();
  els.stockStatus.textContent = `${item.productCode} ${existingItem ? "ပြင်ပြီး" : "သိမ်းပြီး"}`;
  submitButton.disabled = false;
  renderStockPhotoDraft();
  renderAll();
  showActionNotice({
    type: "success",
    eyebrow: productionLink ? productionJobNumber(productionLink.order) : "Stock Record",
    confirmView: productionLink ? "production" : "",
    stickerStockId: mode === "floral" && !existingItem ? item.id : "",
    title: productionLink ? `${item.productCode} Code ချိတ်ပြီးပါပြီ` : existingItem ? "Stock ပြင်ပြီးပါပြီ" : "Stock ထည့်ပြီးပါပြီ",
    message: productionLink
      ? `${productionLink.sale.voucherNumber} voucher item နဲ့ Stock code ကို အလိုအလျောက်ချိတ်ပြီး Production Done လုပ်ထားပါပြီ။`
      : `${item.productCode} ကို အောင်မြင်စွာ ${existingItem ? "ပြင်ပြီး" : "သိမ်းပြီး"}ပါပြီ။`,
    details: [
      item.description || "Description မရှိပါ",
      `Production စတင်ချိန်: ${productionTimestampText(item)}`,
      item.itemType === "sku"
        ? isCashInventoryItem(item)
          ? "Non-stock · အရေအတွက်မကန့်သတ်ပါ"
          : `အရေအတွက်: ${item.quantityAvailable || 0} ခု`
        : Number(item.cashValue || 0) > 0
          ? isCashFloatTracked
            ? `ပန်းစည်းထဲငွေသား: ${money(item.cashValue)} · Float လက်ကျန်: ${money(cashFloatAvailableBalance())}`
            : `ပန်းစည်းထဲငွေသား: ${money(item.cashValue)}`
          : `ရောင်းဈေး: ${money(item.salePrice)}`,
      "Cloud ကို အလိုအလျောက် Sync လုပ်နေပါသည်",
    ],
  });
}

function editStock(id) {
  if (!hasPermission("stock")) return;
  const item = state.stock.find((stockItem) => stockItem.id === id);
  if (!item) return;

  editingStockId = id;
  editStockPhotoDraft = null;
  populateSelect(els.editStockFlorist, stockFloristOptions(), "Choose florist");
  renderStockEditCategoryOptions(item.category, item.subCategory || "");
  renderStockBouquetFields(els.stockEditForm, false, false);
  const bouquet = editableMoneyBouquet(item);
  els.stockEditForm.bouquetNoteCount.value = bouquet?.noteCount || "";
  renderBouquetShapeOptions(els.stockEditForm, bouquet?.shape || item.flowerBouquet?.shape || "");
  els.stockEditForm.customBouquetShape.value = "";
  els.stockEditForm.bloomCount.value = item.flowerBouquet?.bloomCount ?? item.giftProduct?.quantity ?? "";
  els.stockEditForm.giftToyPresence.value = item.giftProduct?.toyPresence ?? "";
  els.stockEditForm.giftOtherName.value = item.giftProduct?.otherName ?? "";
  els.stockEditForm.productCode.value = item.productCode;
  els.stockEditForm.productionDate.value = item.productionDate;
  els.stockEditForm.inventoryLocation.value = item.inventoryLocation === "pending" ? "pending" : "shop";
  els.stockEditForm.description.value = stockDescriptionWithoutAddOns(item);
  const addOnPanel = els.stockEditForm.querySelector("[data-bouquet-add-ons]");
  addOnPanel.hidden = item.itemType === "sku";
  addOnPanel.disabled = addOnPanel.hidden;
  loadBouquetAddOns(els.stockEditForm, addOnPanel.hidden ? [] : item.bouquetAddOns);
  els.stockEditForm.paperColor.value = item.paperColor;
  els.stockEditForm.cashValue.value = Number(item.cashValue || 0) || "";
  els.stockEditForm.unitCost.value = item.itemType === "sku" ? stockUnitCost(item) || "" : "";
  els.stockEditForm.salePrice.value = item.salePrice || "";
  els.stockEditForm.florist.value = item.florist;
  els.stockEditForm.florist.required = item.itemType !== "sku";
  els.editStockUnitCostField.hidden = item.itemType !== "sku";
  const canEditQuantity = isQuantityTrackedSku(item);
  const quantityCorrection = skuQuantityCorrection(item, item.quantityTotal);
  els.editStockQuantityField.hidden = !canEditQuantity;
  els.stockEditForm.quantity.required = canEditQuantity;
  els.stockEditForm.quantity.value = canEditQuantity ? Number(item.quantityTotal || 0) : "";
  els.editStockQuantityHint.textContent = canEditQuantity
    ? `ရောင်းပြီး ${quantityCorrection.soldQuantity} ခု · လက်ရှိလက်ကျန် ${Number(item.quantityAvailable || 0)} ခု · ရောင်းပြီးသားထက် မနည်းရပါ`
    : "ရောင်းပြီးသားအရေအတွက်ထက် မနည်းရပါ";
  renderEditStockCashValueField();
  renderEditStockPhotoDraft();
  els.stockStatus.textContent = `${item.productCode} ပြင်နေသည်`;
  openModal(els.stockEditModal);
  els.stockEditForm.productCode.focus();
}

async function saveStockEdit(form) {
  if (!hasPermission("stock") || !editingStockId) return;
  const item = state.stock.find((stockItem) => stockItem.id === editingStockId);
  if (!item) return;
  const addOns = item.itemType === "sku" ? [] : readBouquetAddOns(form);
  if (!addOns) {
    els.stockStatus.textContent = "Add-on ပစ္စည်းနဲ့ အရေအတွက်ကို ဖြည့်ပါ";
    return;
  }

  const productCode = normalizeCode(form.productCode.value);
  if (state.stock.some((stockItem) => stockItem.productCode === productCode && stockItem.id !== editingStockId)) {
    els.stockStatus.textContent = "Code duplicate ဖြစ်နေသည်";
    return;
  }

  const isCashBouquet =
    item.itemType !== "sku" &&
    isMoneyBouquetCategory(form.category.value);
  const isCashFloatTracked =
    isCashBouquet && normalizeDateValue(form.productionDate.value) >= CASH_FLOAT_START_DATE;
  const structuredBouquet = isCashBouquet && Boolean(editableMoneyBouquet(item));
  const bouquetDetails = structuredBouquet ? readMoneyBouquetFields(form) : null;
  const isFlowerBouquet = Boolean(item.flowerBouquet && flowerBouquetLayout(form.category.value));
  const flowerDetails = isFlowerBouquet ? readFlowerBouquetFields(form) : null;
  const giftKind = item.giftProduct ? giftProductKind(form.category.value) : "";
  const giftDetails = giftKind ? readGiftProductFields(form, giftKind) : null;
  if (giftKind && !giftDetails) {
    els.stockStatus.textContent = "ပစ္စည်းအမျိုးအစားနဲ့ လိုအပ်တဲ့ အချက်တွေကို ဖြည့်ပါ";
    return;
  }
  if (isFlowerBouquet && !flowerDetails) {
    els.stockStatus.textContent = "ပန်းအမျိုးအစားနဲ့ လိုအပ်တဲ့ အရေအတွက်ကို ဖြည့်ပါ";
    (form.bloomCount.required ? form.bloomCount : form.subCategory).focus();
    return;
  }
  const cashValue = structuredBouquet ? bouquetDetails?.cashValue || 0 : isCashBouquet ? Number(form.cashValue.value || 0) : 0;
  const unitCost = item.itemType === "sku" ? Math.max(0, Number(form.unitCost.value || 0)) : cashValue;
  const florist = item.itemType === "sku" ? "" : form.florist.value;
  const quantityCorrection = isQuantityTrackedSku(item)
    ? skuQuantityCorrection(item, form.quantity.value)
    : null;
  const availableCashFloat = cashFloatAvailableBalance(item.id);
  if (quantityCorrection && !quantityCorrection.valid) {
    els.stockStatus.textContent = `စုစုပေါင်းအဝယ်အရေအတွက်သည် ရောင်းပြီးသား ${quantityCorrection.soldQuantity} ခုထက် မနည်းရပါ`;
    form.quantity.focus();
    return;
  }
  if (isCashBouquet && cashValue <= 0) {
    els.stockStatus.textContent = structuredBouquet
      ? "ငွေစက္ကူတန်ဖိုး၊ အရွက်ရေနဲ့ ပုံစံကို မှန်ကန်စွာ ရွေးပါ"
      : "ပန်းစည်းထဲထည့်သည့် ငွေသားပမာဏထည့်ပါ";
    (structuredBouquet ? form.subCategory : form.cashValue).focus();
    return;
  }
  if (isCashFloatTracked && cashValue > availableCashFloat) {
    els.stockStatus.textContent = `Production Cash Float မလုံလောက်ပါ — လက်ကျန် ${money(availableCashFloat)}`;
    (structuredBouquet ? form.bouquetNoteCount : form.cashValue).focus();
    return;
  }

  const previousPhoto = item.photo || null;
  let nextPhoto = previousPhoto;
  const category = form.category.value;
  const subCategory = form.subCategory.value;
  const paperColor = item.itemType === "sku" ? "-" : form.paperColor.value.trim();
  const structuredDescription = bouquetDetails?.description ?? flowerDetails?.description ?? giftDetails?.description;
  const description = describeBouquetWithAddOns(structuredDescription ?? form.description.value.trim(), addOns, structuredDescription ? paperColor : "");
  const submitButton = form.querySelector('button[type="submit"]');
  if (item.itemType !== "sku" && editStockPhotoDraft?.blob) {
    submitButton.disabled = true;
    els.stockStatus.textContent = "Photo အသစ် upload တင်နေပါတယ်…";
    try {
      nextPhoto = await uploadStockPhoto(editStockPhotoDraft, item.id, productCode);
    } catch (error) {
      submitButton.disabled = false;
      els.stockStatus.textContent = error?.message || "Photo upload မရပါ။ ပြင်ဆင်ချက်မသိမ်းရသေးပါ";
      return;
    }
  } else if (editStockPhotoDraft?.remove) {
    nextPhoto = null;
  }

  if (quantityCorrection?.valid) {
    const previousQuantity = Number(item.quantityAvailable || 0);
    const previousCost = skuInventoryUnitCost(item);
    if (unitCost !== stockUnitCost(item)) item.skuAverageUnitCost = unitCost;
    const quantity = quantityCorrection.quantityAvailable - previousQuantity;
    const value = quantityCorrection.quantityAvailable * skuInventoryUnitCost(item) - previousQuantity * previousCost;
    if (quantity || value) {
      (item.skuStockChanges ||= []).push({ date: yangonCalendarDate(), quantity, value });
    }
  }
  Object.assign(item, {
    productCode,
    productionDate: normalizeDateValue(form.productionDate.value),
    description,
    category,
    subCategory,
    paperColor,
    productionCost: unitCost,
    unitCost,
    cashValue,
    salePrice: Number(form.salePrice.value || 0),
    florist,
    inventoryLocation: form.inventoryLocation.value === "pending" ? "pending" : "shop",
    photo: item.itemType === "sku" ? null : nextPhoto,
  });
  if (bouquetDetails) {
    const { denomination, noteCount, shape } = bouquetDetails;
    item.moneyBouquet = { denomination, noteCount, shape };
  } else if (!isCashBouquet) {
    delete item.moneyBouquet;
  }
  if (flowerDetails) item.flowerBouquet = flowerDetails.flowerBouquet;
  else if (!isFlowerBouquet) delete item.flowerBouquet;
  if (giftDetails) item.giftProduct = giftDetails.giftProduct;
  else delete item.giftProduct;
  if (addOns.length) item.bouquetAddOns = addOns;
  else delete item.bouquetAddOns;
  rememberBouquetShape(bouquetDetails?.shape ?? flowerDetails?.flowerBouquet.shape);
  if (isCashInventoryItem(item)) {
    item.quantityTotal = 0;
    item.quantityAvailable = 0;
    item.status = "available";
    item.trackQuantity = false;
  } else if (item.itemType === "sku" && quantityCorrection?.valid) {
    item.quantityTotal = quantityCorrection.quantityTotal;
    item.quantityAvailable = quantityCorrection.quantityAvailable;
    item.status = item.quantityAvailable > 0 ? "available" : "sold";
    item.trackQuantity = true;
  }
  syncSaleCostsForStock(item.id);

  selectedStockId = item.id;
  editingStockId = "";
  editStockPhotoDraft = null;
  saveState();
  closeModal(els.stockEditModal);
  submitButton.disabled = false;
  if (previousPhoto?.key && previousPhoto.key !== nextPhoto?.key) {
    deleteStockPhoto(previousPhoto).catch((error) => console.warn("Old stock photo cleanup failed", error));
  }
  els.stockStatus.textContent = `${item.productCode} ပြင်ပြီး`;
  renderAll();
  showActionNotice({
    type: "success",
    eyebrow: "Stock Record",
    title: "Stock ပြင်ပြီးပါပြီ",
    message: `${item.productCode} ရဲ့ အချက်အလက်များကို သိမ်းပြီးပါပြီ။`,
    details: [
      item.description || "Description မရှိပါ",
      ...(quantityCorrection?.valid
        ? [
            `အဝယ်စုစုပေါင်း: ${quantityCorrection.quantityTotal} ခု`,
            `ရောင်းပြီး: ${quantityCorrection.soldQuantity} ခု · လက်ကျန်: ${quantityCorrection.quantityAvailable} ခု`,
          ]
        : []),
      "Cloud ကို အလိုအလျောက် Sync လုပ်နေပါသည်",
    ],
  });
}

function renderSaleItemMode() {
  const mode = els.saleItemType.value || "stock";
  document.querySelectorAll("[data-item-mode]").forEach((node) => {
    node.hidden = false;
  });
  document.querySelectorAll("[data-sale-item-mode]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.saleItemMode === mode);
  });
  els.saleProductCode.placeholder = "Product code / SKU (optional)";
  els.manualDescription.placeholder = "Code မရှိရင် Item အမည်ရေးပါ";
  if (activeRenderView === "sale") renderSaleCodeOptions();
  renderStockLookup();
}

function stockUnitCost(stockItem) {
  const bouquetCash = Number(stockItem?.cashValue || 0);
  if (bouquetCash > 0) return bouquetCash;
  if (stockItem?.itemType === "sku") {
    const cost = Math.max(0, Number(stockItem.unitCost ?? stockItem.productionCost ?? 0));
    return Number.isInteger(cost) || String(stockItem.category || "").trim() === "ငွေသား" ? cost : Math.round(cost / 10) * 10;
  }
  const isLegacyMoneyBouquet = stockItem?.itemType !== "sku" && isMoneyBouquetCategory(stockItem?.category);
  return isLegacyMoneyBouquet ? Number(stockItem?.productionCost || stockItem?.unitCost || 0) : 0;
}

function skuInventoryUnitCost(stockItem) {
  const cost = Number(stockItem.skuAverageUnitCost ?? stockItem.unitCost ?? stockItem.productionCost ?? 0);
  return Number.isFinite(cost) && cost > 0 ? cost : 0;
}

function saleStockUnitCost(stockItem) {
  if (isCashInventoryItem(stockItem)) {
    return Math.max(0, Number(stockItem?.unitCost || stockItem?.productionCost || stockItem?.salePrice || 0));
  }
  return stockUnitCost(stockItem);
}

function savedSaleItemUnitCost(item) {
  const quantity = Math.max(1, Number(item?.quantity || 1));
  const pendingBouquetCash = Math.max(0, Number(item?.pendingBouquetCash || 0));
  if (pendingBouquetCash) return pendingBouquetCash;
  const savedUnitCost = Math.max(0, Number(item?.unitCost || 0));
  if (savedUnitCost) return savedUnitCost;
  return Math.max(0, Number(item?.cost || 0)) / quantity;
}

function resolvedSaleItemCostState(item, stockItem) {
  if (Number.isFinite(item?.skuCostAtSale) && item.skuCostAtSale >= 0) {
    return { unitCost: item.skuCostAtSale, pendingBouquetCash: 0, costSource: "sku-at-sale" };
  }
  if (item?.costSource === "sku-unverified") {
    const quantity = Math.max(1, Number(item.quantity || 1));
    const unitCost = Math.max(0, Number(item.unitCost || Number(item.cost || 0) / quantity));
    return { unitCost, pendingBouquetCash: 0, costSource: "sku-unverified" };
  }
  const stockCost = stockItem ? saleStockUnitCost(stockItem) : 0;
  const pendingCost = savedSaleItemUnitCost(item);
  const unitCost = stockCost > 0 ? stockCost : pendingCost;
  return {
    unitCost,
    pendingBouquetCash: pendingCost,
    costSource: stockCost > 0 ? "stock" : unitCost > 0 ? "pending-cash" : stockItem ? "stock" : "missing",
  };
}

function finalizeSkuSaleItem(item, stockItem, originalItem) {
  if (!isQuantityTrackedSku(stockItem) || item.stockId !== stockItem.id) return { ...item };
  // Restoring or editing a saved line keeps its historical unit cost. A new line
  // uses the current average when committing the voucher.
  const original = originalItem?.stockId === stockItem.id && (
    Number.isFinite(originalItem.skuCostAtSale) || originalItem.costSource === "sku-unverified"
  ) ? originalItem : null;
  const finalized = { ...item };
  if (original?.costSource === "sku-unverified") {
    delete finalized.skuCostAtSale;
    delete finalized.skuInventoryUnitCostAtSale;
    finalized.unitCost = resolvedSaleItemCostState(original, stockItem).unitCost;
    finalized.costSource = "sku-unverified";
  } else {
    finalized.skuCostAtSale = original?.skuCostAtSale ?? stockUnitCost(stockItem);
    finalized.skuInventoryUnitCostAtSale = original
      ? (original.skuInventoryUnitCostAtSale ?? original.skuCostAtSale)
      : skuInventoryUnitCost(stockItem);
    finalized.unitCost = finalized.skuCostAtSale;
    finalized.costSource = "sku-at-sale";
  }
  finalized.cost = finalized.unitCost * Math.max(1, Number(item.quantity || 1));
  finalized.pendingBouquetCash = 0;
  return finalized;
}

function buildStockCostLookup(stockItems) {
  const byId = new Map();
  const byCode = new Map();
  const firstById = new Map();
  const firstByCode = new Map();
  (stockItems || []).forEach((item) => {
    const code = normalizeCode(item.productCode);
    byId.set(item.id, item);
    if (code) byCode.set(code, item);
    // Preserve find()'s first-match semantics for legacy duplicate identifiers.
    if (!firstById.has(item.id)) firstById.set(item.id, item);
    if (!firstByCode.has(code)) firstByCode.set(code, item);
  });
  return { byId, byCode, firstById, firstByCode };
}

function repairSaleItemCostsFromStock(items, stockItems = state.stock, lookup = buildStockCostLookup(stockItems), saved = false) {
  const stockById = lookup.byId;
  const stockByCode = lookup.byCode;
  let changed = false;
  (items || []).forEach((item) => {
    const code = normalizeCode(item.productCode);
    const stockItem = (item.stockId && stockById.get(item.stockId)) || stockByCode.get(code);
    if (saved && !Number.isFinite(item.skuCostAtSale) && item.costSource !== "sku-unverified" &&
        (stockItem
          ? isQuantityTrackedSku(stockItem) && Boolean(item.stockId || item.type === "stock" || item.type === "sku_stock")
          : item.type === "sku_stock" && !code.startsWith("MM"))) {
      item.costSource = "sku-unverified";
      changed = true;
    }
    const resolved = resolvedSaleItemCostState(item, stockItem);
    const unitCost = resolved.unitCost;
    const quantity = Math.max(1, Number(item.quantity || 1));
    const totalCost = unitCost * quantity;
    const costSource = resolved.costSource;
    const pendingBouquetCash = costSource === "pending-cash" ? unitCost : Math.max(0, Number(item.pendingBouquetCash || 0));
    if (
      Number(item.unitCost || 0) === unitCost &&
      Number(item.cost || 0) === totalCost &&
      item.costSource === costSource &&
      Number(item.pendingBouquetCash || 0) === pendingBouquetCash
    ) return;
    item.unitCost = unitCost;
    item.cost = totalCost;
    item.costSource = costSource;
    item.pendingBouquetCash = pendingBouquetCash;
    changed = true;
  });
  return changed;
}

function saleItemCostLabel(item) {
  const source = item.costSource || (item.stockId ? "stock" : Number(item.cost || 0) ? "estimated" : "missing");
  if (source === "sku-at-sale") return `<span class="cost-source actual">ရောင်းချိန် ဝယ်ရင်းဈေး</span>`;
  if (source === "sku-unverified") return `<span class="cost-source estimated">ဝယ်ရင်းဈေး ပြန်စစ်ရန်</span>`;
  if (source === "stock") return `<span class="cost-source actual">Actual</span>`;
  if (source === "pending-cash") return `<span class="cost-source estimated">Bouquet Cash</span>`;
  if (source === "estimated") return `<span class="cost-source estimated">Estimated</span>`;
  return `<span class="cost-source missing">No cost</span>`;
}

function renderStockLookup() {
  const mode = "all";
  const rawQuery = els.saleProductCode.value.trim();
  const code = normalizeCode(rawQuery || "");
  if (els.saleMovePendingToShopOption) els.saleMovePendingToShopOption.hidden = true;
  if (els.saleMovePendingToShop) els.saleMovePendingToShop.checked = false;
  els.stockLookupDetails.hidden = !rawQuery;
  if (!rawQuery) {
    els.stockLookupDetails.replaceChildren();
    return;
  }

  const pool = state.stock;
  const stockItem = pool.find((item) => item.productCode === code);
  if (!stockItem) {
    const query = rawQuery.toLowerCase();
    const matches = pool
      .filter((item) => `${item.productCode} ${item.description} ${item.category} ${item.subCategory}`.toLowerCase().includes(query))
      .slice(0, 6);
    els.stockLookupDetails.innerHTML = matches.length
      ? `
        <div class="lookup-result-list">
          ${matches
            .map(
              (item) => `
                <button type="button" class="lookup-result-button" data-select-stock-code="${escapeHtml(item.productCode)}">
                  <strong>${escapeHtml(item.productCode)}</strong>
                  <span>${escapeHtml(item.description || "-")}</span>
                  <small>${escapeHtml(inventoryLocationLabel(item.inventoryLocation))} • ${item.itemType === "sku" ? isCashInventoryItem(item) ? `Non-stock • ${money(item.salePrice)}` : `Qty ${escapeHtml(item.quantityAvailable || 0)} • ${money(item.salePrice)}` : escapeHtml(item.status || "available")}</small>
                </button>
              `
            )
            .join("")}
        </div>
      `
      : `<span class="danger-text">ဒီ Product Code / SKU ကို stock ထဲမတွေ့ပါ။ မရှိသေးတဲ့ item ဆို Description, Amount, Cost နဲ့ manual ထည့်ပါ။</span>`;
    return;
  }

  if (!isShopInventoryItem(stockItem)) {
    els.stockLookupDetails.innerHTML = `<span class="pending-stock-lookup"><strong>${escapeHtml(stockItem.productCode)}</strong> က ဆိုင်ထဲမရောက်သေးသော Inventory မှာရှိနေပါတယ်။ အောက်က option ကိုရွေးပြီး Voucher နဲ့တစ်ခါတည်း Shop Inventory သို့ ရွှေ့နိုင်ပါတယ်။</span>`;
    if (els.saleMovePendingToShopOption) els.saleMovePendingToShopOption.hidden = false;
    if (!Number(els.saleItemPrice.value || 0) && stockItem.salePrice) {
      els.saleItemPrice.value = stockItem.salePrice;
    }
    const unitCost = saleStockUnitCost(stockItem);
    if (!Number(els.saleItemCost.value || 0) && unitCost) {
      els.saleItemCost.value = unitCost;
    }
    if (els.saleRequiresCode) els.saleRequiresCode.checked = true;
    if (!els.manualDescription.value) els.manualDescription.value = stockItem.description || "";
    return;
  }

  if (!Number(els.saleItemPrice.value || 0) && stockItem.salePrice) {
    els.saleItemPrice.value = stockItem.salePrice;
  }
  const unitCost = saleStockUnitCost(stockItem);
  if (!Number(els.saleItemCost.value || 0) && unitCost) {
    els.saleItemCost.value = unitCost;
  }
  if (els.saleRequiresCode) els.saleRequiresCode.checked = true;
  if (!els.manualDescription.value) {
    els.manualDescription.value = stockItem.description || "";
  }
  els.stockLookupDetails.innerHTML = `
    ${stockItem.photo?.key ? `<button class="stock-lookup-photo" type="button" data-open-stock-photo="${escapeHtml(stockItem.id)}"><img src="${escapeHtml(stockPhotoUrl(stockItem.photo))}" alt="${escapeHtml(stockItem.productCode)} ပန်းစည်းပုံ" /></button>` : ""}
    <span class="stock-lookup-line">
      <strong>${escapeHtml(stockItem.productCode)}</strong>
      <span>${escapeHtml(stockItem.description || "-")}</span>
      ${
        stockItem.itemType === "sku"
          ? isCashInventoryItem(stockItem)
            ? `<span>Non-stock · အရေအတွက်မကန့်သတ်ပါ</span><span>Price: ${money(stockItem.salePrice)}</span><span>Cost: ${money(unitCost)}</span>`
            : `<span>Available: ${escapeHtml(stockItem.quantityAvailable || 0)}</span><span>Price: ${money(stockItem.salePrice)}</span><span>Cost: ${money(unitCost)}</span>`
          : `<span>Paper: ${escapeHtml(stockItem.paperColor || "-")}</span><span>Status: ${escapeHtml(stockItem.status || "available")}</span><span>Cost: ${money(unitCost)}</span>`
      }
    </span>
  `;
}

function clearSaleItemInputs() {
  editingSaleItemId = "";
  els.saleItemType.value = "stock";
  els.saleProductCode.value = "";
  els.manualDescription.value = "";
  els.saleItemQty.value = "1";
  els.saleItemPrice.value = "0";
  els.saleItemCost.value = "0";
  if (els.saleRequiresCode) els.saleRequiresCode.checked = false;
  if (els.saleMovePendingToShop) els.saleMovePendingToShop.checked = false;
  if (els.saleMovePendingToShopOption) els.saleMovePendingToShopOption.hidden = true;
  setButtonIconLabel(els.addSaleItemButton, "plus", "Item ထည့်မယ်");
  if (els.cancelSaleItemEditButton) els.cancelSaleItemEditButton.hidden = true;
  renderSaleItemMode();
}

function upsertSaleItem(item) {
  const index = editingSaleItemId ? saleItems.findIndex((entry) => entry.id === editingSaleItemId) : -1;
  if (index >= 0) {
    if (item.requiresCode && !item.productCode && Array.isArray(saleItems[index].productionPhotos)) {
      item.productionPhotos = saleItems[index].productionPhotos;
    }
    saleItems[index] = item;
  }
  else saleItems.push(item);
}

function editSaleItem(id) {
  if (salePhotoUploadInProgress()) return;
  const item = saleItems.find((entry) => entry.id === id);
  if (!item) return;
  editingSaleItemId = id;
  els.saleItemType.value = item.type === "sku_stock" ? "sku" : item.type === "manual" ? "manual" : "stock";
  els.saleProductCode.value = item.productCode || "";
  els.manualDescription.value = item.description || "";
  els.saleItemQty.value = Math.max(1, Number(item.quantity || 1));
  els.saleItemPrice.value = Number(item.unitPrice ?? (Number(item.price || 0) / Math.max(1, Number(item.quantity || 1)))) || 0;
  els.saleItemCost.value = Number(item.unitCost ?? (Number(item.cost || 0) / Math.max(1, Number(item.quantity || 1)))) || 0;
  if (els.saleRequiresCode) els.saleRequiresCode.checked = saleItemRequiresCode(item);
  if (els.saleMovePendingToShop) els.saleMovePendingToShop.checked = Boolean(item.moveToShopOnSale);
  if (els.saleMovePendingToShopOption) els.saleMovePendingToShopOption.hidden = !item.moveToShopOnSale;
  setButtonIconLabel(els.addSaleItemButton, "check", "Item ပြင်ပြီးသိမ်းမယ်");
  if (els.cancelSaleItemEditButton) els.cancelSaleItemEditButton.hidden = false;
  renderSaleItemMode();
  els.saleStatus.textContent = `${item.productCode || item.description || "Item"} ပြင်နေသည်`;
  els.manualDescription.focus();
}

function originalSavedSaleItem(itemId) {
  if (!editingSaleId) return null;
  return state.sales.find((sale) => sale.id === editingSaleId)?.items?.find((item) => item.id === itemId) || null;
}

function availableSkuQuantityForVoucher(stockItem, draftItems, savedItems, editingItemId = "") {
  const units = (items) => items.reduce((sum, item) =>
    sum + (item.type === "sku_stock" && item.stockId === stockItem.id ? Number(item.quantity ?? 1) : 0), 0);
  return Number(stockItem.quantityAvailable || 0) + units(savedItems) -
    units(draftItems.filter((item) => item.id !== editingItemId));
}

function editedVoucherItems() {
  return (editingSaleId && state.sales.find((sale) => sale.id === editingSaleId)?.items) || [];
}

function applyFulfillmentMethodPreset() {
  if (els.fulfillmentMethod.value === "walkin") {
    els.fulfillmentDate.value = els.saleForm.saleDate.value || today;
    els.fulfillmentStatus.value = "delivered";
    return;
  }

  if (els.fulfillmentStatus.value === "delivered") {
    els.fulfillmentStatus.value = "pending";
  }
}

function syncSaleOrderFields() {
  const isOrder = els.fulfillmentMethod.value !== "walkin";
  const showOrderFields = isOrder || els.fulfillmentStatus.value !== defaultFulfillmentStatus ||
    els.fulfillmentDate.value !== els.saleForm.saleDate.value;
  els.saleForm.querySelectorAll("[data-cashier-order-field]").forEach((field) => {
    field.hidden = !showOrderFields;
  });
  const { customerName, customerPhone, customerAddress } = els.saleForm.elements;
  document.querySelector("#saleCustomerDetails").open =
    isOrder || [customerName, customerPhone, customerAddress].some((field) => field.value.trim());
}

function addSaleItem() {
  if (!hasPermission("sale")) return;
  const wasEditing = Boolean(editingSaleItemId);
  const productCode = normalizeCode(els.saleProductCode.value);
  const stockItem = productCode ? state.stock.find((item) => item.productCode === productCode) : null;
  const description = els.manualDescription.value.trim();
  const price = Number(els.saleItemPrice.value || 0);
  const unitCostInput = Math.max(0, Number(els.saleItemCost.value || 0));
  const quantity = Math.max(1, Number(els.saleItemQty.value || 1));
  const stockCost = stockItem ? saleStockUnitCost(stockItem) : 0;
  const resolvedUnitCost = stockCost > 0 ? stockCost : unitCostInput;
  const editedItem = editingSaleItemId ? saleItems.find((item) => item.id === editingSaleItemId) : null;
  const pendingBouquetCash = stockCost > 0
    ? Math.max(0, Number(editedItem?.pendingBouquetCash || 0))
    : unitCostInput;
  const resolvedCostSource = stockCost > 0 ? "stock" : unitCostInput > 0 ? "pending-cash" : stockItem ? "stock" : "missing";
  // For manually entered cashier items, the explicit checkbox is authoritative.
  // Stock/product-code entries still require a code automatically.
  const requiresCode = Boolean(stockItem || productCode || els.saleRequiresCode?.checked);
  const moveToShopOnSale = Boolean(stockItem && !isShopInventoryItem(stockItem) && els.saleMovePendingToShop?.checked);
  const itemId = editingSaleItemId || uid("item");

  if (stockItem && !isShopInventoryItem(stockItem)) {
    if (!moveToShopOnSale) {
      els.saleStatus.textContent = "ဒီ Product Code က ဆိုင်ထဲမရောက်သေးပါ။ ‘ဆိုင်ထဲသို့ရွှေ့မည်’ ကိုရွေးပါ";
      return;
    }
  }

  if (!price) {
    els.saleStatus.textContent = "Item amount ထည့်ပါ";
    return;
  }

  if (stockItem?.itemType === "sku") {
    const originalItem = originalSavedSaleItem(itemId);
    const availableQuantity = availableSkuQuantityForVoucher(stockItem, saleItems, editedVoucherItems(), itemId);
    if (isQuantityTrackedSku(stockItem) && (!Number.isSafeInteger(quantity) || availableQuantity < quantity)) {
      els.saleStatus.textContent = `SKU ပြင်နိုင်တဲ့အရေအတွက် ${availableQuantity} ခုပဲရှိပါတယ်`;
      return;
    }

    const skuLine = {
      id: itemId,
      type: "sku_stock",
      stockId: stockItem.id,
      productCode,
      description: description || stockItem.description || productCode,
      quantity,
      price: price * quantity,
      unitPrice: price,
      unitCost: resolvedUnitCost,
      cost: resolvedUnitCost * quantity,
      pendingBouquetCash,
      costSource: resolvedCostSource,
      requiresCode: true,
      moveToShopOnSale,
    };
    upsertSaleItem(originalItem?.stockId === stockItem.id ? finalizeSkuSaleItem(skuLine, stockItem, originalItem) : skuLine);
  } else if (stockItem) {
    const alreadyAdded = saleItems.some((item) => item.id !== editingSaleItemId && item.productCode === productCode);
    const soldToCurrentVoucher = editingSaleId && stockItem.saleId === editingSaleId;
    if (stockItem.status === "reserved") {
      els.saleStatus.textContent = "ဒီ Product Code ကို Customer အတွက် Reserved လုပ်ထားပါတယ်။ Inventory မှာ Available ပြန်ထားပြီးမှ ရောင်းပါ";
      return;
    }
    if ((stockItem.status === "sold" && !soldToCurrentVoucher) || alreadyAdded) {
      els.saleStatus.textContent = "ဒီ Product Code က ရောင်းပြီးသား / voucher ထဲပါပြီးသားဖြစ်သည်";
      return;
    }

    upsertSaleItem({
      id: itemId,
      type: "stock",
      stockId: stockItem.id,
      productCode,
      description: description || stockItem.description || productCode,
      quantity,
      price: price * quantity,
      unitPrice: price,
      unitCost: resolvedUnitCost,
      cost: resolvedUnitCost * quantity,
      pendingBouquetCash,
      costSource: resolvedCostSource,
      requiresCode: true,
      moveToShopOnSale,
    });
  } else {
    if (!description) {
      els.saleStatus.textContent = productCode ? "ဒီ Code ကိုမတွေ့ပါ။ Manual အဖြစ်ထည့်ရန် Description ထည့်ပါ" : "Description ထည့်ပါ";
      return;
    }

    upsertSaleItem({
      id: itemId,
      type: "manual",
      stockId: "",
      productCode,
      description,
      quantity,
      price: price * quantity,
      unitPrice: price,
      unitCost: unitCostInput,
      cost: unitCostInput * quantity,
      pendingBouquetCash: unitCostInput,
      costSource: unitCostInput ? "pending-cash" : "missing",
      requiresCode,
    });
  }

  clearSaleItemInputs();
  els.saleStatus.textContent = wasEditing ? "Item ပြင်ပြီး" : "Item ထည့်ပြီး";
  renderSaleItems();
  setSaleStep("items");
}

function removeSaleItem(id) {
  saleItems = saleItems.filter((item) => item.id !== id);
  if (editingSaleItemId === id) clearSaleItemInputs();
  renderSaleItems();
}

function linkSaleItemToStock(itemId) {
  if (!hasPermission("sale")) return;
  const item = saleItems.find((saleItem) => saleItem.id === itemId);
  const input = els.saleItemList.querySelector(`[data-link-stock-code="${itemId}"]`);
  const productCode = normalizeCode(input?.value || "");
  if (!item || !productCode) {
    els.saleStatus.textContent = "Link လုပ်ရန် Product Code ထည့်ပါ";
    return;
  }

  const stockItem = state.stock.find((stock) => stock.productCode === productCode);
  if (!stockItem) {
    els.saleStatus.textContent = "ဒီ Product Code ကို Stock ထဲမတွေ့ပါ။ Stock ထဲအရင်ထည့်ပါ";
    return;
  }
  if (!isShopInventoryItem(stockItem)) {
    els.saleStatus.textContent = "ဒီ Product Code က ဆိုင်ထဲမရောက်သေးပါ။ Inventory မှာ ဆိုင်အရောင်းသို့ အရင်ရွှေ့ပါ";
    return;
  }

  const isSku = stockItem.itemType === "sku";
  const quantity = Math.max(1, Number(item.quantity || 1));
  const soldToCurrentVoucher = editingSaleId && stockItem.saleId === editingSaleId;
  const usedByOtherItem = saleItems.some(
    (saleItem) => saleItem.id !== itemId && (saleItem.stockId === stockItem.id || saleItem.productCode === productCode)
  );
  if (!isSku && stockItem.status === "reserved") {
    els.saleStatus.textContent = "ဒီ Product Code ကို Customer အတွက် Reserved လုပ်ထားပါတယ်။ Inventory မှာ Available ပြန်ထားပြီးမှ ရောင်းပါ";
    return;
  }
  if (!isSku && ((stockItem.status === "sold" && !soldToCurrentVoucher) || usedByOtherItem)) {
    els.saleStatus.textContent = "ဒီ Product Code က ရောင်းပြီးသား / voucher ထဲပါပြီးသားဖြစ်သည်";
    return;
  }
  const availableQuantity = availableSkuQuantityForVoucher(stockItem, saleItems, editedVoucherItems(), itemId);
  if (isQuantityTrackedSku(stockItem) && (!Number.isSafeInteger(quantity) || availableQuantity < quantity)) {
    els.saleStatus.textContent = `SKU လက်ကျန် ${availableQuantity} ခုပဲရှိပါတယ်`;
    return;
  }

  if (item.stockId !== stockItem.id) {
    delete item.skuCostAtSale;
    delete item.skuInventoryUnitCostAtSale;
    if (item.costSource === "sku-unverified" || item.costSource === "sku-at-sale") {
      item.unitCost = 0;
      item.cost = 0;
      item.costSource = "missing";
    }
  }
  item.type = isSku ? "sku_stock" : "stock";
  item.stockId = stockItem.id;
  item.productCode = productCode;
  item.description = stockItem.description || item.description;
  const resolvedCost = resolvedSaleItemCostState(item, stockItem);
  item.unitCost = resolvedCost.unitCost;
  item.cost = resolvedCost.unitCost * quantity;
  item.pendingBouquetCash = resolvedCost.pendingBouquetCash;
  item.costSource = resolvedCost.costSource;
  item.requiresCode = true;
  if (!Number(item.price || 0) && stockItem.salePrice) {
    item.unitPrice = Number(stockItem.salePrice || 0);
    item.price = item.unitPrice * quantity;
  }

  els.saleStatus.textContent = `${productCode} ကို voucher item နဲ့ link လုပ်ပြီး။ Save Voucher နှိပ်ပါ`;
  renderSaleItems();
}

function currentSaleDraftData() {
  return {
    id: activeSaleDraftId || uid("draft"),
    editingSaleId,
    saleDate: els.saleForm.saleDate.value || today,
    voucherNumber: els.saleForm.voucherNumber.value.trim(),
    salePerson: els.saleForm.salePerson.value,
    customerName: els.saleForm.elements.customerName.value.trim(),
    customerPhone: els.saleForm.elements.customerPhone.value.trim(),
    customerAddress: els.saleForm.elements.customerAddress.value.trim(),
    fulfillmentDate: els.fulfillmentDate.value || els.saleForm.saleDate.value || today,
    fulfillmentMethod: els.fulfillmentMethod.value,
    fulfillmentStatus: els.fulfillmentStatus.value,
    paymentType: els.salePaymentType.value,
    receivedAmount: "",
    paymentDate: els.paymentDate.value || today,
    paymentLines: pendingSalePayments({ includeCurrent: true }),
    discountAmount: currentSaleDiscountAmount(),
    discountReason: els.saleDiscountReason.value.trim(),
    note: currentSaleNote,
    items: saleItems.map((item) => ({ ...item })),
    updatedAt: new Date().toISOString(),
  };
}

function hasSaleDraftContent() {
  return Boolean(
    editingSaleId ||
      saleItems.length ||
      els.saleForm.voucherNumber.value.trim() ||
      els.saleForm.elements.customerName.value.trim() ||
      els.saleForm.elements.customerPhone.value.trim() ||
      els.saleForm.elements.customerAddress.value.trim() ||
      els.fulfillmentDate.value !== today ||
      els.fulfillmentMethod.value !== defaultFulfillmentMethod ||
      els.fulfillmentStatus.value !== defaultFulfillmentStatus ||
      salePaymentDraft.length ||
      els.receivedAmount.value ||
      currentSaleDiscountAmount() > 0 ||
      els.saleDiscountReason.value.trim() ||
      currentSaleNote
  );
}

function clearSaleForm() {
  editingSaleId = "";
  activeSaleDraftId = "";
  saleItems = [];
  salePaymentDraft = [];
  currentSaleNote = "";
  els.saleForm.reset();
  els.saleForm.saleDate.value = today;
  els.fulfillmentDate.value = today;
  els.fulfillmentMethod.value = defaultFulfillmentMethod;
  els.fulfillmentStatus.value = defaultFulfillmentStatus;
  els.paymentDate.value = today;
  els.receivedAmount.value = "";
  els.saleDiscountAmount.value = "0";
  els.saleDiscountReason.value = "";
  els.saleDiscountDetails.open = false;
  syncSaleOrderFields();
  clearSaleItemInputs();
  renderDropdowns();
  renderSaleItems();
  renderSalePaymentLines();
  renderSaleDrafts();
  clearProductionCompose();
  setSaleStep("info");
}

function holdSaleDraft({ silent = false } = {}) {
  if (!hasPermission("sale")) return false;
  if (salePhotoUploadInProgress()) return false;
  if (!hasSaleDraftContent()) {
    if (!silent) els.saleStatus.textContent = "Hold လုပ်ရန် voucher data မရှိသေးပါ";
    return false;
  }

  const draft = currentSaleDraftData();
  const index = state.saleDrafts.findIndex((item) => item.id === draft.id);
  if (index >= 0) state.saleDrafts[index] = draft;
  else state.saleDrafts.unshift({ ...draft, createdAt: new Date().toISOString() });
  activeSaleDraftId = draft.id;
  saveState();
  if (!silent) els.saleStatus.textContent = `${draft.voucherNumber || "Draft"} hold ထားပြီး`;
  renderSaleDrafts();
  return true;
}

function startNewVoucher() {
  if (salePhotoUploadInProgress()) return;
  if (hasSaleDraftContent()) holdSaleDraft({ silent: true });
  clearSaleForm();
  els.saleStatus.textContent = "New voucher စတင်ပါ";
}

function deleteActiveDraft() {
  if (!activeSaleDraftId) {
    if (!editingSaleId) removeProductionOrdersForVoucher(currentSaleDraftData());
    clearSaleForm();
    saveState();
    renderAll();
    els.saleStatus.textContent = "လက်ရှိ voucher draft ရှင်းပြီး";
    return;
  }

  const draft = state.saleDrafts.find((item) => item.id === activeSaleDraftId);
  if (draft) removeProductionOrdersForVoucher(draft);
  state.saleDrafts = state.saleDrafts.filter((item) => item.id !== activeSaleDraftId);
  clearSaleForm();
  saveState();
  els.saleStatus.textContent = `${draft?.voucherNumber || "Draft"} ဖျက်ပြီး`;
  renderAll();
}

function openSaleDraft(id) {
  if (salePhotoUploadInProgress()) return;
  if (hasSaleDraftContent() && activeSaleDraftId !== id) holdSaleDraft({ silent: true });
  const draft = state.saleDrafts.find((item) => item.id === id);
  if (!draft) return;
  activeSaleDraftId = id;
  editingSaleId = draft.editingSaleId || "";
  saleItems = (draft.items || []).map((item) => ({ ...item }));
  repairSaleItemCostsFromStock(saleItems);
  salePaymentDraft = (draft.paymentLines || []).map((payment) => ({ ...payment }));
  els.saleForm.saleDate.value = draft.saleDate || today;
  els.saleForm.voucherNumber.value = draft.voucherNumber || "";
  renderSalePerson(draft.salePerson || "");
  els.saleForm.elements.customerName.value = draft.customerName || "";
  els.saleForm.elements.customerPhone.value = draft.customerPhone || "";
  els.saleForm.elements.customerAddress.value = draft.customerAddress || "";
  els.fulfillmentDate.value = draft.fulfillmentDate || draft.saleDate || today;
  els.fulfillmentMethod.value = draft.fulfillmentMethod || defaultFulfillmentMethod;
  els.fulfillmentStatus.value = draft.fulfillmentStatus || defaultFulfillmentStatus;
  els.salePaymentType.value = draft.paymentType || "Cash";
  els.receivedAmount.value = draft.receivedAmount || "";
  els.paymentDate.value = draft.paymentDate || today;
  els.saleDiscountAmount.value = Number(draft.discountAmount || 0) || "0";
  els.saleDiscountReason.value = draft.discountReason || "";
  els.saleDiscountDetails.open = currentSaleDiscountAmount() > 0 || Boolean(draft.discountReason);
  currentSaleNote = String(draft.note || "").trim();
  syncSaleOrderFields();
  els.saleStatus.textContent = `${draft.voucherNumber || "Draft"} ပြန်ဖွင့်ထားသည်`;
  renderSaleItems();
  renderSalePaymentLines();
  renderSaleDrafts();
  setSaleStep(saleItems.length ? "items" : "info");
}

function deleteSaleDraft(id) {
  const draft = state.saleDrafts.find((item) => item.id === id);
  if (draft) removeProductionOrdersForVoucher(draft);
  state.saleDrafts = state.saleDrafts.filter((item) => item.id !== id);
  if (activeSaleDraftId === id) clearSaleForm();
  saveState();
  els.saleStatus.textContent = `${draft?.voucherNumber || "Draft"} draft ဖျက်ပြီး`;
  renderAll();
}

function renderSaleDrafts() {
  els.draftList.innerHTML = state.saleDrafts.length
    ? state.saleDrafts
        .map((draft) => {
          const subtotal = (draft.items || []).reduce((sum, item) => sum + Number(item.price || 0), 0);
          const total = Math.max(0, subtotal - Math.max(0, Number(draft.discountAmount || 0)));
          return `
            <div class="draft-card ${draft.id === activeSaleDraftId ? "is-active" : ""}">
              <button type="button" data-open-draft="${draft.id}">
                <strong>${escapeHtml(draft.voucherNumber || "No Voucher No.")}</strong>
                <span>${draft.items?.length || 0} items • ${money(total)}</span>
              </button>
              <button class="icon-button danger" type="button" data-delete-draft="${draft.id}" title="Delete draft">${lucideMarkup("trash-2")}</button>
            </div>
          `;
        })
        .join("")
    : `<div class="empty compact-empty">Hold ထားတဲ့ voucher မရှိသေးပါ</div>`;
}

function currentSaleSubtotal() {
  return saleItems.reduce((sum, item) => sum + Number(item.price || 0), 0);
}

function currentSaleDiscountAmount() {
  return Math.max(0, Number(els.saleDiscountAmount?.value || 0));
}

function currentSaleTotal() {
  return Math.max(0, currentSaleSubtotal() - currentSaleDiscountAmount());
}

function renderSaleItems() {
  const subtotal = currentSaleSubtotal();
  const discount = currentSaleDiscountAmount();
  const total = Math.max(0, subtotal - discount);
  const totalCost = saleItems.reduce((sum, item) => sum + Number(item.cost || 0), 0);
  const existingSale = editingSaleId ? state.sales.find((sale) => sale.id === editingSaleId) : null;
  const alreadyPaid = existingSale ? salePaid(existingSale) : 0;
  const received = pendingSalePaymentTotal({ includeCurrent: true });
  const balanceAfter = Math.max(0, total - alreadyPaid - received);
  els.saleTotalPreview.textContent = money(total);
  els.saleTableTotal.textContent = money(subtotal);
  els.saleCostTotal.textContent = money(totalCost);
  els.cashierSubtotal.textContent = money(subtotal);
  els.cashierSubtotal.parentElement.hidden = !discount;
  els.cashierDiscount.textContent = discount ? `− ${money(discount)}` : money(0);
  els.cashierDiscount.parentElement.hidden = !discount;
  els.cashierTotalDue.textContent = money(total);
  els.cashierAlreadyPaid.textContent = money(alreadyPaid);
  els.cashierAlreadyPaid.parentElement.hidden = !alreadyPaid;
  els.cashierThisPayment.textContent = money(received);
  els.cashierThisPayment.parentElement.hidden = !received;
  els.cashierBalanceAfter.textContent = money(balanceAfter);
  els.saleDiscountAmount.max = String(subtotal);
  const invalidDiscount = discount > subtotal;
  els.saleDiscountAmount.setCustomValidity(invalidDiscount ? "Discount က Subtotal ထက် မများရပါ" : "");

  const renderRow = (item, index) => {
    const codeValue = item.productCode || "";
    const needsCode = saleItemRequiresCode(item);
    const productionOrder = productionOrderForSaleItem(item);
    const canAttachPhotos = needsCode && !codeValue && productionOrder?.status !== "done";
    const photoCount = (item.productionPhotos ?? productionOrder?.photos ?? []).length;
    const loadingPhotos = loadingSaleProductionPhotos.has(item);
    const codeLabel = item.productCode
      ? `<strong>${escapeHtml(item.productCode)}</strong>${item.moveToShopOnSale ? `<span class="pending-stock-move-badge">ဆိုင်သို့ရွှေ့မည်</span>` : ""}`
      : needsCode
        ? `<span class="pending-code">Code Pending</span>`
        : `<span class="no-code-needed">Code မလို</span>`;
    return `
    <tr>
      <td>${index + 1}</td>
      <td>
        <div class="code-link-cell">
          ${codeLabel}
          ${canAttachPhotos ? `<div class="row-actions sale-production-photos">
            <button type="button" class="button ghost tiny-button" data-sale-production-photos="${escapeHtml(item.id)}" ${loadingPhotos ? "disabled" : ""}>
              ${loadingPhotos ? "ပုံချုံ့နေသည်…" : photoCount ? `ပုံ ${photoCount} ပုံ · ပြောင်းမယ်` : "+ ပုံတွဲမယ်"}
            </button>
            ${photoCount && !loadingPhotos ? `<button type="button" class="text-button" data-clear-sale-production-photos="${escapeHtml(item.id)}">ပုံဖယ်မယ်</button>` : ""}
          </div>` : ""}
          ${
            needsCode
              ? `<div class="code-link-row">
                  <input value="${escapeHtml(codeValue)}" placeholder="Code ရရင်ထည့်" data-link-stock-code="${item.id}" />
                  <button class="button secondary tiny-button" type="button" data-link-sale-item="${item.id}">Link</button>
                </div>`
              : ""
          }
          ${
            productionOrder
              ? productionOrderBadge(productionOrder)
              : needsCode && !codeValue
                ? `<small class="muted">Voucher သိမ်းရင် Production တင်မယ်</small>`
                : ""
          }
        </div>
      </td>
      <td>${escapeHtml(item.description)}</td>
      <td>${item.quantity || 1}</td>
      <td><strong>${money(item.price)}</strong></td>
      <td><strong>${money(item.cost)}</strong><br>${saleItemCostLabel(item)}</td>
      <td>
        <div class="row-actions">
          <button class="button secondary tiny-button" type="button" data-edit-sale-item="${item.id}">Edit</button>
          <button class="icon-button danger" type="button" data-remove-sale-item="${item.id}" title="Remove item">${lucideMarkup("trash-2")}</button>
        </div>
      </td>
    </tr>
  `;
  };
  const openGroups = new Set([...els.saleItemList.querySelectorAll("[data-sale-batch-toggle][aria-expanded='true']")]
    .map((button) => button.dataset.saleBatchToggle));
  const groups = voucherItemGroups(saleItems, state.productionOrders, editingSaleId);
  els.saleItemList.innerHTML = groups.length
    ? groups.map(({ item, members }, index) => {
      if (members.length === 1) return renderRow(item, index);
      const id = escapeHtml(item.id);
      const open = openGroups.has(item.id);
      return `<tr>
        <td>${index + 1}</td><td>${escapeHtml(saleItemCodeText(item))}</td>
        <td>${escapeHtml(item.description)}</td><td>${item.quantity}</td>
        <td><strong>${money(item.price)}</strong></td><td><strong>${money(item.cost)}</strong></td>
        <td><button class="button secondary tiny-button" type="button" data-sale-batch-toggle="${id}"
          aria-expanded="${open}" aria-controls="sale-batch-${id}">အသေးစိတ်</button></td>
      </tr>
      <tr id="sale-batch-${id}"${open ? "" : " hidden"}><td colspan="7">
        <table aria-label="လက်ကား Item အသေးစိတ်"><tbody>
          ${members.map((member, index) => renderRow(member, index)).join("")}
        </tbody></table>
      </td></tr>`;
    }).join("")
    : `<tr><td colspan="7"><div class="empty">Voucher item မထည့်ရသေးပါ</div></td></tr>`;
  renderSalePaymentLines();
}

function balanceBeforeCurrentPayment() {
  const existingSale = editingSaleId ? state.sales.find((sale) => sale.id === editingSaleId) : null;
  const alreadyPaid = existingSale ? salePaid(existingSale) : 0;
  return Math.max(0, currentSaleTotal() - alreadyPaid - pendingSalePaymentTotal());
}

function setSaleCashExactFeedback(message = "") {
  const feedback = document.querySelector("#saleCashExactFeedback");
  feedback.textContent = message;
  feedback.hidden = !message;
}

function fillExactCashPayment() {
  if (!hasPermission("sale")) return;
  const amount = balanceBeforeCurrentPayment();
  if (amount <= 0) {
    setSaleCashExactFeedback("ဖြည့်ရန် ကျန်ငွေမရှိပါ");
    return;
  }
  if (els.salePaymentType.value !== "Cash" && els.receivedAmount.value) {
    setSaleCashExactFeedback("လက်ရှိငွေကို Payment Line အရင်ထည့်ပါ");
    return;
  }
  els.salePaymentType.value = "Cash";
  els.receivedAmount.value = String(amount);
  renderSaleItems();
  setSaleCashExactFeedback(`${money(amount)} ဖြည့်ပြီး`);
}

function addSalePaymentLine() {
  if (!hasPermission("sale")) return;
  const payment = currentPaymentInput();
  if (!payment) {
    setSaleStep("payment");
    els.saleStatus.textContent = "Payment line ထည့်ရန် Amount ရိုက်ပါ";
    els.receivedAmount.focus();
    return;
  }

  const balanceBeforeLine = balanceBeforeCurrentPayment();
  if (payment.amount > balanceBeforeLine) {
    els.saleStatus.textContent = `ဒီ payment line က ကျန်ငွေ ${money(balanceBeforeLine)} ထက်များနေပါတယ်`;
    els.receivedAmount.focus();
    return;
  }

  salePaymentDraft.push(payment);
  els.receivedAmount.value = "";
  els.saleStatus.textContent = `${payment.paymentType} ${money(payment.amount)} ထည့်ပြီး`;
  renderSaleItems();
}

function removeSalePaymentLine(id) {
  salePaymentDraft = salePaymentDraft.filter((payment) => payment.id !== id);
  renderSaleItems();
}

function voucherStorage() {
  voucherQueueModule ??= import("./assets/staging-voucher-queue.mjs?v=2");
  return voucherQueueModule;
}

function showPendingVoucherStatus(entries, blocked = new Set()) {
  const panel = document.querySelector("#pendingVoucherPanel");
  const status = document.querySelector("#pendingVoucherStatus");
  panel.hidden = !entries.length;
  status.textContent = entries.map((entry) => blocked.has(entry.id)
    ? `${entry.voucherNumber} — Cloud စာရင်းပြောင်းထားလို့ စစ်ဆေးရန် လိုပါသည်`
    : `${entry.voucherNumber} — စက်ထဲ သိမ်းထားပြီး၊ Cloud တင်ရန် စောင့်နေသည်`).join(" · ");
}

function flushPendingVouchers() {
  if (!durableVoucherQueue || !cloudStaff) return Promise.resolve(new Set());
  if (pendingVoucherFlush) return pendingVoucherFlush;
  clearTimeout(pendingVoucherRetry);
  const staffId = cloudStaff.id;
  pendingVoucherFlush = (async () => {
    const saved = new Set();
    try {
      const storage = await voucherStorage();
      if (sharedSyncSavePromise) await sharedSyncSavePromise;
      const entries = await storage.readPendingVouchers(staffId, liveDeviceQueues);
      const blocked = new Set();
      let retry = false;
      if (cloudStaff?.id !== staffId) return saved;
      showPendingVoucherStatus(entries);
      for (const entry of entries) {
        if (cloudStaff?.id !== staffId) break;
        try {
          const response = await fetch(SHARED_SYNC_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            signal: AbortSignal.timeout(15000),
            body: JSON.stringify({ patch: entry.patch, voucherCommit: entry.commit }),
          });
          const result = await response.json().catch(() => null);
          if ([400, 403, 409].includes(response.status)) {
            blocked.add(entry.id);
            continue;
          }
          if (!response.ok || result?.savedRevision !== entry.id ||
              result?.verifiedPaymentCount !== entry.patch.arrays.sales.upserts[0].payments.length) {
            retry = true;
            break;
          }
          await storage.removePendingVoucher(entry.id, liveDeviceQueues);
          saved.add(entry.id);
        } catch {
          retry = true;
          break;
        }
      }
      if (cloudStaff?.id === staffId) {
        showPendingVoucherStatus(entries.filter((entry) => !saved.has(entry.id)), blocked);
        if (saved.size) {
          homePageSummary = null;
          voucherPageResult = null;
          // Refresh stock and sales before the cashier can reuse a just-sold item.
          if (pageWorkspaceLoad) await pageWorkspaceLoad;
          if (hasPageWorkspace()) await pullSharedStateAndReschedule();
          else if (activeRenderView === "home") refreshHomePage();
          else if (activeRenderView === "vouchers") renderVoucherHistory();
        }
        if (retry) pendingVoucherRetry = setTimeout(flushPendingVouchers, 15000);
      }
    } catch {
      const panel = document.querySelector("#pendingVoucherPanel");
      panel.hidden = false;
      document.querySelector("#pendingVoucherStatus").textContent = "ဒီစက်ထဲက စောင့်နေတဲ့ voucher စာရင်း ဖတ်လို့မရသေးပါ";
    }
    return saved;
  })().finally(() => { pendingVoucherFlush = null; });
  return pendingVoucherFlush;
}

async function storeVoucherBeforeUpload(entry) {
  const keepOpen = (event) => {
    event.preventDefault();
    event.returnValue = true;
  };
  window.addEventListener("beforeunload", keepOpen);
  els.saleForm.inert = true;
  els.saveSaleButton.disabled = true;
  try {
    const storage = await voucherStorage();
    if (await storage.enqueueVoucher(entry, liveDeviceQueues)) return true;
    els.saleStatus.textContent = "ဒီ voucher သို့မဟုတ် stock ကို Cloud တင်ဖို့ စောင့်နေပါတယ်";
    return false;
  } catch {
    els.saleStatus.textContent = "ဒီစက်ထဲ Voucher မသိမ်းရသေးပါ။ Form ကို ဖွင့်ထားပြီး ပြန်စမ်းပါ";
    showSaleNotice("warning", "Voucher မသိမ်းရသေးပါ", els.saleStatus.textContent);
    return false;
  } finally {
    window.removeEventListener("beforeunload", keepOpen);
    els.saleForm.inert = false;
    els.saveSaleButton.disabled = false;
  }
}

async function saveSale() {
  if (!hasPermission("sale") || els.saveSaleButton.disabled) return;
  if (durableVoucherQueue && (!sharedSyncBase || sharedSyncDirty)) {
    els.saleStatus.textContent = "လက်ရှိ Cloud စာရင်း Sync ပြီးမှ Voucher သိမ်းပါ";
    return;
  }
  if (salePhotoUploadInProgress()) return;
  if (!saleItems.length) {
    setSaleStep("items");
    els.saleStatus.textContent = "Voucher ထဲ item အနည်းဆုံးတစ်ခုထည့်ပါ";
    showSaleNotice("warning", "Item မထည့်ရသေးပါ", "Voucher သိမ်းရန် item အနည်းဆုံးတစ်ခု ထည့်ပေးပါ", [
      "Step 2 - Items ထဲမှာ Product Code / SKU / Manual item ထည့်ပါ",
    ]);
    return;
  }

  const form = els.saleForm;
  if (!validateSaleRequiredFields()) return;
  const invalidProductionQuantity = pendingCodeItemsForSale({ items: saleItems }).find((item) => {
    const quantity = Number(item.quantity ?? 1);
    return !Number.isSafeInteger(quantity) || quantity < 1;
  });
  if (invalidProductionQuantity) {
    setSaleStep("items");
    showSaleNotice("warning", "ပန်းစည်းအရေအတွက် ပြန်စစ်ပါ", "Code လိုတဲ့ပန်းစည်းရဲ့ အရေအတွက်ကို ၁ နဲ့အထက် ကိန်းပြည့်ထည့်ပါ", [
      invalidProductionQuantity.description,
    ]);
    return;
  }

  const reservedStockItem = saleItems
    .map((item) => state.stock.find((stockItem) => stockItem.id === item.stockId))
    .find((stockItem) => stockItem?.itemType !== "sku" && stockItem?.status === "reserved");
  if (reservedStockItem) {
    setSaleStep("items");
    els.saleStatus.textContent = `${reservedStockItem.productCode} ကို Customer အတွက် Reserved လုပ်ထားပါတယ်။ Inventory မှာ Available ပြန်ထားပြီးမှ ရောင်းပါ`;
    showSaleNotice("warning", "Reserved ပန်းစည်းဖြစ်နေပါတယ်", `${reservedStockItem.productCode} ကို အရင် Available ပြန်ထားပါ`, [
      "Inventory ထဲမှာ Available ပြန်ထား button ကိုနှိပ်ပါ",
      "ပြီးမှ Voucher ကိုပြန်သိမ်းပါ",
    ]);
    return;
  }

  const subtotal = currentSaleSubtotal();
  const discountAmount = currentSaleDiscountAmount();
  if (discountAmount > subtotal) {
    setSaleStep("payment");
    els.saleDiscountDetails.open = true;
    els.saleDiscountAmount.focus();
    els.saleStatus.textContent = `Discount က Subtotal ${money(subtotal)} ထက် မများရပါ`;
    showSaleNotice("warning", "Discount မမှန်ပါ", `လျှော့ငွေက Subtotal ${money(subtotal)} ထက် မများရပါ`, [
      `အခုထည့်ထားသော Discount: ${money(discountAmount)}`,
    ]);
    return;
  }
  const totalPrice = Math.max(0, subtotal - discountAmount);
  const existingSale = editingSaleId ? state.sales.find((sale) => sale.id === editingSaleId) : null;
  const originalItems = new Map((existingSale?.items || []).map((item) => [item.id, item]));
  const stockCostLookup = buildStockCostLookup(state.stock);
  const skuQuantities = new Map();
  for (const item of saleItems) {
    const stockItem = stockCostLookup.firstById.get(item.stockId);
    if (!isQuantityTrackedSku(stockItem) || item.type !== "sku_stock") continue;
    const quantity = Number(item.quantity ?? 1);
    const total = (skuQuantities.get(stockItem.id) || 0) + quantity;
    const available = availableSkuQuantityForVoucher(stockItem, [], existingSale?.items || []);
    if (!Number.isSafeInteger(quantity) || quantity < 1 || total > available) {
      setSaleStep("items");
      els.saleStatus.textContent = `${stockItem.productCode} SKU လက်ကျန် ${available} ခုပဲရှိပါတယ်`;
      showSaleNotice("warning", "SKU လက်ကျန် မလုံလောက်ပါ", els.saleStatus.textContent);
      return;
    }
    skuQuantities.set(stockItem.id, total);
  }
  const voucherItems = saleItems.map((item) =>
    finalizeSkuSaleItem(item, stockCostLookup.firstById.get(item.stockId), originalItems.get(item.id)));
  const productionCost = voucherItems.reduce((sum, item) => sum + saleItemCost(item, state.stock, stockCostLookup), 0);
  const voucherUsageDate = normalizeDateValue(form.fulfillmentDate.value || form.saleDate.value);
  const voucherMmValue = voucherUsageDate >= CASH_FLOAT_START_DATE && voucherUsageDate <= today
    ? saleItems.reduce((sum, item) => sum + cashFloatVoucherItemValue(item), 0)
    : 0;
  const availableCashFloat = cashFloatAvailableBalance("", existingSale?.id || "");
  if (voucherMmValue > availableCashFloat) {
    setSaleStep("items");
    els.saleStatus.textContent = `Cash Float မလုံလောက်ပါ — MM အသုံး ${money(voucherMmValue)} · လက်ကျန် ${money(availableCashFloat)}`;
    showSaleNotice("warning", "Cash Float မလုံလောက်ပါ", `Voucher ထဲက MM အသုံး ${money(voucherMmValue)} ဖြစ်ပြီး လက်ကျန် ${money(availableCashFloat)} ပဲရှိပါတယ်`, [
      "Cash Float အသစ်ထည့်ပြီးမှ voucher ကိုသိမ်းပါ",
    ]);
    return;
  }
  const voucherNumber = form.voucherNumber.value.trim();
  const duplicateVoucher = state.sales.find(
    (sale) => sale.voucherNumber.toLowerCase() === voucherNumber.toLowerCase() && sale.id !== editingSaleId
  );
  if (duplicateVoucher) {
    setSaleStep("info");
    els.saleStatus.textContent = "ဒီ Voucher Number ကရှိပြီးသားဖြစ်ပါတယ်";
    showSaleNotice("warning", "Voucher Number ထပ်နေပါတယ်", `${voucherNumber} ကရှိပြီးသား voucher number ဖြစ်ပါတယ်`, [
      "အခြား voucher number သုံးပါ",
      "ရှိပြီးသား voucher ပြင်ချင်ရင် Existing Voucher ထဲကနေ Load လုပ်ပါ",
    ]);
    return;
  }

  const requestedPayment = pendingSalePaymentTotal({ includeCurrent: true });
  const balanceBeforeRequestedPayment = Math.max(0, totalPrice - (existingSale ? salePaid(existingSale) : 0));
  if (requestedPayment > balanceBeforeRequestedPayment) {
    setSaleStep("payment");
    els.saleStatus.textContent = `လက်ခံရငွေက ကျန်ငွေ ${money(balanceBeforeRequestedPayment)} ထက်များနေပါတယ်`;
    showSaleNotice("warning", "လက်ခံရငွေ များနေပါတယ်", `လက်ခံရငွေက ကျန်ငွေ ${money(balanceBeforeRequestedPayment)} ထက် မကျော်ရပါ`, [
      `အခုထည့်ထားသော payment: ${money(requestedPayment)}`,
      "Received Amount ကိုပြန်စစ်ပါ",
    ]);
    return;
  }
  const sale = (durableVoucherQueue ? cloneSaleForCompare(existingSale) : existingSale) || {
    id: uid("sale"),
    payments: [],
    createdByStaffId: currentStaff()?.id || "",
    createdAt: new Date().toISOString(),
  };
  const beforeSale = cloneSaleForCompare(existingSale);

  const stockIds = durableVoucherQueue
    ? [...new Set([...saleItems, ...(existingSale?.items || [])].map((item) => item.stockId).filter(Boolean))]
    : [];
  const originalStock = durableVoucherQueue ? new Map(state.stock.filter((item) => stockIds.includes(item.id))
    .map((item) => [item.id, item])) : null;
  const stock = durableVoucherQueue ? cloneSharedState([...originalStock.values()]) : state.stock;
  const originalOrders = durableVoucherQueue
    ? state.productionOrders.filter((order) => order.sourceSaleId === sale.id || order.linkedSaleId === sale.id ||
      String(order.voucherNumber || "").toLowerCase() === voucherNumber.toLowerCase())
    : null;
  const orderWorkspace = durableVoucherQueue ? { productionOrders: cloneSharedState(originalOrders) } : state;
  if (existingSale) releaseSaleStock(existingSale, stock);

  Object.assign(sale, {
    saleDate: form.saleDate.value,
    voucherNumber,
    salePerson: form.salePerson.value,
    customerName: form.customerName.value.trim(),
    customerPhone: form.customerPhone.value.trim(),
    customerAddress: form.customerAddress.value.trim(),
    fulfillmentDate: form.fulfillmentDate.value || form.saleDate.value,
    fulfillmentMethod: form.fulfillmentMethod.value || defaultFulfillmentMethod,
    fulfillmentStatus: form.fulfillmentStatus.value || defaultFulfillmentStatus,
    paymentType: pendingSalePayments({ includeCurrent: true }).at(-1)?.paymentType || els.salePaymentType.value,
    subtotal,
    discountAmount,
    discountReason: els.saleDiscountReason.value.trim(),
    totalPrice,
    productionCost,
    note: currentSaleNote,
    items: voucherItems,
    updatedAt: new Date().toISOString(),
  });

  sale.payments = sale.payments || [];
  const balanceBeforePayment = Math.max(0, totalPrice - salePaid(sale));
  const paymentLines = pendingSalePayments({ includeCurrent: true });
  const addedPayments = [];
  let remainingPaymentBalance = balanceBeforePayment;
  paymentLines.forEach((payment) => {
    const paymentAmount = Math.min(Number(payment.amount || 0), remainingPaymentBalance);
    if (paymentAmount <= 0) return;
    const addedPayment = {
      id: uid("payment"),
      paymentDate: payment.paymentDate,
      paymentType: payment.paymentType,
      amount: paymentAmount,
      note: existingSale ? "Edit payment" : "Initial payment",
      kind: existingSale ? "balance" : "initial",
    };
    sale.payments.push(addedPayment);
    addedPayments.push(addedPayment);
    remainingPaymentBalance -= paymentAmount;
  });

  applySaleStock(sale, stock);
  completeVoucherOrdersFromStock(sale, stock, orderWorkspace.productionOrders);

  let productionOrders;
  let queuedRevision = "";
  if (durableVoucherQueue) {
    queuedRevision = uid("voucher-save");
    sale.syncRevision = queuedRevision;
    productionOrders = addVoucherProductionOrders(sale, orderWorkspace);
    const arrays = { sales: { upserts: [sale] } };
    const changedStock = stock.filter((item) => {
      const original = originalStock.get(item.id);
      return !sameSharedState({ ...item, updatedAt: original.updatedAt }, original);
    });
    if (changedStock.length) arrays.stock = { upserts: changedStock };
    const updatedOrders = orderWorkspace.productionOrders.filter((order) =>
      !sameSharedState(order, originalOrders.find((previous) => previous.id === order.id)));
    if (updatedOrders.length) arrays.productionOrders = { upserts: updatedOrders.map((order) => ({ ...order, sourceSaleId: sale.id })) };
    if (activeSaleDraftId) arrays.saleDrafts = { deletes: [activeSaleDraftId] };
    const entry = {
      id: queuedRevision,
      staffId: currentStaff().id,
      voucherNumber,
      queuedAt: Date.now(),
      stockIds: changedStock.map((item) => item.id),
      patch: { arrays },
      commit: { baseCursor: sharedSyncUpdatedAt, existing: Boolean(existingSale), revision: queuedRevision },
    };
    if (!await storeVoucherBeforeUpload(entry)) return;
  } else {
    if (!existingSale) state.sales.unshift(sale);
    if (existingSale) removeObsoleteVoucherProductionOrders(sale, beforeSale);
    productionOrders = addVoucherProductionOrders(sale);
    if (activeSaleDraftId) state.saleDrafts = state.saleDrafts.filter((draft) => draft.id !== activeSaleDraftId);
    saveState();
  }
  saleItems = [];
  salePaymentDraft = [];
  editingSaleId = "";
  activeSaleDraftId = "";
  els.saveSaleButton.disabled = true;
  setButtonIconLabel(els.saveSaleButton, "loader-circle", "Cloud သို့ သိမ်းနေသည်…");
  els.saleStatus.textContent = queuedRevision
    ? `${sale.voucherNumber} ကို ဒီစက်ထဲ သိမ်းပြီး — Cloud သို့ တင်နေသည်…`
    : `${sale.voucherNumber} ကို Cloud သို့ သိမ်းနေသည်…`;
  let cloudSaved;
  if (queuedRevision) {
    // The form can be cleared only after the IndexedDB transaction completes.
    clearSaleForm();
    els.saleForm.inert = true;
    const earlierFlush = pendingVoucherFlush ? await pendingVoucherFlush : new Set();
    cloudSaved = earlierFlush.has(queuedRevision) || (await flushPendingVouchers()).has(queuedRevision);
    els.saleForm.inert = false;
  } else {
    cloudSaved = await flushSharedStateSave();
  }
  els.saveSaleButton.disabled = false;
  setButtonIconLabel(els.saveSaleButton, "check", "Voucher သိမ်းမယ်");
  form.reset();
  form.saleDate.value = today;
  els.fulfillmentDate.value = today;
  els.fulfillmentMethod.value = defaultFulfillmentMethod;
  els.fulfillmentStatus.value = defaultFulfillmentStatus;
  els.paymentDate.value = today;
  els.saleDiscountAmount.value = "0";
  els.saleDiscountReason.value = "";
  els.saleDiscountDetails.open = false;
  currentSaleNote = "";
  els.receivedAmount.value = "";
  syncSaleOrderFields();
  clearSaleItemInputs();
  setSaleStep("info");
  renderDropdowns();
  els.saleStatus.textContent = cloudSaved
    ? `${sale.voucherNumber} ${existingSale ? "ပြင်ပြီး — Cloud Sync ✓" : "Cloud ထဲသိမ်းပြီး ✓"}`
    : `${sale.voucherNumber} Device မှာ ယာယီထားပြီး — Cloud မရသေးပါ`;
  if (cloudSaved && productionOrders.length) {
    els.saleStatus.textContent += ` · Production ${productionOrders.length} ခု တင်ပြီး`;
  }
  renderAll();
  clearVoucherSearchPanel();
  const noticeDetails = cloudSaved
    ? describeSaleChanges(beforeSale, sale, addedPayments)
    : queuedRevision
      ? ["ဒီစက်နဲ့ browser တူတူမှာ ပြန်ဖွင့်ရင် Cloud ကို ဆက်တင်ပါမယ်", "Voucher ကို ထပ်မံမထည့်ပါနှင့်"]
      : ["ဒီစာမျက်နှာကို မပိတ်ခင် Cloud Sync ✓ ဖြစ်လာသည်ကို စစ်ပါ", "Voucher ကို ထပ်မံမထည့်ပါနှင့်"];
  if (productionOrders.length) {
    const summary = cloudSaved
      ? `Production Order ${productionOrders.length} ခု တင်ပြီးပါပြီ`
      : `Production Order ${productionOrders.length} ခု Sync စောင့်နေပါတယ်`;
    noticeDetails.unshift(summary, ...productionOrders.map((order) => `${order.jobNumber} · ${order.requirement}`));
  }
  showSaleNotice(
    cloudSaved ? "success" : "warning",
    cloudSaved
      ? existingSale ? "Voucher ပြင်ပြီးပါပြီ" : "Voucher Cloud ထဲသိမ်းပြီးပါပြီ"
      : "Cloud Save မပြီးသေးပါ",
    cloudSaved
      ? existingSale ? `${sale.voucherNumber} မှာ ပြောင်းလဲချက်များ Cloud ထဲသိမ်းပြီးပါပြီ` : `${sale.voucherNumber} voucher အသစ် Cloud ထဲသိမ်းပြီးပါပြီ`
      : `${sale.voucherNumber} ကို ဒီ Device မှာ ယာယီထားပါတယ်။ Internet/Cloud ပြန်ရလျှင် အလိုအလျောက် ထပ်သိမ်းပါမယ်။`,
    noticeDetails
  );
}

function loadVoucherForEdit() {
  if (!hasPermission("sale")) return;
  const sale = findVoucher();
  if (!sale) {
    els.saleStatus.textContent = "ပြန်ပြင်ရန် Voucher မတွေ့ပါ";
    renderVoucherPaymentDetails();
    return;
  }

  loadSaleForEdit(sale);
}

function loadSaleForEdit(sale) {
  if (!hasPermission("sale") || !sale) return;
  editingSaleId = sale.id;
  activeSaleDraftId = "";
  saleItems = (sale.items || []).map((item) => ({ ...item }));
  repairSaleItemCostsFromStock(saleItems);
  salePaymentDraft = [];
  location.hash = "#sale";
  showView("sale");
  els.saleForm.saleDate.value = sale.saleDate || today;
  els.saleForm.voucherNumber.value = sale.voucherNumber || "";
  renderSalePerson(sale.salePerson || "");
  els.saleForm.elements.customerName.value = sale.customerName || "";
  els.saleForm.elements.customerPhone.value = sale.customerPhone || "";
  els.saleForm.elements.customerAddress.value = sale.customerAddress || "";
  els.fulfillmentDate.value = sale.fulfillmentDate || sale.saleDate || today;
  els.fulfillmentMethod.value = sale.fulfillmentMethod || defaultFulfillmentMethod;
  els.fulfillmentStatus.value = sale.fulfillmentStatus || defaultFulfillmentStatus;
  els.salePaymentType.value = sale.payments?.at(-1)?.paymentType || sale.paymentType || "Cash";
  els.paymentDate.value = today;
  els.receivedAmount.value = "";
  els.saleDiscountAmount.value = Number(sale.discountAmount || 0) || "0";
  els.saleDiscountReason.value = sale.discountReason || "";
  els.saleDiscountDetails.open = currentSaleDiscountAmount() > 0 || Boolean(sale.discountReason);
  currentSaleNote = String(sale.note || "").trim();
  syncSaleOrderFields();
  els.saleStatus.textContent = `${sale.voucherNumber} ပြန်ပြင်နေသည်`;
  renderSaleItems();
  renderVoucherPaymentDetails();
  setSaleStep(saleItems.length ? "items" : "info");
}

function voucherBelongsToStaff(sale, staff) {
  if (sale.createdByStaffId) return sale.createdByStaffId === staff.id;
  const seller = String(sale.salePerson || "").trim().toLowerCase();
  return Boolean(seller) && seller === staff.name.trim().toLowerCase();
}

function renderPersonalVoucherCards(rows) {
  els.personalVoucherList.innerHTML = rows.length ? rows.map((sale) => {
    const balance = saleBalance(sale);
    return `<li class="personal-voucher-card">
      <div>
        ${voucherPopupButton(sale)}
        <span class="personal-voucher-meta">${escapeHtml(sale.saleDate)}${sale.customerName ? ` · ${escapeHtml(sale.customerName)}` : ""}</span>
      </div>
      <div class="personal-voucher-amount">
        <strong>${money(sale.totalPrice)}</strong>
        <span>${balance > 0 ? `ကျန် ${money(balance)}` : "ပေးချေပြီး"}</span>
      </div>
    </li>`;
  }).join("") : `<li class="empty">ကိုယ့် Voucher မတွေ့ပါ</li>`;
}

function updateVoucherPager(hasMore, loading = false) {
  els.voucherPageControls.hidden = !pageDataEnabled;
  if (!pageDataEnabled) return;
  els.voucherPageNumber.textContent = `စာမျက်နှာ ${voucherPage}`;
  els.voucherPagePrevious.disabled = loading || voucherPage === 1;
  els.voucherPageNext.disabled = loading || !hasMore;
}

function showVoucherPageMessage(message) {
  els.personalVoucherList.innerHTML = `<li class="empty" role="status">${escapeHtml(message)}</li>`;
  els.voucherHistoryList.innerHTML = `<li class="empty" role="status">${escapeHtml(message)}</li>`;
}

function requestVoucherPage(params) {
  const requestKey = params.toString();
  if (voucherPageRequest?.key === requestKey) return;
  voucherPageRequest?.controller.abort();
  const controller = new AbortController();
  voucherPageRequest = { key: requestKey, controller };
  updateVoucherPager(false, true);
  showVoucherPageMessage("Cloud မှ Voucher စာရင်းရယူနေသည်…");
  void fetchPageData(`/api/pages/vouchers?${params}`, { signal: controller.signal })
    .then((data) => {
      if (controller.signal.aborted || activeRenderView !== "vouchers" || !cloudStaff || hasPageWorkspace()) return;
      voucherPageResult = { ...data, key: requestKey, loadedAt: Date.now(), sales: data.sales.map(normalizeSale) };
      voucherPage = data.page;
      if (!pageWorkspaceLoad) setCloudSyncStatus("synced", "Cloud ချိတ်ဆက်ပြီး");
      renderVoucherHistory();
    })
    .catch(() => {
      if (controller.signal.aborted || activeRenderView !== "vouchers" || !cloudStaff || hasPageWorkspace()) return;
      updateVoucherPager(false);
      showVoucherPageMessage("Voucher စာရင်း မရသေးပါ။");
      const placeholder = document.createElement("button");
      placeholder.className = "button secondary";
      placeholder.type = "button";
      placeholder.textContent = "ပြန်ယူရန်";
      placeholder.addEventListener("click", () => requestVoucherPage(params), { once: true });
      const status = isPersonalSaleAccount() ? els.personalVoucherList.querySelector("[role=status]") :
        els.voucherHistoryList.querySelector("[role=status]");
      status?.append(" ", placeholder);
    })
    .finally(() => {
      if (voucherPageRequest?.controller === controller) voucherPageRequest = null;
    });
}

function renderVoucherHistory() {
  const staff = currentStaff();
  const personal = isPersonalSaleAccount(staff);
  const scope = personal ? staff.id : "all";
  if (els.voucherHistoryDate.dataset.scope !== scope) {
    els.voucherHistoryDate.dataset.scope = scope;
    els.voucherHistoryDate.value = yangonCalendarDate();
    els.voucherHistorySearch.value = "";
    els.voucherHistoryPaymentType.value = "all";
    els.voucherHistorySort.value = "date-desc";
  }
  els.voucherHistoryTitle.textContent = personal ? "ကိုယ့် Voucher များ" : "ရှိပြီးသား Voucher";
  els.voucherHistorySearch.placeholder = personal ? "Voucher နံပါတ် / Customer ရှာရန်" : "Search voucher, description, staff";
  els.personalVoucherList.hidden = !personal;
  els.voucherHistoryWorkspace.hidden = personal;
  els.voucherHistoryPaymentType.hidden = personal;
  els.voucherHistorySort.hidden = personal;
  const keyword = els.voucherHistorySearch.value.trim().toLowerCase();
  const selectedDate = els.voucherHistoryDate.value || yangonCalendarDate();
  els.voucherHistoryDate.value = selectedDate;
  const paymentTypeFilter = els.voucherHistoryPaymentType.value;
  const sortOrder = els.voucherHistorySort.value;
  let remotePage = null;
  if (pageDataEnabled) {
    const params = new URLSearchParams({ date: selectedDate, q: keyword, sort: sortOrder, payment: paymentTypeFilter });
    const filterKey = `${staff?.id || ""}:${params}`;
    if (voucherPageKey !== filterKey) {
      voucherPage = 1;
      voucherPageKey = filterKey;
    }
    if (!hasPageWorkspace()) {
      if (!cloudStaff || activeRenderView !== "vouchers") return;
      params.set("page", String(voucherPage));
      if (voucherPageResult?.key !== params.toString() || Date.now() - voucherPageResult.loadedAt >= PAGE_DATA_REFRESH_MS) {
        requestVoucherPage(params);
        return;
      }
      remotePage = voucherPageResult;
    }
  } else if (typeof location !== "undefined" && location.protocol.startsWith("http") && !sharedSyncInitialSettled) {
    showVoucherPageMessage("Cloud မှ Voucher စာရင်းရယူနေသည်…");
    return;
  }
  let rows = remotePage?.sales ?? [...state.sales]
    .filter((sale) => !personal || voucherBelongsToStaff(sale, staff))
    .filter((sale) => sale.saleDate === selectedDate)
    .filter((sale) => voucherMatchesPaymentType(sale, paymentTypeFilter, selectedDate))
    .filter((sale) => {
      const descriptions = (sale.items || []).map((item) => item.description).join(" ");
      const paymentMethods = (sale.payments || []).map((payment) => payment.paymentType).join(" ");
      const text = `${sale.voucherNumber} ${sale.salePerson} ${sale.customerName || ""} ${sale.customerPhone || ""} ${sale.customerAddress || ""} ${sale.saleDate} ${sale.fulfillmentDate} ${paymentMethods} ${fulfillmentMethodLabel(sale.fulfillmentMethod)} ${fulfillmentStatusLabel(sale.fulfillmentStatus)} ${descriptions}`.toLowerCase();
      return text.includes(keyword);
    })
    .sort((a, b) => {
      if (sortOrder === "date-asc") return String(a.saleDate || "").localeCompare(String(b.saleDate || ""));
      if (sortOrder === "voucher-asc") return String(a.voucherNumber || "").localeCompare(String(b.voucherNumber || ""), undefined, { numeric: true });
      if (sortOrder === "voucher-desc") return String(b.voucherNumber || "").localeCompare(String(a.voucherNumber || ""), undefined, { numeric: true });
      if (sortOrder === "total-desc") return Number(b.totalPrice || 0) - Number(a.totalPrice || 0);
      if (sortOrder === "total-asc") return Number(a.totalPrice || 0) - Number(b.totalPrice || 0);
      if (sortOrder === "balance-desc") return saleBalance(b) - saleBalance(a);
      if (sortOrder === "balance-asc") return saleBalance(a) - saleBalance(b);
      return byDateDesc(a, b, "saleDate");
    });

  if (pageDataEnabled) {
    if (remotePage) updateVoucherPager(remotePage.hasMore);
    else {
      voucherPage = Math.min(voucherPage, Math.max(1, Math.ceil(rows.length / VOUCHER_PAGE_SIZE)));
      const offset = (voucherPage - 1) * VOUCHER_PAGE_SIZE;
      updateVoucherPager(offset + VOUCHER_PAGE_SIZE < rows.length);
      rows = rows.slice(offset, offset + VOUCHER_PAGE_SIZE);
    }
  }

  if (personal) {
    renderPersonalVoucherCards(rows);
    return;
  }

  els.voucherHistoryList.innerHTML = rows.length
    ? rows
        .map((sale) => {
          const items = voucherItemGroups(sale.items, state.productionOrders, sale.id).map(({ item }) => item);
          const descriptions = renderVoucherItemSummary(items);
          const itemPreview = items.slice(0, 2).map((item) => item.description || item.productCode || "အမည်မရှိ").join(" · ");
          const paidTotal = salePaid(sale);
          const balance = saleBalance(sale);
          const payments = sale.payments || [];
          const paymentTotals = new Map();
          for (const payment of payments) {
            const method = payment.paymentType || "Cash";
            paymentTotals.set(method, (paymentTotals.get(method) || 0) + Number(payment.amount || 0));
          }
          const paymentSummary = [...paymentTotals]
            .map(([method, amount]) => `<span>${escapeHtml(method)} <strong>${money(amount)}</strong></span>`)
            .join("");
          const paymentLines = payments
            .map((payment) => `
              <div class="voucher-payment-line ${selectedDate && payment.paymentDate === selectedDate ? "is-selected-date" : ""}">
                <div class="voucher-payment-meta">
                  ${paymentKindBadge(payment, sale)}
                  <span>${escapeHtml(payment.paymentDate || sale.saleDate || "-")} · ${escapeHtml(payment.paymentType || "Cash")}</span>
                </div>
                <strong>${money(payment.amount)}</strong>
              </div>`)
            .join("");
          return `
            <li class="voucher-history-card">
              <details class="voucher-history-details">
                <summary>
                  <strong class="voucher-history-number">${escapeHtml(sale.voucherNumber)}</strong>
                  <span class="voucher-history-desktop-preview voucher-history-customer">${escapeHtml(sale.customerName || sale.salePerson || "—")}</span>
                  <span class="voucher-history-desktop-preview voucher-history-item-preview">
                    <span>${escapeHtml(itemPreview || "Item မရှိပါ")}</span>
                    ${items.length > 2 ? `<small>+${items.length - 2}</small>` : ""}
                  </span>
                  <span class="voucher-history-payment-summary">
                    ${paymentSummary || `<span>ပေးငွေ ${money(paidTotal)}</span>`}
                    ${balance > 0 ? `<span class="voucher-history-balance">ကျန် <strong>${money(balance)}</strong></span>` : ""}
                  </span>
                </summary>
                <div class="voucher-history-expanded">
                  <header class="voucher-history-card-header">
                    <div>
                      ${voucherPopupButton(sale)}
                      <span class="voucher-history-meta">${escapeHtml([sale.salePerson, sale.customerName].filter(Boolean).join(" · "))}</span>
                    </div>
                    <div class="voucher-history-date">
                      <time>${escapeHtml(sale.saleDate)}</time>
                      ${sale.fulfillmentDate && sale.fulfillmentDate !== sale.saleDate ? `<small>Due ${escapeHtml(sale.fulfillmentDate)}</small>` : ""}
                    </div>
                  </header>
                  <div class="voucher-history-entries">${descriptions}</div>
                  <div class="voucher-history-finances">
                <div class="voucher-money-summary">
                  ${Number(sale.discountAmount || 0) > 0 ? `<div><span>Subtotal</span><strong>${money(sale.subtotal)}</strong></div><div class="discount"><span>Discount</span><strong>− ${money(sale.discountAmount)}</strong></div>` : ""}
                  <div><span>Total</span><strong>${money(sale.totalPrice)}</strong></div>
                  <div class="paid"><span>Paid</span><strong>${money(paidTotal)}</strong></div>
                  <div class="${balance > 0 ? "balance-due" : "balance-clear"}"><span>Balance</span><strong>${money(balance)}</strong></div>
                </div>
                <div class="voucher-history-actions">
                  <span class="fulfillment-badge ${sale.fulfillmentStatus === "delivered" ? "delivered" : ""}">${escapeHtml(fulfillmentStatusLabel(sale.fulfillmentStatus))}</span>
                  <button class="button ghost" type="button" data-voucher-payment="${escapeHtml(sale.id)}">Payment</button>
                  <button class="button ghost" type="button" data-edit-voucher="${escapeHtml(sale.id)}">Edit</button>
                </div>
                <details class="voucher-history-payment-records">
                  <summary>Payment မှတ်တမ်း</summary>
                  <div class="voucher-payment-list">${paymentLines || `<span class="voucher-no-payment">Payment မရှိသေးပါ</span>`}</div>
                  <button class="button ghost danger" type="button" data-delete-voucher="${escapeHtml(sale.id)}">Voucher ဖျက်ရန်</button>
                </details>
                  </div>
                </div>
              </details>
            </li>
          `;
        })
        .join("")
    : `<li class="empty">ဒီရက်အတွက် Voucher မရှိသေးပါ</li>`;
}

function voucherMatchesPaymentType(sale, paymentType, selectedDate = "") {
  if (!paymentType || paymentType === "all") return true;
  const payments = sale.payments || [];
  const matchingPayments = selectedDate
    ? payments.filter((payment) => payment.paymentDate === selectedDate)
    : payments;
  if (matchingPayments.some((payment) => payment.paymentType === paymentType)) return true;
  return !payments.length && sale.paymentType === paymentType;
}

function loadVoucherById(id) {
  const sale = state.sales.find((item) => item.id === id);
  if (!sale) return;
  els.voucherSearch.value = sale.voucherNumber;
  loadSaleForEdit(sale);
}

function findVoucher() {
  const voucherNumber = els.voucherSearch.value.trim();
  return state.sales.find((sale) => sale.voucherNumber.toLowerCase() === voucherNumber.toLowerCase());
}

function fulfillmentMethodLabel(value) {
  if (value === "walkin") return "တခါတည်းယူသွား";
  return value === "delivery" ? "ဆိုင်ကပို့ပေး" : "Customer လာယူ";
}

function fulfillmentStatusLabel(value) {
  return value === "delivered" ? "ပေးပြီး" : "မပေးရသေး";
}

function fulfillmentDueDate(sale) {
  return sale.fulfillmentDate || sale.saleDate || "";
}

function receivableDueState(sale) {
  const dueDate = fulfillmentDueDate(sale);
  if (dueDate < today) return "overdue";
  if (dueDate === today) return "today";
  return "upcoming";
}

function receivableDueLabel(sale) {
  const state = receivableDueState(sale);
  if (state === "overdue") return "ရက်ကျော်";
  if (state === "today") return "ဒီနေ့ပေးရန်";
  return "နောက်ရက်ပေးရန်";
}

function renderReceivables() {
  if (!els.receivablesTable) return;
  const outstandingSales = state.sales.filter((sale) => saleBalance(sale) > 0);
  const keyword = els.receivablesSearch.value.trim().toLowerCase();
  const selectedDate = els.receivablesDueDate.value;
  const dueStatus = els.receivablesStatus.value;
  const sortOrder = els.receivablesSort.value;

  const totalBalance = outstandingSales.reduce((sum, sale) => sum + saleBalance(sale), 0);
  els.receivablesTotal.textContent = money(totalBalance);
  els.receivablesCount.textContent = outstandingSales.length;
  els.receivablesOverdueCount.textContent = outstandingSales.filter((sale) => receivableDueState(sale) === "overdue").length;
  els.receivablesTodayCount.textContent = outstandingSales.filter((sale) => receivableDueState(sale) === "today").length;

  const rows = outstandingSales
    .filter((sale) => !selectedDate || fulfillmentDueDate(sale) === selectedDate)
    .filter((sale) => dueStatus === "all" || receivableDueState(sale) === dueStatus)
    .filter((sale) => {
      const descriptions = (sale.items || []).map((item) => item.description).join(" ");
      const text = `${sale.voucherNumber || ""} ${sale.salePerson || ""} ${sale.customerName || ""} ${sale.customerPhone || ""} ${sale.customerAddress || ""} ${descriptions}`.toLowerCase();
      return text.includes(keyword);
    })
    .sort((a, b) => {
      if (sortOrder === "balance-desc") return saleBalance(b) - saleBalance(a);
      if (sortOrder === "voucher-asc") {
        return String(a.voucherNumber || "").localeCompare(String(b.voucherNumber || ""), undefined, { numeric: true });
      }
      return String(fulfillmentDueDate(a)).localeCompare(String(fulfillmentDueDate(b)));
    });

  els.receivablesTable.innerHTML = rows.length
    ? rows
        .map((sale) => {
          const dueState = receivableDueState(sale);
          return `
            <tr class="${dueState === "overdue" ? "overdue-row" : ""}">
              <td>
                <strong>${escapeHtml(fulfillmentDueDate(sale) || "-")}</strong><br>
                <span class="fulfillment-badge ${dueState === "overdue" ? "overdue" : dueState === "today" ? "" : "delivered"}">${escapeHtml(receivableDueLabel(sale))}</span>
                <br><span class="muted">${escapeHtml(fulfillmentMethodLabel(sale.fulfillmentMethod))}</span>
              </td>
              <td>
                ${voucherPopupButton(sale)}<br>
                <span class="muted">Sale: ${escapeHtml(sale.salePerson || "-")}</span>
                ${sale.customerName ? `<br><span class="muted">Customer: ${escapeHtml(sale.customerName)}${sale.customerPhone ? ` · ${escapeHtml(sale.customerPhone)}` : ""}</span>` : ""}
              </td>
              <td>
                <span class="receivable-money-line"><span>Total</span><strong>${money(sale.totalPrice)}</strong></span>
                <span class="receivable-money-line"><span>Paid</span><strong>${money(salePaid(sale))}</strong></span>
              </td>
              <td><strong class="receivable-balance">${money(saleBalance(sale))}</strong></td>
              <td>
                ${hasPermission("sale") ? `<button class="button primary" type="button" data-open-receivable="${sale.id}">ငွေထပ်သွင်းရန်</button>` : `<span class="muted">View only</span>`}
              </td>
            </tr>`;
        })
        .join("")
    : `<tr><td colspan="5"><div class="empty">ဒီ filter အတွက် ကျန်ငွေစာရင်းမရှိပါ</div></td></tr>`;
}

function renderReceivablePaymentModal(sale) {
  if (!sale || !els.receivablePaymentDetails) return;
  const balance = saleBalance(sale);
  const paymentRows = (sale.payments || [])
    .slice()
    .reverse()
    .map(
      (payment) => `
        <div class="voucher-payment-line">
          <div class="voucher-payment-meta">
            ${paymentKindBadge(payment, sale)}
            <span>${escapeHtml(payment.paymentDate || sale.saleDate || "-")} · ${escapeHtml(payment.paymentType || "Cash")}</span>
          </div>
          <strong>${money(payment.amount)}</strong>
        </div>`
    )
    .join("");
  els.receivablePaymentTitle.textContent = `${sale.voucherNumber || "-"} Payment`;
  els.receivablePaymentDetails.innerHTML = `
    <div class="voucher-lookup-heading">
      <strong>${escapeHtml(sale.voucherNumber || "-")}</strong>
      <span>${escapeHtml(sale.salePerson || "-")} · Due ${escapeHtml(fulfillmentDueDate(sale) || "-")} · ${escapeHtml(fulfillmentMethodLabel(sale.fulfillmentMethod))}</span>
    </div>
    <div class="voucher-money-summary lookup-money-summary">
      ${Number(sale.discountAmount || 0) > 0 ? `<div><span>Subtotal</span><strong>${money(sale.subtotal)}</strong></div><div class="discount"><span>Discount</span><strong>− ${money(sale.discountAmount)}</strong></div>` : ""}
      <div><span>Total</span><strong>${money(sale.totalPrice)}</strong></div>
      <div class="paid"><span>Paid</span><strong>${money(salePaid(sale))}</strong></div>
      <div class="balance-due"><span>Balance</span><strong>${money(balance)}</strong></div>
    </div>
    <div class="voucher-payment-list receivable-payment-history">
      <span class="voucher-payment-list-title">Received Payment Records</span>
      ${paymentRows || `<span class="voucher-no-payment">Payment မရှိသေးပါ</span>`}
    </div>`;
}

function openReceivablePaymentModal(saleId) {
  if (!hasPermission("sale")) return;
  const sale = state.sales.find((item) => item.id === saleId);
  if (!sale || saleBalance(sale) <= 0) return;
  activeReceivableSaleId = sale.id;
  els.receivablePaymentForm.reset();
  els.receivablePaymentForm.elements.paymentDate.value = today;
  els.receivablePaymentForm.elements.paymentType.value = sale.payments?.at(-1)?.paymentType || "Cash";
  els.receivablePaymentForm.elements.amount.value = saleBalance(sale);
  els.receivablePaymentStatus.textContent = "";
  renderReceivablePaymentModal(sale);
  openModal(els.receivablePaymentModal);
  els.receivablePaymentForm.elements.amount.focus();
  els.receivablePaymentForm.elements.amount.select();
}

function saveReceivablePayment(event) {
  event.preventDefault();
  if (!hasPermission("sale")) return;
  const sale = state.sales.find((item) => item.id === activeReceivableSaleId);
  if (!sale) {
    els.receivablePaymentStatus.textContent = "Voucher မတွေ့ပါ";
    return;
  }
  const form = els.receivablePaymentForm;
  const amount = Number(form.elements.amount.value || 0);
  const balance = saleBalance(sale);
  if (amount <= 0) {
    els.receivablePaymentStatus.textContent = "Payment Amount ထည့်ပါ";
    form.elements.amount.focus();
    return;
  }
  if (amount > balance) {
    els.receivablePaymentStatus.textContent = `Payment Amount က ကျန်ငွေ ${money(balance)} ထက် မကျော်ရပါ`;
    form.elements.amount.focus();
    return;
  }

  const paymentDate = form.elements.paymentDate.value || today;
  const paymentType = form.elements.paymentType.value || "Cash";
  const previousFulfillmentStatus = sale.fulfillmentStatus;
  sale.payments = sale.payments || [];
  sale.payments.push({
    id: uid("payment"),
    paymentDate,
    paymentType,
    amount,
    note: "Follow-up payment",
    kind: "balance",
  });
  if (form.elements.fulfillmentStatus.value) {
    sale.fulfillmentStatus = form.elements.fulfillmentStatus.value;
  }
  sale.updatedAt = new Date().toISOString();
  const details = [
    `ငွေထပ်သွင်း: ${money(amount)}`,
    `Payment Method: ${paymentType}`,
    `Payment Date: ${paymentDate}`,
  ];
  if (String(previousFulfillmentStatus || "") !== String(sale.fulfillmentStatus || "")) {
    details.push(`ပစ္စည်းပေးအခြေအနေ: ${fulfillmentStatusLabel(previousFulfillmentStatus)} → ${fulfillmentStatusLabel(sale.fulfillmentStatus)}`);
  }
  details.push(`Paid: ${money(salePaid(sale))}`);
  details.push(`Balance: ${money(saleBalance(sale))}`);
  saveState();
  closeModal(els.receivablePaymentModal);
  activeReceivableSaleId = "";
  renderAll();
  showSaleNotice("success", "ငွေထပ်သွင်းပြီးပါပြီ", `${sale.voucherNumber} မှာ ကျန်ငွေထပ်သွင်းပြီးပါပြီ`, details);
}

function isFulfillmentOverdue(sale, compareDate = today) {
  const dueDate = fulfillmentDueDate(sale);
  return (sale.fulfillmentStatus || "pending") !== "delivered" && dueDate && dueDate < compareDate;
}

function renderFulfillmentTable() {
  const selectedDate = els.fulfillmentFilterDate.value;
  const status = els.fulfillmentFilterStatus.value;
  const method = els.fulfillmentFilterMethod.value;
  const keyword = els.fulfillmentSearch.value.trim().toLowerCase();

  const rows = [...state.sales]
    .filter((sale) => {
      const dueDate = fulfillmentDueDate(sale);
      return !selectedDate || dueDate === selectedDate || isFulfillmentOverdue(sale, selectedDate);
    })
    .filter((sale) => status === "all" || (sale.fulfillmentStatus || "pending") === status)
    .filter((sale) => method === "all" || (sale.fulfillmentMethod || "pickup") === method)
    .filter((sale) => {
      const descriptions = (sale.items || []).map((item) => item.description).join(" ");
      const text = `${sale.voucherNumber} ${sale.salePerson} ${sale.customerName || ""} ${sale.customerPhone || ""} ${sale.customerAddress || ""} ${fulfillmentDueDate(sale)} ${fulfillmentMethodLabel(sale.fulfillmentMethod)} ${fulfillmentStatusLabel(sale.fulfillmentStatus)} ${descriptions}`.toLowerCase();
      return text.includes(keyword);
    })
    .sort((a, b) => String(fulfillmentDueDate(a)).localeCompare(String(fulfillmentDueDate(b))));

  els.fulfillmentTable.innerHTML = rows.length
    ? rows
        .map((sale) => {
          const itemSummary = (sale.items || [])
            .map((item) => `${escapeHtml(saleItemCodeText(item))} - ${escapeHtml(item.description)}`)
            .join("<br>");
          const dueDate = fulfillmentDueDate(sale) || "-";
          const overdue = isFulfillmentOverdue(sale, selectedDate || today);
          return `
            <tr class="${overdue ? "overdue-row" : ""}">
              <td><strong>${escapeHtml(dueDate)}</strong><br><span class="muted">${escapeHtml(sale.saleDate || "-")} sale</span>${overdue ? `<br><span class="fulfillment-badge overdue">Overdue</span>` : ""}</td>
              <td>${voucherPopupButton(sale)}<br><span class="muted">${escapeHtml(sale.salePerson || "-")}</span>${sale.customerName ? `<br><span class="muted">Customer: ${escapeHtml(sale.customerName)}${sale.customerPhone ? ` · ${escapeHtml(sale.customerPhone)}` : ""}</span>` : ""}<br><span class="muted">${itemSummary || "-"}</span></td>
              <td>${escapeHtml(fulfillmentMethodLabel(sale.fulfillmentMethod))}</td>
              <td><span class="fulfillment-badge ${sale.fulfillmentStatus === "delivered" ? "delivered" : ""}">${escapeHtml(fulfillmentStatusLabel(sale.fulfillmentStatus))}</span></td>
              <td>
                <div class="row-actions">
                  <select data-fulfillment-status="${sale.id}" aria-label="Update fulfillment status">
                    <option value="pending" ${sale.fulfillmentStatus !== "delivered" ? "selected" : ""}>မပေးရသေး</option>
                    <option value="delivered" ${sale.fulfillmentStatus === "delivered" ? "selected" : ""}>ပေးပြီး</option>
                  </select>
                  <button class="button secondary" type="button" data-edit-voucher="${sale.id}">Edit</button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("")
    : `<tr><td colspan="5"><div class="empty">ဒီ filter အတွက် record မရှိသေးပါ</div></td></tr>`;
}

function thadingyutOrderRowHtml(sale) {
  const productionOrders = thadingyutProductionOrders(sale);
  const completed = isThadingyutOrderComplete(sale);
  const productionStatus = productionOrders.length
    ? [...new Set(productionOrders.map((order) => productionOrderStatusLabel(order.status)))].join(" / ")
    : "Production Order မတင်ရသေး";
  const itemSummary = (sale.items || [])
    .map((item) => `${escapeHtml(saleItemCodeText(item))} - ${escapeHtml(item.description)} × ${escapeHtml(item.quantity || 1)}`)
    .join("<br>");
  return `
    <tr>
      <td>
        ${voucherPopupButton(sale)}<br>
        <span class="muted">${escapeHtml(sale.salePerson || "-")}</span>
      </td>
      <td>
        ${itemSummary || "-"}
        ${sale.note ? `<br><span class="muted">Note: ${escapeHtml(sale.note)}</span>` : ""}
      </td>
      <td><span class="fulfillment-badge ${completed ? "delivered" : ""}">${escapeHtml(productionStatus)}</span></td>
      <td>
        <div class="row-actions">
          <button class="button secondary" type="button" data-edit-voucher="${sale.id}">Edit</button>
        </div>
      </td>
    </tr>`;
}

function renderThadingyutOrders() {
  if (!els.thadingyutPendingTable || !els.thadingyutCompletedTable) return;
  const keyword = (els.thadingyutSearch?.value || "").trim().toLowerCase();
  const orders = state.sales
    .filter((sale) => fulfillmentDueDate(sale) === THADINGYUT_ORDER_DATE)
    .filter((sale) => {
      const descriptions = (sale.items || []).map((item) => item.description).join(" ");
      const text = `${sale.voucherNumber || ""} ${sale.salePerson || ""} ${descriptions} ${sale.note || ""}`.toLowerCase();
      return text.includes(keyword);
    })
    .sort((a, b) =>
      String(a.voucherNumber || "").localeCompare(String(b.voucherNumber || ""), undefined, { numeric: true })
    );
  const pending = orders.filter((sale) => !isThadingyutOrderComplete(sale));
  const completed = orders.filter(isThadingyutOrderComplete);

  els.thadingyutTotalCount.textContent = orders.length;
  els.thadingyutPendingCount.textContent = pending.length;
  els.thadingyutCompletedCount.textContent = completed.length;
  els.thadingyutPendingPill.textContent = `${pending.length} Order`;
  els.thadingyutCompletedPill.textContent = `${completed.length} Order`;
  els.thadingyutPendingTable.innerHTML = pending.length
    ? pending.map(thadingyutOrderRowHtml).join("")
    : `<tr><td colspan="4"><div class="empty">မပြီးသေးသော Oct 26 order မရှိပါ</div></td></tr>`;
  els.thadingyutCompletedTable.innerHTML = completed.length
    ? completed.map(thadingyutOrderRowHtml).join("")
    : `<tr><td colspan="4"><div class="empty">ပြီးစီးသော Oct 26 order မရှိသေးပါ</div></td></tr>`;
}

function updateFulfillmentStatus(id, status) {
  const sale = state.sales.find((item) => item.id === id);
  if (!sale) return;
  sale.fulfillmentStatus = status;
  sale.updatedAt = new Date().toISOString();
  saveState();
  renderAll();
}

function codeCheckRows() {
  return state.sales.flatMap((sale) =>
    pendingCodeItemsForSale(sale).map((item) => ({
      sale,
      item,
    }))
  );
}

function renderCodeCheckTable() {
  if (!els.codeCheckTable) return;
  const keyword = (els.codeCheckSearch?.value || "").trim().toLowerCase();
  const rows = codeCheckRows()
    .filter(({ sale, item }) => {
      const text = `${sale.voucherNumber} ${sale.salePerson} ${sale.saleDate} ${sale.fulfillmentDate} ${item.description}`.toLowerCase();
      return text.includes(keyword);
    })
    .sort((a, b) => {
      const dueCompare = String(a.sale.fulfillmentDate || a.sale.saleDate || "").localeCompare(String(b.sale.fulfillmentDate || b.sale.saleDate || ""));
      if (dueCompare) return dueCompare;
      return String(a.sale.voucherNumber || "").localeCompare(String(b.sale.voucherNumber || ""));
    });

  els.codeCheckTable.innerHTML = rows.length
    ? rows
        .map(({ sale, item }) => {
          const rowId = `${sale.id}|${item.id}`;
          const suggestedCode = suggestedCodeFromDescription(item.description);
          return `
            <tr>
              <td>${voucherPopupButton(sale)}<br><span class="muted">${escapeHtml(sale.salePerson || "-")} • ${escapeHtml(sale.saleDate || "-")}</span></td>
              <td><span class="pending-code">Code Pending</span><br>${escapeHtml(item.description || "-")}<br><span class="muted">Qty ${escapeHtml(item.quantity || 1)} • ${money(item.price)}</span></td>
              <td>${escapeHtml(sale.fulfillmentDate || sale.saleDate || "-")}<br><span class="muted">${escapeHtml(fulfillmentMethodLabel(sale.fulfillmentMethod))}</span></td>
              <td>
                <div class="code-check-action-cell">
                  <div class="code-link-row">
                    <input value="${escapeHtml(suggestedCode)}" placeholder="Product Code" data-code-check-input="${escapeHtml(rowId)}" />
                    <button class="button secondary tiny-button" type="button" data-code-check-link="${escapeHtml(rowId)}">Link</button>
                  </div>
                  <button class="button ghost tiny-button" type="button" data-code-not-required="${escapeHtml(rowId)}">Code မလို</button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("")
    : `<tr><td colspan="4"><div class="empty">Code ထည့်ရန်ကျန်နေတဲ့ voucher မရှိပါ</div></td></tr>`;
}

function linkSavedSaleItemToStock(saleId, itemId, productCode) {
  if (!hasPermission("codecheck")) return;
  const sale = state.sales.find((entry) => entry.id === saleId);
  const item = sale?.items?.find((entry) => entry.id === itemId);
  const code = normalizeCode(productCode || "");
  if (!sale || !item || !code) return;

  const stockItem = state.stock.find((stock) => stock.productCode === code);
  if (!stockItem) {
    alert("ဒီ Product Code ကို Stock ထဲမတွေ့ပါ");
    return;
  }
  if (!isShopInventoryItem(stockItem)) {
    alert("ဒီ Product Code က ဆိုင်ထဲမရောက်သေးပါ။ Inventory မှာ ဆိုင်အရောင်းသို့ အရင်ရွှေ့ပါ");
    return;
  }

  const isSku = stockItem.itemType === "sku";
  const soldToOtherVoucher = !isSku && stockItem.status === "sold" && stockItem.saleId !== sale.id;
  const usedByOtherSaleItem =
    !isSku &&
    state.sales.some((otherSale) =>
      otherSale.id !== sale.id && (otherSale.items || []).some((otherItem) => otherItem.stockId === stockItem.id)
    );
  const usedInSameSale =
    !isSku && (sale.items || []).some((otherItem) => otherItem.id !== item.id && (otherItem.stockId === stockItem.id || otherItem.productCode === code));
  if (!isSku && stockItem.status === "reserved") {
    alert("ဒီ Product Code ကို Customer အတွက် Reserved လုပ်ထားပါတယ်။ Inventory မှာ Available ပြန်ထားပြီးမှ ရောင်းပါ");
    return;
  }
  if (soldToOtherVoucher || usedByOtherSaleItem || usedInSameSale) {
    alert("ဒီ Product Code က ရောင်းပြီးသား / အခြား voucher ထဲပါပြီးသားဖြစ်သည်");
    return;
  }

  const quantity = Math.max(1, Number(item.quantity || 1));
  if (isQuantityTrackedSku(stockItem) && (!Number.isSafeInteger(quantity) || Number(stockItem.quantityAvailable || 0) < quantity)) {
    alert(`SKU လက်ကျန် ${stockItem.quantityAvailable || 0} ခုပဲရှိပါတယ်`);
    return;
  }
  if (item.stockId === stockItem.id) return;

  item.type = isSku ? "sku_stock" : "stock";
  item.stockId = stockItem.id;
  item.productCode = code;
  item.description = stockItem.description || item.description;
  if (isQuantityTrackedSku(stockItem)) {
    Object.assign(item, finalizeSkuSaleItem(item, stockItem));
  }
  const resolvedCost = resolvedSaleItemCostState(item, stockItem);
  item.unitCost = resolvedCost.unitCost;
  item.cost = resolvedCost.unitCost * quantity;
  item.pendingBouquetCash = resolvedCost.pendingBouquetCash;
  item.costSource = resolvedCost.costSource;
  item.requiresCode = true;
  recalculateSaleProductionCost(sale);
  sale.updatedAt = new Date().toISOString();

  if (isSku && !isCashInventoryItem(stockItem)) {
    stockItem.quantityAvailable = Math.max(0, Number(stockItem.quantityAvailable || 0) - quantity);
    stockItem.status = stockItem.quantityAvailable > 0 ? "available" : "sold";
  } else if (isSku) {
    stockItem.quantityAvailable = 0;
    stockItem.quantityTotal = 0;
    stockItem.status = "available";
  } else {
    stockItem.status = "sold";
    stockItem.saleId = sale.id;
    stockItem.soldAt = sale.saleDate;
  }
  stockItem.updatedAt = new Date().toISOString();

  completeVoucherOrdersFromStock(sale, [stockItem], state.productionOrders);
  saveState();
  renderAll();
}

function markSavedSaleItemCodeNotRequired(saleId, itemId) {
  if (!hasPermission("codecheck")) return;
  const sale = state.sales.find((entry) => entry.id === saleId);
  const item = sale?.items?.find((entry) => entry.id === itemId);
  if (!sale || !item) return;

  item.requiresCode = false;
  item.type = item.type === "stock" || item.type === "sku_stock" ? "manual" : item.type || "manual";
  sale.updatedAt = new Date().toISOString();
  removeObsoleteVoucherProductionOrders(sale);
  saveState();
  renderAll();
}

function clearVoucherSearchPanel() {
  els.voucherSearch.value = "";
  els.extraPaymentDate.value = today;
  els.extraPaymentAmount.value = "";
  els.extraFulfillmentStatus.value = "";
  renderVoucherPaymentDetails();
}

function renderVoucherPaymentDetails() {
  const sale = findVoucher();
  document.querySelector("#voucherPaymentFields").hidden = !sale;
  if (!sale) {
    els.voucherPaymentDetails.textContent = els.voucherSearch.value.trim() ? "ဒီနံပါတ်နဲ့ Voucher မတွေ့ပါ။" : "";
    els.voucherPaymentDetails.hidden = !els.voucherSearch.value.trim();
    els.extraPaymentAmount.value = "";
    return;
  }
  els.voucherPaymentDetails.hidden = false;

  const balance = saleBalance(sale);
  const outstanding = saleOutstanding(sale);
  const paymentRows = (sale.payments || [])
    .map(
      (payment) => `
        <div class="payment-edit-row" data-payment-row="${payment.id}">
          ${paymentKindBadge(payment, sale)}
          <input type="date" value="${escapeHtml(payment.paymentDate)}" data-payment-field="paymentDate" aria-label="Payment date" title="Payment Date" />
          <select data-payment-field="paymentType" aria-label="Payment type">
            ${paymentTypes
              .map((type) => `<option ${payment.paymentType === type ? "selected" : ""}>${type}</option>`)
              .join("")}
          </select>
          <input type="number" min="0" step="1" value="${Number(payment.amount || 0)}" data-payment-field="amount" aria-label="Payment amount" title="Payment Amount" placeholder="Payment Amount" />
          <div class="payment-edit-actions">
            <button class="button secondary" type="button" data-save-payment="${payment.id}">Save</button>
            <button class="icon-button danger" type="button" data-delete-payment="${payment.id}" title="Delete payment">${lucideMarkup("trash-2")}</button>
          </div>
        </div>
      `
    )
    .join("");
  els.voucherPaymentDetails.innerHTML = `
    <div class="voucher-lookup-heading">
      <strong>${escapeHtml(sale.voucherNumber)}</strong>
      <span>${escapeHtml(sale.salePerson)} · ${escapeHtml(sale.saleDate)} · ${sale.items?.length || 0} items</span>
    </div>
    ${sale.customerName ? `<div class="voucher-lookup-meta">Customer: ${escapeHtml(sale.customerName)}${sale.customerPhone ? ` · ${escapeHtml(sale.customerPhone)}` : ""}${sale.customerAddress ? ` · ${escapeHtml(sale.customerAddress)}` : ""}</div>` : ""}
    <div class="voucher-money-summary lookup-money-summary">
      <div><span>Total</span><strong>${money(sale.totalPrice)}</strong></div>
      <div class="paid"><span>Paid</span><strong>${money(salePaid(sale))}</strong></div>
      <div class="${balance > 0 ? "balance-due" : "balance-clear"}"><span>${outstanding < 0 ? "Overpaid" : "Balance"}</span><strong>${money(outstanding < 0 ? Math.abs(outstanding) : balance)}</strong></div>
    </div>
    <div class="voucher-payment-editor">
      <span class="voucher-payment-list-title">Received Payment Records</span>
      ${paymentRows || `<span class="voucher-no-payment">Payment မရှိသေးပါ</span>`}
    </div>
    <div class="voucher-lookup-meta">${escapeHtml(fulfillmentMethodLabel(sale.fulfillmentMethod))} · ${escapeHtml(fulfillmentStatusLabel(sale.fulfillmentStatus))}</div>
    <button class="button ghost danger-text full-width" type="button" data-delete-current-voucher="${sale.id}">Voucher ဖျက်မယ်</button>
  `;
  els.extraPaymentAmount.value = balance || "";
}

function addVoucherPayment() {
  if (!hasPermission("sale")) return;
  const sale = findVoucher();
  if (!sale) {
    els.saleStatus.textContent = "Voucher မတွေ့ပါ";
    renderVoucherPaymentDetails();
    showSaleNotice("warning", "Voucher မတွေ့ပါ", "ရိုက်ထားတဲ့ Voucher Number ကို မတွေ့ပါ", [
      "Voucher number ပြန်စစ်ပါ",
    ]);
    return;
  }

  const amount = Number(els.extraPaymentAmount.value || 0);
  if (!amount) {
    els.saleStatus.textContent = "Payment amount ထည့်ပါ";
    showSaleNotice("warning", "Payment Amount လိုနေပါတယ်", "ထပ်သွင်းမယ့်ငွေပမာဏ ထည့်ပေးပါ", [
      "Amount box ထဲမှာ ရရှိသောငွေကို ရိုက်ပါ",
    ]);
    return;
  }
  const balance = saleBalance(sale);
  if (balance <= 0) {
    els.saleStatus.textContent = "ဒီ Voucher က အကုန်ရှင်းပြီးသားဖြစ်ပါတယ်";
    renderVoucherPaymentDetails();
    showSaleNotice("info", "အကုန်ရှင်းပြီးသားပါ", `${sale.voucherNumber} မှာ ကျန်ငွေမရှိတော့ပါ`, [
      `Paid: ${money(salePaid(sale))}`,
      `Balance: ${money(saleBalance(sale))}`,
    ]);
    return;
  }
  if (amount > balance) {
    els.saleStatus.textContent = `Payment amount က ကျန်ငွေ ${money(balance)} ထက်များနေပါတယ်`;
    showSaleNotice("warning", "Payment Amount များနေပါတယ်", `Payment amount က ကျန်ငွေ ${money(balance)} ထက် မကျော်ရပါ`, [
      `အခုရိုက်ထားသော amount: ${money(amount)}`,
    ]);
    return;
  }

  const paymentDate = els.extraPaymentDate.value;
  const paymentType = els.extraPaymentType.value;
  const previousFulfillmentStatus = sale.fulfillmentStatus;
  sale.payments = sale.payments || [];
  sale.payments.push({
    id: uid("payment"),
    paymentDate,
    paymentType,
    amount,
    note: "Follow-up payment",
    kind: "balance",
  });
  if (els.extraFulfillmentStatus.value) {
    sale.fulfillmentStatus = els.extraFulfillmentStatus.value;
  }
  const details = [
    `ငွေထပ်သွင်း: ${money(amount)}`,
    `Payment Method: ${paymentType}`,
    `Payment Date: ${paymentDate}`,
  ];
  if (String(previousFulfillmentStatus || "") !== String(sale.fulfillmentStatus || "")) {
    details.push(`ပစ္စည်းပေးအခြေအနေ: ${fulfillmentStatusLabel(previousFulfillmentStatus)} → ${fulfillmentStatusLabel(sale.fulfillmentStatus)}`);
  }
  details.push(`Paid: ${money(salePaid(sale))}`);
  details.push(`Balance: ${money(saleBalance(sale))}`);
  sale.updatedAt = new Date().toISOString();
  saveState();
  els.saleStatus.textContent = `${sale.voucherNumber} payment ထပ်သွင်းပြီး`;
  renderAll();
  clearVoucherSearchPanel();
  showSaleNotice("success", "ငွေထပ်သွင်းပြီးပါပြီ", `${sale.voucherNumber} မှာ ကျန်ငွေထပ်သွင်းပြီးပါပြီ`, details);
}

function saveVoucherPayment(paymentId, saleId = "", container = els.voucherPaymentDetails) {
  if (!hasPermission("sale")) return;
  const sale = saleId ? state.sales.find((item) => item.id === saleId) : findVoucher();
  if (!sale) return;
  const payment = (sale.payments || []).find((item) => item.id === paymentId);
  const row = container.querySelector(`[data-payment-row="${paymentId}"]`);
  if (!payment || !row) return;

  const nextAmount = Number(row.querySelector('[data-payment-field="amount"]').value || 0);
  const totalWithoutThisPayment = salePaid(sale) - Number(payment.amount || 0);
  if (nextAmount <= 0) {
    els.saleStatus.textContent = "Payment amount ထည့်ပါ";
    showSaleNotice("warning", "Payment Amount လိုနေပါတယ်", "Payment ပြင်ရန် amount ထည့်ပေးပါ");
    return;
  }
  if (totalWithoutThisPayment + nextAmount > Number(sale.totalPrice || 0)) {
    const remaining = Math.max(0, Number(sale.totalPrice || 0) - totalWithoutThisPayment);
    els.saleStatus.textContent = `Payment amount က ကျန်ငွေ ${money(remaining)} ထက်များနေပါတယ်`;
    showSaleNotice("warning", "Payment Amount များနေပါတယ်", `Payment amount က ကျန်ငွေ ${money(remaining)} ထက် မကျော်ရပါ`, [
      `အခုရိုက်ထားသော amount: ${money(nextAmount)}`,
    ]);
    return;
  }

  const beforePayment = { ...payment };
  const nextPaymentDate = row.querySelector('[data-payment-field="paymentDate"]').value;
  const nextPaymentType = row.querySelector('[data-payment-field="paymentType"]').value;
  payment.paymentDate = nextPaymentDate;
  payment.paymentType = nextPaymentType;
  payment.amount = nextAmount;
  const details = [];
  if (String(beforePayment.paymentDate || "") !== String(payment.paymentDate || "")) {
    details.push(`Payment Date: ${beforePayment.paymentDate || "-"} → ${payment.paymentDate || "-"}`);
  }
  if (String(beforePayment.paymentType || "") !== String(payment.paymentType || "")) {
    details.push(`Payment Method: ${beforePayment.paymentType || "-"} → ${payment.paymentType || "-"}`);
  }
  if (Number(beforePayment.amount || 0) !== Number(payment.amount || 0)) {
    details.push(`Amount: ${money(beforePayment.amount)} → ${money(payment.amount)}`);
  }
  if (!details.length) details.push("ငွေလက်ခံစာကြောင်းကို ပြောင်းလဲချက်မရှိဘဲ ပြန်သိမ်းထားပါတယ်");
  details.push(`Paid: ${money(salePaid(sale))}`);
  details.push(`Balance: ${money(saleBalance(sale))}`);
  sale.updatedAt = new Date().toISOString();
  saveState();
  els.saleStatus.textContent = `${sale.voucherNumber} payment ပြင်ပြီး`;
  renderAll();
  if (saleId) openPaymentHistoryModal(sale.id);
  else clearVoucherSearchPanel();
  showSaleNotice("success", "ငွေလက်ခံစာကြောင်း ပြင်ပြီးပါပြီ", `${sale.voucherNumber} မှာ အောက်ပါအချက်တွေ ပြင်ပြီးပါပြီ`, details);
}

function deleteVoucherPayment(paymentId, saleId = "") {
  if (!hasPermission("sale")) return;
  const sale = saleId ? state.sales.find((item) => item.id === saleId) : findVoucher();
  if (!sale) return;
  const deletedPayment = (sale.payments || []).find((payment) => payment.id === paymentId);
  sale.payments = (sale.payments || []).filter((payment) => payment.id !== paymentId);
  sale.updatedAt = new Date().toISOString();
  saveState();
  els.saleStatus.textContent = `${sale.voucherNumber} payment ဖျက်ပြီး`;
  renderAll();
  if (saleId) openPaymentHistoryModal(sale.id);
  else clearVoucherSearchPanel();
  showSaleNotice("success", "ငွေလက်ခံစာကြောင်း ဖျက်ပြီးပါပြီ", `${sale.voucherNumber} ထဲက ငွေလက်ခံစာကြောင်းကို ဖျက်ပြီးပါပြီ`, [
    deletedPayment ? `ဖျက်လိုက်သောငွေ: ${money(deletedPayment.amount)} (${deletedPayment.paymentType} • ${deletedPayment.paymentDate})` : "",
    `Paid: ${money(salePaid(sale))}`,
    `Balance: ${money(saleBalance(sale))}`,
  ]);
}

function removeProductionOrdersForVoucher(sale) {
  const voucher = String(sale.voucherNumber || "").trim().toLowerCase();
  const removed = state.productionOrders.filter((order) =>
    order.sourceSaleId ? order.sourceSaleId === sale.id :
      Boolean(voucher) && String(order.voucherNumber || "").trim().toLowerCase() === voucher
  );
  const ids = new Set(removed.map((order) => order.id));
  state.productionOrders = state.productionOrders.filter((order) => !ids.has(order.id));
  if (ids.has(linkingProductionOrderId)) cancelProductionCodeEntry();
  return removed;
}

function deleteVoucher(id) {
  if (!hasPermission("sale")) return;
  const sale = state.sales.find((item) => item.id === id);
  if (!sale) return;
  const ok = confirm(`${sale.voucherNumber} voucher ကိုဖျက်မည်။ Stock status ကို available ပြန်လုပ်မည်။ သေချာပါသလား?`);
  if (!ok) return;
  releaseSaleStock(sale);
  const archivedProductionOrders = removeProductionOrdersForVoucher(sale);
  state.archivedSales = Array.isArray(state.archivedSales) ? state.archivedSales : [];
  state.archivedSales.unshift({
    ...cloneSharedState(sale),
    productionOrders: cloneSharedState(archivedProductionOrders),
    archivedAt: new Date().toISOString(),
    archivedBy: currentStaff()?.name || "Unknown",
  });
  state.sales = state.sales.filter((item) => item.id !== id);
  if (editingSaleId === id) clearSaleForm();
  if (els.voucherSearch.value.trim().toLowerCase() === sale.voucherNumber.toLowerCase()) {
    els.voucherSearch.value = "";
  }
  saveState();
  els.saleStatus.textContent = `${sale.voucherNumber} voucher ဖျက်ပြီး`;
  renderAll();
  renderVoucherPaymentDetails();
  showSaleNotice("success", "Voucher ဖျက်ပြီးပါပြီ", `${sale.voucherNumber} ကိုဖျက်ပြီး Stock status ပြန်ဖွင့်ပြီးပါပြီ`);
}

function isDeliveryExpenseEntry(form) {
  return staffSessionEnabled && !editingExpenseId && form.category.value === "Delivery";
}

function deliveryExpenseSelection(form) {
  if (!isDeliveryExpenseEntry(form)) return {};
  const number = form.deliveryVoucher.value.trim().toLowerCase();
  const sale = number && state.sales.find((item) => String(item.voucherNumber).trim().toLowerCase() === number);
  const items = (sale?.items || []).filter((item) => !item.stockId && /^(?:deli(?:very)?\b|ပို့ခ|ပို့ဆောင်ခ)/iu.test(String(item.description || "").trim()));
  const charge = items.reduce((total, item) => total + Number(item.price || 0), 0);
  return { sale, items, charge, difference: Number(form.amount.value) - charge };
}

function renderDeliveryExpenseFields() {
  const form = els.expenseForm;
  const enabled = isDeliveryExpenseEntry(form);
  const fields = document.querySelector("#deliveryExpenseFields");
  fields.hidden = !enabled;
  form.deliveryVoucher.required = enabled;
  form.description.required = !enabled;
  form.description.closest("label").hidden = enabled;
  document.querySelector("#expenseAmountLabel").textContent = enabled ? "Rider ကို တကယ်ပေးတဲ့ငွေ" : "Amount";
  const { sale, items, charge, difference } = deliveryExpenseSelection(form);
  const hasFee = Boolean(items?.length);
  const needsReason = hasFee && form.amount.value !== "" && difference !== 0;
  document.querySelector("#deliveryExpenseReasonField").hidden = !needsReason;
  form.deliveryReason.required = needsReason;
  document.querySelector("#deliveryExpenseSummary").textContent = hasFee
    ? `Voucher ${sale.voucherNumber} · Customer Deli ခ ${money(charge)}${needsReason ? ` · ကွာဟချက် ${money(difference)}` : ""}`
    : form.deliveryVoucher.value.trim() ? (sale ? "Voucher မှာ Delivery item မတွေ့ပါ။" : "ဒီနံပါတ်နဲ့ Voucher မတွေ့ပါ။") : "";
}

async function saveDeliveryExpense(form) {
  const status = els.expenseSyncStatus;
  const { sale, items, charge, difference } = deliveryExpenseSelection(form);
  const reason = form.deliveryReason.value.trim();
  status.hidden = false;
  if (!sale || !items?.length || (difference && !reason)) {
    status.textContent = "Delivery item ပါတဲ့ Voucher နဲ့ ငွေကွာဟချက် အကြောင်းပြချက်ကို စစ်ပါ။";
    return;
  }
  const submit = form.querySelector('button[type="submit"]');
  submit.disabled = true;
  status.textContent = "Delivery Expense သိမ်းနေသည်…";
  try {
    const expenseDate = els.expenseDate.value;
    const response = await fetch("/api/delivery-expense", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ saleId: sale.id, expenseDate, amount: Number(form.amount.value), paidBy: form.paidBy.value, reason, expectedCharge: charge }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Delivery Expense မသိမ်းနိုင်ပါ။");
    form.reset();
    els.expenseDate.value = expenseDate;
    renderDeliveryExpenseFields();
    await pullSharedState();
    status.textContent = "Delivery Expense ကို Voucher နဲ့ ချိတ်ပြီး Cloud မှာ သိမ်းပြီးပါပြီ။";
  } catch (error) {
    status.textContent = error.message;
  } finally {
    submit.disabled = false;
  }
}

function showExpenseQueueStatus(message) {
  els.expenseSyncStatus.hidden = false;
  els.expenseSyncStatus.textContent = message;
}

function flushLiveExpenseQueue() {
  const staffId = cloudStaff?.id;
  if (!liveDeviceQueues || !staffId) return Promise.resolve();
  if (expenseQueueFlush) return expenseQueueFlush;
  clearTimeout(expenseQueueRetry);
  expenseQueueFlush = (async () => {
    const storage = await voucherStorage();
    const entries = await storage.readLegacyExpenses(staffId);
    if (!entries.length || cloudStaff?.id !== staffId) return;
    for (const entry of entries) queuedExpenses.set(entry.id, entry);
    renderExpenseTable();
    showExpenseQueueStatus("Cloud သို့ Expense သိမ်းနေသည်…");
    let blocked = false;
    let saved = false;
    for (const entry of entries) {
      if (cloudStaff?.id !== staffId) return;
      const response = await fetch(SHARED_SYNC_ENDPOINT, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({ expenseWrite: true, baseCursor: entry.baseCursor ?? 0,
          patch: { arrays: { expenses: { upserts: [entry.expense] } } } }),
      });
      if ([400, 401, 403, 409].includes(response.status)) {
        blocked = true;
        continue;
      }
      if (!response.ok || (await response.json()).applied !== 1) throw Error("Expense save is unconfirmed");
      await storage.removeLegacyExpense(entry.id);
      queuedExpenses.delete(entry.id);
      saved = true;
    }
    if (cloudStaff?.id !== staffId) return;
    showExpenseQueueStatus(blocked
      ? "Cloud မှာ မသိမ်းရသေးတဲ့ Expense ရှိပါတယ်။ စက်ထဲမှာ သိမ်းထားပြီး Cloud စာရင်းနဲ့ ပြန်စစ်ပါ။"
      : "Expense ကို Cloud မှာ သိမ်းပြီးပါပြီ။");
    if (saved && hasPageWorkspace()) void pullSharedStateAndReschedule();
  })().catch(() => {
    if (cloudStaff?.id !== staffId) return;
    showExpenseQueueStatus("Expense ကို စက်ထဲ သိမ်းထားပါတယ်။ Cloud သို့ ထပ်ကြိုးစားပါမယ်။");
    expenseQueueRetry = setTimeout(flushLiveExpenseQueue, 15000);
  }).finally(() => { expenseQueueFlush = null; });
  return expenseQueueFlush;
}

async function addExpense(form) {
  if (!hasPermission("expense")) return;
  const existingExpense = editingExpenseId ? state.expenses.find((expense) => expense.id === editingExpenseId) : null;
  const staff = currentStaff();
  if (editingExpenseId && (!existingExpense || !expenseVisibleForStaff(existingExpense, staff))) return;
  const expense = existingExpense ? { ...existingExpense } : {
    id: uid("expense"),
    expenseDate: els.expenseDate.value,
    createdAt: new Date().toISOString(),
    ...(expenseOwnershipEnabled && staff ? { createdByStaffId: staff.id, createdBy: staff.name } : {}),
  };

  Object.assign(expense, {
    updatedAt: new Date().toISOString(),
    expenseDate: els.expenseDate.value,
    category: form.category.value || "Uncategorized",
    description: form.description.value.trim(),
    amount: Number(form.amount.value),
    paidBy: form.paidBy.value || "Cash",
  });

  if (liveDeviceQueues) {
    const staffId = cloudStaff?.id;
    const submit = form.querySelector('button[type="submit"]');
    if (!staffId || submit.disabled || queuedExpenses.has(expense.id)) return;
    const entry = { id: expense.id, expense, staffId, baseCursor: existingExpense ? sharedSyncUpdatedAt : 0 };
    submit.disabled = true;
    try {
      const storage = await voucherStorage();
      await storage.enqueueLegacyExpense(entry);
    } catch {
      showExpenseQueueStatus("Expense ကို စက်ထဲ မသိမ်းရသေးပါ။ ထပ်စမ်းပါ။");
      return;
    } finally {
      submit.disabled = false;
    }
    queuedExpenses.set(entry.id, entry);
    showExpenseQueueStatus("Expense ကို စက်ထဲ သိမ်းထားပါတယ်။ Cloud သို့ သိမ်းနေသည်…");
    if (expenseQueueFlush) void expenseQueueFlush.then(() => flushLiveExpenseQueue());
    else void flushLiveExpenseQueue();
  } else if (existingExpense) Object.assign(existingExpense, expense);
  else state.expenses.unshift(expense);
  editingExpenseId = "";
  if (!liveDeviceQueues) {
    const syncOverHttp = location.protocol.startsWith("http");
    if (syncOverHttp && els.expenseSyncStatus) els.expenseSyncStatus.hidden = false;
    saveState();
    if (syncOverHttp) void flushSharedStateSave();
  }
  form.reset();
  els.expenseDate.value = expense.expenseDate;
  setButtonIconLabel(els.expenseForm.querySelector("button[type=\"submit\"]"), "plus", "Expense ထည့်မယ်");
  renderAll();
  renderDeliveryExpenseFields();
}

function editExpense(id) {
  if (!hasPermission("expense") || queuedExpenses.has(id)) return;
  const expense = state.expenses.find((item) => item.id === id);
  if (!expense || expense.deliverySaleId || !expenseVisibleForStaff(expense, currentStaff())) return;
  editingExpenseId = id;
  els.expenseDate.value = expense.expenseDate;
  renderDropdowns();
  els.expenseForm.category.value = expenseCategoryName(expense.category);
  els.expenseForm.description.value = expense.description || "";
  els.expenseForm.amount.value = expense.amount || "";
  els.expenseForm.paidBy.value = expensePaidBy(expense);
  els.expenseForm.querySelector("button[type=\"submit\"]").textContent = "Expense ပြင်မယ်";
  renderExpenseTable();
  renderDeliveryExpenseFields();
}

function deleteExpense(id) {
  if (!hasPermission("expense") || queuedExpenses.has(id)) return;
  const expense = state.expenses.find((item) => item.id === id);
  if (!expense || !expenseVisibleForStaff(expense, currentStaff())) return;
  const linked = expense.deliverySaleId;
  if (linked && (currentStaff()?.role !== "admin" || !confirm("Voucher နဲ့ ချိတ်ထားတဲ့ Delivery Expense ကို ဖျက်မလား?"))) return;
  state.expenses = state.expenses.filter((expense) => expense.id !== id);
  if (editingExpenseId === id) {
    editingExpenseId = "";
    els.expenseForm.reset();
    els.expenseDate.value = today;
    setButtonIconLabel(els.expenseForm.querySelector("button[type=\"submit\"]"), "plus", "Expense ထည့်မယ်");
    renderDeliveryExpenseFields();
  }
  saveState();
  renderAll();
}

function expenseVisibleForStaff(expense, staff) {
  return !expenseOwnershipEnabled || staff?.role === "admin" || Boolean(staff?.id && expense.createdByStaffId === staff.id);
}

function scopeExpenseCache(staff) {
  if (!expenseOwnershipEnabled || staff.role === "admin") return;
  const own = (expense) => expenseVisibleForStaff(expense, staff);
  state.expenses = state.expenses.filter(own);
  if (sharedSyncBase) {
    sharedSyncBase = { ...sharedSyncBase, expenses: (sharedSyncBase.expenses || []).filter(own) };
  }
  if (sharedSyncLocalSnapshot) {
    sharedSyncLocalSnapshot = { ...sharedSyncLocalSnapshot, expenses: (sharedSyncLocalSnapshot.expenses || []).filter(own) };
  }
  if (sharedSyncDeleteIntents.expenses?.length) {
    const ownIds = new Set([...state.expenses, ...(sharedSyncBase?.expenses || [])].map((expense) => expense.id));
    sharedSyncDeleteIntents.expenses = sharedSyncDeleteIntents.expenses.filter((id) => ownIds.has(id));
    persistSyncDeleteIntents();
  }
}

function renderExpenseTable() {
  const selectedDate = els.expenseDate.value || today;
  const selectedCategory = els.expenseCategoryFilter?.value || "";
  const staff = currentStaff();
  const showCreator = expenseOwnershipEnabled && staff?.role === "admin";
  const visibleExpenses = new Map(state.expenses.filter((expense) => expenseVisibleForStaff(expense, staff))
    .map((expense) => [expense.id, expense]));
  for (const entry of queuedExpenses.values()) {
    if (entry.staffId === cloudStaff?.id) visibleExpenses.set(entry.id, entry.expense);
  }
  const rows = [...visibleExpenses.values()]
    .filter((expense) => expense.expenseDate === selectedDate)
    .filter((expense) => !selectedCategory || expenseCategoryName(expense.category) === selectedCategory)
    .sort((a, b) => byDateDesc(a, b, "createdAt"));
  const total = rows.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  els.expenseTableTotal.textContent = money(total);
  if (els.expenseTableTotalLabel) {
    els.expenseTableTotalLabel.textContent = selectedCategory ? `${selectedCategory} Total` : "Daily Total";
  }
  const expandedExpenses = new Set(
    Array.from(els.expenseTable.querySelectorAll('[data-expense-details][aria-expanded="true"]'), (button) => button.dataset.expenseDetails),
  );
  els.expenseTable.innerHTML = rows.length
    ? rows
        .map((expense, index) => {
          const category = expenseCategoryName(expense.category);
          const description = expense.description?.trim() || "";
          const deliverySale = expense.deliverySaleId
            ? state.sales.find((sale) => sale.id === expense.deliverySaleId)
            : null;
          const voucherNumber = String(deliverySale?.voucherNumber || expense.deliveryVoucherNumber || "").trim();
          const summaryDetail = voucherNumber ? `#${voucherNumber.replace(/^#/, "")}` : description;
          const summary = summaryDetail && summaryDetail.toLowerCase() !== category.toLowerCase()
            ? `${category} · ${summaryDetail}`
            : category;
          const creator = showCreator
            ? `<small class="muted">ထည့်သူ ${escapeHtml(expense.createdBy || "မသိရှိပါ")}</small>`
            : "";
          return `
            <tr class="expense-record">
              <td><span class="expense-record-number">${index + 1}</span><span class="expense-record-summary">${escapeHtml(summary)}${creator ? `<br>${creator}` : ""}</span></td>
              <td><span class="stock-badge">${escapeHtml(category)}</span></td>
              <td>${escapeHtml(expense.description || "-")}${creator ? `<br>${creator}` : ""}${expense.deliverySaleId ? `<br>${voucherPopupButton(deliverySale, expense.deliveryVoucherNumber)}<br><small>Customer Deli ခ ${money(expense.deliveryCharge)} · ကွာဟချက် ${money(expense.amount - expense.deliveryCharge)}${expense.deliveryReason ? ` · ${escapeHtml(expense.deliveryReason)}` : ""}<br>${escapeHtml(showCreator ? "" : expense.createdBy || "")}${showCreator ? "" : " · "}${escapeHtml(expense.createdAt || "")}</small>` : ""}</td>
              <td>${escapeHtml(expensePaidBy(expense))}</td>
              <td class="expense-record-amount">
                <strong>${money(expense.amount)}</strong>
                <button type="button" class="icon-button expense-record-toggle" data-expense-details="${escapeHtml(expense.id)}" aria-expanded="${expandedExpenses.has(String(expense.id))}" aria-label="Expense အသေးစိတ်" title="Expense အသေးစိတ်">${lucideMarkup("chevron-down")}</button>
              </td>
              <td>
                <div class="row-actions">
                  ${expense.deliverySaleId ? "" : `<button class="icon-button" type="button" data-edit-expense="${escapeHtml(expense.id)}" title="Edit expense">E</button>`}
                  ${!expense.deliverySaleId || currentStaff()?.role === "admin" ? `<button class="icon-button danger" type="button" data-delete-expense="${escapeHtml(expense.id)}" title="Delete expense">${lucideMarkup("trash-2")}</button>` : ""}
                </div>
              </td>
            </tr>
          `;
        })
        .join("")
    : `<tr><td colspan="6"><div class="empty">${escapeHtml(selectedDate)}${selectedCategory ? ` • ${escapeHtml(selectedCategory)}` : ""} အတွက် Expense မရှိသေးပါ</div></td></tr>`;
  const grouped = Object.entries(expenseTotalsByPayment(rows)).sort((a, b) => Number(b[1]) - Number(a[1]));
  els.expensePaymentSummary.innerHTML = grouped
    .map(([type, amount]) => `<li><span>${escapeHtml(type)}</span><strong>${money(amount)}</strong></li>`)
    .join("");
}

function purchaseReference(purchase) {
  return purchase.invoice || `P-${purchase.id.slice(-8).toUpperCase()}`;
}

function purchasePaid(purchase) {
  return purchase.payments.reduce((sum, payment) => sum + payment.amount, 0);
}

function addPurchaseItem(focus = false) {
  const items = document.querySelector("#purchaseItems");
  if (items.rows.length >= 100) return;
  const row = items.insertRow();
  row.innerHTML = `
    <td class="purchase-line-number">${items.rows.length}</td>
    <td><select name="kind" aria-label="ပစ္စည်းအမျိုးအစား"><option value="material">ကုန်ကြမ်း</option><option value="sku">SKU</option></select></td>
    <td><input name="name" aria-label="ပစ္စည်းအမည်" maxlength="160" required /></td>
    <td class="purchase-code-cell"><span aria-hidden="true">–</span><input name="productCode" aria-label="Product Code" list="purchaseSkuOptions" maxlength="80" disabled /></td>
    <td><input name="quantity" aria-label="အရေအတွက်" type="number" min="0.001" step="0.001" value="1" required /></td>
    <td><input name="unit" aria-label="ယူနစ်" placeholder="စည်း၊ ထုပ်၊ ခု" maxlength="40" required /></td>
    <td><input name="unitPrice" aria-label="ဝယ်ဈေး" type="number" min="0" step="1" required /></td>
    <td><output data-purchase-line-total>0 MMK</output></td>
    <td><button class="icon-button" type="button" data-remove-purchase-item aria-label="ပစ္စည်း ဖယ်ရန်">×</button></td>`;
  if (focus) row.querySelector('[name="name"]').focus();
}

function purchaseItemValues(row) {
  const get = (name) => row.querySelector(`[name="${name}"]`).value.trim();
  return {
    kind: get("kind"), name: get("name"), productCode: get("productCode"),
    unit: get("unit"), quantity: Number(get("quantity")), unitPrice: Number(get("unitPrice")),
  };
}

function purchaseCreateFields(form) {
  const supplier = form.supplierChoice.value === "new" ? form.supplier.value.trim().replace(/\s+/g, " ")
    : form.supplierChoice.selectedOptions[0]?.textContent.trim() || "";
  const paid = Number(form.paidAmount.value || 0);
  return {
    action: "create", date: form.date.value, supplier,
    items: Array.from(document.querySelector("#purchaseItems").rows, purchaseItemValues),
    payment: paid ? { amount: paid, channel: form.channel.value } : null,
  };
}

function finishPurchaseCreate(form, purchase, clearForm) {
  if (clearForm) {
    form.reset();
    document.querySelector("#purchaseItems").replaceChildren();
  }
  document.querySelector("#purchaseHistoryMonth").value = purchase.date.slice(0, 7);
  renderPurchase(clearForm ? purchase.supplier : "");
  renderPurchaseDraftTotal();
}

function renderPurchaseDraftTotal() {
  const form = document.querySelector("#purchaseForm");
  let total = 0;
  const rows = document.querySelector("#purchaseItems").rows;
  for (const [index, row] of Array.from(rows).entries()) {
    const { quantity, unitPrice } = purchaseItemValues(row);
    const amount = Math.round(quantity * unitPrice);
    row.cells[0].textContent = index + 1;
    row.querySelector("[data-purchase-line-total]").textContent = money(amount);
    total += amount;
  }
  const paid = Number(form.paidAmount.value || 0);
  form.channel.disabled = paid <= 0;
  form.channel.required = paid > 0;
  form.paidAmount.max = total;
  document.querySelector("#purchaseDraftTotal").textContent = money(total);
  document.querySelector("#purchaseDraftPaid").textContent = money(paid);
  document.querySelector("#purchaseDraftBalance").textContent = money(Math.max(0, total - paid));
  return { total, paid };
}

function populatePurchaseCashAccounts(select) {
  if (select.options.length) return;
  select.innerHTML = '<option value="">Account ရွေးပါ</option>' + BUSINESS_CASH_CHANNELS.map(({ id, label }) =>
    `<option value="${id}">${escapeHtml(label)}</option>`).join("");
}

function purchaseSupplierKey(name) {
  return name.trim().replace(/\s+/g, " ").normalize("NFC").toLowerCase();
}

function syncPurchaseSupplierInput(form) {
  const addingSupplier = form.supplierChoice.value === "new";
  document.querySelector("#purchaseNewSupplier").hidden = !addingSupplier;
  form.supplier.disabled = !addingSupplier;
  form.supplier.required = addingSupplier;
}

function renderPurchase(preferredSupplier = "") {
  if (!hasPermission("purchase")) return;
  const form = document.querySelector("#purchaseForm");
  const month = document.querySelector("#purchaseHistoryMonth");
  if (!form.date.value) form.date.value = yangonCalendarDate();
  if (!month.value) month.value = yangonCalendarDate().slice(0, 7);
  if (!document.querySelector("#purchaseItems").rows.length) addPurchaseItem();
  populatePurchaseCashAccounts(form.channel);
  showPendingPurchaseRetry(form);
  const suppliers = new Map();
  for (const { supplier } of state.purchases) {
    const key = purchaseSupplierKey(supplier);
    if (!suppliers.has(key)) suppliers.set(key, supplier.trim());
  }
  const currentSupplier = preferredSupplier ? `saved:${purchaseSupplierKey(preferredSupplier)}` : form.supplierChoice.value;
  form.supplierChoice.innerHTML = '<option value="">Supplier ရွေးပါ</option>' +
    [...suppliers.entries()].sort(([, a], [, b]) => a.localeCompare(b))
      .map(([key, name]) => `<option value="saved:${escapeHtml(key)}">${escapeHtml(name)}</option>`).join("") +
    '<option value="new">+ Supplier အသစ်</option>';
  form.supplierChoice.value = suppliers.size ? currentSupplier : "new";
  if (form.supplierChoice.selectedIndex < 0) form.supplierChoice.value = "";
  syncPurchaseSupplierInput(form);
  if (purchaseSkuSource !== state.stock) {
    purchaseSkuSource = state.stock;
    const skus = new Map(state.stock.filter((item) => isQuantityTrackedSku(item) && item.trackQuantity !== false && item.productCode)
      .map((item) => [item.productCode, item.description || ""]));
    document.querySelector("#purchaseSkuOptions").innerHTML = [...skus]
      .map(([code, label]) => `<option value="${escapeHtml(code)}">${escapeHtml(label)}</option>`).join("");
  }
  const rows = state.purchases.filter((purchase) => purchase.date.slice(0, 7) === month.value)
    .sort((a, b) => byDateDesc(a, b, "date") || byDateDesc(a, b, "createdAt"));
  const history = document.querySelector("#purchaseHistory");
  const previousGroups = new Map(Array.from(history.querySelectorAll("[data-purchase-supplier]"),
    (group) => [group.dataset.purchaseSupplier, group.open]));
  const groups = new Map();
  for (const purchase of rows) {
    const key = purchaseSupplierKey(purchase.supplier);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(purchase);
  }
  history.innerHTML = [...groups.entries()].map(([key, purchases]) => {
    const label = suppliers.get(key);
    const open = (preferredSupplier && key === purchaseSupplierKey(preferredSupplier)) || (previousGroups.get(key) ?? groups.size === 1);
    let total = 0;
    let totalPaid = 0;
    const entries = purchases.map((purchase) => {
      const paid = purchasePaid(purchase);
      total += purchase.total;
      totalPaid += paid;
      const paymentStatus = paid === 0 ? "မပေးရသေး" : paid < purchase.total ? "တစ်စိတ်တစ်ပိုင်းပေးပြီး" : "အပြည့်ပေးပြီး";
      return `<tr>
        <td>${escapeHtml(purchase.date)}</td><td>${money(purchase.total)}</td>
        <td>${money(paid)}<small class="purchase-payment-state">${paymentStatus}</small></td><td><strong>${money(purchase.total - paid)}</strong></td>
        <td><button class="button secondary" type="button" data-open-purchase="${escapeHtml(purchase.id)}">ကြည့်မယ်</button></td>
      </tr>`;
    }).join("");
    return `<details class="purchase-supplier-group" data-purchase-supplier="${escapeHtml(key)}"${open ? " open" : ""}>
      <summary>
        <span class="purchase-supplier-summary">
          <span class="purchase-supplier-name"><strong>${escapeHtml(label)}</strong><small>${purchases.length} စာရင်း</small></span>
          <span class="purchase-supplier-totals">
            <span><small>စုစုပေါင်းဝယ်ငွေ</small> <strong>${money(total)}</strong></span>
            <span><small>ပေးပြီးငွေ</small> <strong>${money(totalPaid)}</strong></span>
            <span><small>ကျန်ငွေ</small> <strong>${money(total - totalPaid)}</strong></span>
          </span>
        </span>
      </summary>
      <div class="table-wrap">
        <table class="compact-record-table" aria-label="${escapeHtml(label)} အဝယ်မှတ်တမ်း">
          <thead><tr><th>ရက်စွဲ</th><th>ဝယ်ငွေ</th><th>ပေးပြီး</th><th>ကျန်ငွေ</th><th aria-label="အသေးစိတ်"></th></tr></thead>
          <tbody>${entries}</tbody>
        </table>
      </div>
    </details>`;
  }).join("") || "<p>ဒီလအတွက် အဝယ်စာရင်း မရှိသေးပါ။</p>";
  if (document.querySelector("#purchaseDetails").open) renderPurchaseDetails();
}

function renderPurchaseDetails() {
  const purchase = state.purchases.find((item) => item.id === selectedPurchaseId);
  const details = document.querySelector("#purchaseDetails");
  if (!purchase) {
    if (details.open) details.close();
    return;
  }
  const paid = purchasePaid(purchase);
  const balance = purchase.total - paid;
  document.querySelector("#purchaseDetailsTitle").textContent = purchase.supplier;
  document.querySelector("#purchaseDetailsDate").textContent = purchase.date;
  document.querySelector("#purchaseSavedTotal").textContent = money(purchase.total);
  document.querySelector("#purchaseSavedPaid").textContent = money(paid);
  document.querySelector("#purchaseSavedBalance").textContent = money(balance);
  document.querySelector("#purchaseSavedItems").innerHTML = purchase.items.map((item) => `<li>
    <div><strong>${escapeHtml(item.name)}</strong>
      <small>${item.quantity} ${escapeHtml(item.unit)} × ${money(item.unitPrice)}${item.productCode ? ` · ${escapeHtml(item.productCode)}` : ""}${item.stockId ? " · Inventory တိုးပြီး" : ""}</small>
    </div>
    <strong>${money(item.total)}</strong>
  </li>`).join("");
  document.querySelector("#purchasePaymentHistory").innerHTML = purchase.payments.map((payment) => `<li>
    <div><strong>${escapeHtml(businessCashChannelLabel(payment.channel))}</strong>
      <small>${escapeHtml(payment.date)}${payment.createdBy ? ` · ${escapeHtml(payment.createdBy)}` : ""}</small>
    </div>
    <strong>${money(payment.amount)}</strong>
  </li>`).join("") || "<li>မပေးရသေးပါ။</li>";
  const form = document.querySelector("#purchasePaymentForm");
  populatePurchaseCashAccounts(form.channel);
  form.date.min = purchase.date > ADMIN_CASH_START_DATE ? purchase.date : ADMIN_CASH_START_DATE;
  if (!form.date.value || form.date.value < form.date.min) {
    const paymentDate = yangonCalendarDate();
    form.date.value = paymentDate < form.date.min ? form.date.min : paymentDate;
  }
  form.amount.max = balance;
  const balancePayment = document.querySelector("#purchaseBalancePayment");
  balancePayment.hidden = balance <= 0;
  if (balancePayment.hidden) balancePayment.open = false;
  showPendingPurchaseRetry(form);
}

function openPurchase(id) {
  const purchase = state.purchases.find((item) => item.id === id);
  if (!purchase) return;
  selectedPurchaseId = id;
  const month = document.querySelector("#purchaseHistoryMonth");
  const purchaseMonth = purchase.date.slice(0, 7);
  const monthChanged = month.value !== purchaseMonth;
  month.value = purchaseMonth;
  document.querySelector("#purchasePaymentForm").reset();
  document.querySelector("#purchaseBalancePayment").open = false;
  document.querySelector("#purchasePaymentStatus").hidden = true;
  if (requestedView() !== "purchase") goToView("purchase");
  else if (monthChanged) renderPurchase();
  renderPurchaseDetails();
  const dialog = document.querySelector("#purchaseDetails");
  if (!dialog.open) dialog.showModal();
}

function pendingPurchaseKey(form) {
  const purchaseId = form.id === "purchasePaymentForm" ? selectedPurchaseId : "";
  return `b3-pending-${form.id}:${currentStaff()?.id}:${purchaseId}`;
}

function pendingPurchase(key) {
  if (purchaseRequests.has(key)) return purchaseRequests.get(key);
  try { return JSON.parse(sessionStorage.getItem(key)); } catch { return null; }
}

function writePendingPurchase(key, value) {
  if (value) purchaseRequests.set(key, value);
  else purchaseRequests.delete(key);
  try {
    if (value) sessionStorage.setItem(key, JSON.stringify(value));
    else sessionStorage.removeItem(key);
  } catch {}
}

function showPendingPurchaseRetry(form) {
  const isPayment = form.id === "purchasePaymentForm";
  const retry = document.querySelector(isPayment ? "#purchasePaymentRetry" : "#purchaseRetry");
  const status = document.querySelector(isPayment ? "#purchasePaymentStatus" : "#purchaseStatus");
  const pending = pendingPurchase(pendingPurchaseKey(form));
  const busy = form.querySelector('[type="submit"]').disabled;
  retry.hidden = !pending || busy;
  if (pending && !busy && status.hidden) {
    status.hidden = false;
    status.textContent = "အရင်သိမ်းထားတာကို Cloud က အတည်မပြုရသေးပါ။ ပြန်သိမ်းမယ်ကို နှိပ်ပါ။";
  }
}

async function sendPurchaseRequest(payload, status) {
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) {
      status.textContent = "Cloud ချိတ်ဆက်မှု ပြန်စမ်းနေသည်…";
      await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
    }
    try {
      const response = await fetch("/api/purchases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        signal: AbortSignal.timeout(9000),
      });
      if (response.status >= 500 || [408, 429].includes(response.status)) continue;
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.purchase) return { response, result };
    } catch {
      // The server may have committed before the connection was interrupted.
      // Every retry sends the exact same request and idempotency key.
    }
  }
  return null;
}

async function submitPurchaseRequest(form, status, fields) {
  if (!hasPermission("purchase")) return null;
  const button = form.querySelector('[type="submit"]');
  if (button.disabled) return null;
  status.hidden = false;
  if (!staffSessionEnabled) {
    status.textContent = "Purchase သိမ်းရန် Staging Cloud မှာ Admin နဲ့ ဝင်ပါ။";
    return null;
  }
  const key = pendingPurchaseKey(form);
  const signature = JSON.stringify(fields);
  const pending = pendingPurchase(key);
  if (pending && JSON.stringify(pending.fields) !== signature) {
    status.textContent = "အရင် request ကို အတည်မပြုရသေးပါ။ အရင်စာရင်းကို ပြန်သိမ်းပြီးမှ ပြောင်းထားတဲ့စာရင်းကို သိမ်းပါ။";
    showPendingPurchaseRetry(form);
    return null;
  }
  const id = pending?.id || uid(fields.action === "create" ? "purchase" : "purchase-payment");
  writePendingPurchase(key, { fields, id });
  const payload = JSON.stringify(fields.action === "create" ? { ...fields, id } : { ...fields, paymentId: id });
  button.disabled = true;
  showPendingPurchaseRetry(form);
  status.textContent = "Cloud သို့ သိမ်းနေသည်…";
  try {
    const saved = await sendPurchaseRequest(payload, status);
    if (!saved) {
      status.textContent = "Cloud က သိမ်းပြီးကြောင်း အတည်မပြုနိုင်သေးပါ။ ပြန်သိမ်းမယ်ကို နှိပ်ပြီး စမ်းပါ။";
      return null;
    }
    const { response, result } = saved;
    if (result?.purchase) {
      state.purchases = [...state.purchases.filter((item) => item.id !== result.purchase.id), result.purchase];
      void pullSharedState();
    }
    if (!response.ok) {
      if (response.status === 401) status.textContent = "Admin နဲ့ ပြန်ဝင်ပြီး အရင်စာရင်းကို ပြန်သိမ်းပါ။";
      else {
        if ([400, 404, 409].includes(response.status)) writePendingPurchase(key, null);
        status.textContent = result?.error || "Purchase မသိမ်းနိုင်သေးပါ။";
      }
      if (result?.purchase) renderPurchase();
      return null;
    }
    writePendingPurchase(key, null);
    status.textContent = fields.action === "create" && result.purchase.items.some((item) => item.stockId)
      ? "အဝယ် သိမ်းပြီး SKU လက်ကျန် ပေါင်းပြီးပါပြီ။"
      : "Cloud မှာ သိမ်းပြီးပါပြီ။";
    renderPurchase();
    return result.purchase;
  } finally {
    button.disabled = false;
    showPendingPurchaseRetry(form);
  }
}

function addCashFloatAllocation(form) {
  if (currentStaff()?.role !== "admin") return;
  const amount = Number(form.amount.value || 0);
  const allocationDate = normalizeDateValue(form.allocationDate.value);
  const source = form.source?.value === "personal" ? "personal" : "business";
  if (allocationDate < CASH_FLOAT_START_DATE) {
    if (els.cashFloatStatus) els.cashFloatStatus.textContent = `Cash Float ကို ${CASH_FLOAT_START_DATE} မှ စတင်သွင်းပါ`;
    return;
  }
  if (amount <= 0) {
    if (els.cashFloatStatus) els.cashFloatStatus.textContent = "ငွေပမာဏကိုစစ်ပါ";
    return;
  }
  state.cashFloatAllocations.unshift({
    id: uid("cash-float"),
    allocationDate,
    source,
    amount,
    note: form.note.value.trim(),
    createdBy: currentStaff()?.name || "Admin",
    createdAt: new Date().toISOString(),
  });
  saveState();
  form.reset();
  form.allocationDate.value = defaultCashFloatDate;
  renderAll();
  els.cashFloatStatus.textContent = `Production Cash Float ${money(amount)} ထည့်ပြီး`;
  if (els.adminCashStatus) {
    els.adminCashStatus.textContent = `${source === "personal" ? "Personal Cash" : "Business Cash"} မှ Production Float ${money(amount)} ထည့်ပြီး`;
  }
}

function normalizeBusinessCashChannel(value) {
  const normalized = String(value || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  const aliases = {
    cash: "cash",
    kpay: "kpay",
    kbzpay: "kpay",
    kbz_pay: "kpay",
    aya: "aya_pay",
    aya_pay: "aya_pay",
    ayapay: "aya_pay",
    aya_banking: "aya_banking",
    ayabanking: "aya_banking",
    wave: "wave",
    wavepay: "wave",
    wave_pay: "wave",
    banking: "banking",
    bank: "banking",
    bank_transfer: "banking",
  };
  return aliases[normalized] || "cash";
}

function businessCashChannelLabel(channel) {
  const normalized = normalizeBusinessCashChannel(channel);
  return BUSINESS_CASH_CHANNELS.find((item) => item.id === normalized)?.label || "Cash";
}

function normalizeBusinessCashBalances(rawBalances, legacyCash = 0) {
  const balances = Object.fromEntries(BUSINESS_CASH_CHANNELS.map((item) => [item.id, 0]));
  const hasChannelBalances = rawBalances && typeof rawBalances === "object" && !Array.isArray(rawBalances);
  if (hasChannelBalances) {
    Object.entries(rawBalances).forEach(([channel, amount]) => {
      balances[normalizeBusinessCashChannel(channel)] += Number(amount || 0);
    });
  } else {
    balances.cash = Number(legacyCash || 0);
  }
  return balances;
}

function businessCashBalancesTotal(balances) {
  return BUSINESS_CASH_CHANNELS.reduce((sum, item) => sum + Number(balances?.[item.id] || 0), 0);
}

function cashMonthStart(monthValue) {
  const month = /^\d{4}-\d{2}$/.test(String(monthValue || "")) ? String(monthValue) : currentMonth;
  return `${month}-01`;
}

function adminCashPeriodStart(monthValue) {
  const calendarStart = cashMonthStart(monthValue);
  return calendarStart < CASH_FLOAT_START_DATE ? CASH_FLOAT_START_DATE : calendarStart;
}

function cashMonthEnd(monthValue) {
  const start = new Date(`${cashMonthStart(monthValue)}T00:00:00Z`);
  start.setUTCMonth(start.getUTCMonth() + 1);
  return new Date(start.getTime() - 86400000).toISOString().slice(0, 10);
}

function previousCashMonth(monthValue) {
  const date = new Date(`${cashMonthStart(monthValue)}T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() - 1);
  return date.toISOString().slice(0, 7);
}

function dateInCashMonth(dateValue, monthValue) {
  return normalizeDateValue(dateValue).slice(0, 7) === String(monthValue || "");
}

function normalizeAdminCashPeriod(period, fallbackMonth = currentMonth) {
  const month = /^\d{4}-\d{2}$/.test(String(period?.month || ""))
    ? String(period.month)
    : normalizeDateValue(period?.effectiveDate || `${fallbackMonth}-01`).slice(0, 7);
  const businessOpeningByChannel = normalizeBusinessCashBalances(period?.businessOpeningByChannel, period?.businessOpening);
  return {
    id: period?.id || `cash-period-${month}`,
    month,
    effectiveDate: adminCashPeriodStart(month),
    businessOpening: businessCashBalancesTotal(businessOpeningByChannel),
    businessOpeningByChannel,
    personalOpening: Number(period?.personalOpening || 0),
    productionOpening: Number(period?.productionOpening || 0),
    note: period?.note || "",
    updatedAt: period?.updatedAt || "",
    updatedBy: period?.updatedBy || "",
  };
}

function normalizeAdminCashPeriods(periods, legacyAccounts) {
  const normalized = Array.isArray(periods)
    ? periods.map((period) => normalizeAdminCashPeriod(period))
    : [];
  if (legacyAccounts && (legacyAccounts.updatedAt || legacyAccounts.businessOpening || legacyAccounts.personalOpening || legacyAccounts.productionOpening)) {
    const legacyMonth = normalizeDateValue(legacyAccounts.effectiveDate || ADMIN_CASH_START_DATE).slice(0, 7);
    if (!normalized.some((period) => period.month === legacyMonth)) {
      normalized.push(normalizeAdminCashPeriod(legacyAccounts, legacyMonth));
    }
  }
  if (!normalized.some((period) => period.month === ADMIN_CASH_FIRST_MONTH)) {
    const hasSeptemberProductionOpening = legacyAccounts?.productionEffectiveDate === CASH_FLOAT_START_DATE || legacyAccounts?.effectiveDate === CASH_FLOAT_START_DATE;
    normalized.push(normalizeAdminCashPeriod({
      id: `cash-period-${ADMIN_CASH_FIRST_MONTH}`,
      month: ADMIN_CASH_FIRST_MONTH,
      effectiveDate: CASH_FLOAT_START_DATE,
      productionOpening: hasSeptemberProductionOpening ? Number(legacyAccounts?.productionOpening || 0) : 0,
      note: "2026-09-16 မှ စတင်သော မူလ Production Cash စာရင်း",
      updatedAt: hasSeptemberProductionOpening ? legacyAccounts?.productionUpdatedAt || legacyAccounts?.updatedAt || "" : "",
      updatedBy: hasSeptemberProductionOpening ? legacyAccounts?.productionUpdatedBy || legacyAccounts?.updatedBy || "" : "",
    }, ADMIN_CASH_FIRST_MONTH));
  }
  const unique = new Map(normalized.map((period) => [period.month, period]));
  return [...unique.values()].sort((a, b) => b.month.localeCompare(a.month));
}

function selectedAdminCashMonth() {
  return els.adminCashMonth?.value || (currentMonth < ADMIN_CASH_FIRST_MONTH ? ADMIN_CASH_FIRST_MONTH : currentMonth);
}

function adminCashPeriod(monthValue = selectedAdminCashMonth()) {
  const month = String(monthValue || currentMonth);
  return (state.adminCashPeriods || []).find((period) => period.month === month) || normalizeAdminCashPeriod({ month }, month);
}

function businessCashAccountLabel(channel) {
  return `Business Cash (${businessCashChannelLabel(channel)})`;
}

function cashAccountMovementLabel(account, businessChannel = "cash") {
  return account === "business" ? businessCashAccountLabel(businessChannel) : cashAccountLabel(account);
}

function cashTransferNeedsBusinessNotes(toAccount) {
  return toAccount === "production" || toAccount === "new_notes";
}

function adminCashTotals(monthValue = "") {
  const month = String(monthValue || (typeof selectedAdminCashMonth === "function" ? selectedAdminCashMonth() : ADMIN_CASH_START_DATE.slice(0, 7)));
  const isInMonth = (dateValue) => normalizeDateValue(dateValue).slice(0, 7) === month;
  const allocations = (state.cashFloatAllocations || []).filter(
    (item) => isInMonth(item.allocationDate)
  );
  const businessAllocated = allocations
    .filter((item) => item.source !== "personal")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const personalAllocated = allocations
    .filter((item) => item.source === "personal")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const accounts = (Array.isArray(state.adminCashPeriods) ? adminCashPeriod(month) : state.adminCashAccounts) || {};
  const firstMonth = typeof ADMIN_CASH_FIRST_MONTH === "string" ? ADMIN_CASH_FIRST_MONTH : ADMIN_CASH_START_DATE.slice(0, 7);
  const previousMonth = previousCashMonth(month);
  const resetMonth = typeof ADMIN_CASH_RESET_MONTH === "string" ? ADMIN_CASH_RESET_MONTH : "";
  const resetOpening = month === resetMonth;
  const previousTotals = Array.isArray(state.adminCashPeriods) && month > firstMonth && !resetOpening
    ? adminCashTotals(previousMonth)
    : null;
  // Business/Personal tracking starts in October; September is Production-only.
  const carryBusiness = previousTotals && month > ADMIN_CASH_START_DATE.slice(0, 7);
  const businessOpeningByChannel = carryBusiness
    ? { ...previousTotals.businessByChannel }
    : normalizeBusinessCashBalances(accounts.businessOpeningByChannel, accounts.businessOpening);
  const personalOpening = carryBusiness ? previousTotals.personalAvailable : Number(accounts.personalOpening || 0);
  const cashClosings = (state.adminDailyCashSales || [])
    .filter((item) => isInMonth(item.saleDate));
  const dailySales = cashClosings.reduce((sum, item) => (
    sum + (item.settlementType === "expense_shortfall" ? -1 : 1) * Number(item.amount || 0)
  ), 0);
  const expenseShortfall = cashClosings
    .filter((item) => item.settlementType === "expense_shortfall")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const businessByChannel = { ...businessOpeningByChannel };
  cashClosings.forEach((item) => {
    const channel = normalizeBusinessCashChannel(item.businessChannel);
    businessByChannel[channel] += (item.settlementType === "expense_shortfall" ? -1 : 1) * Number(item.amount || 0);
  });
  for (const purchase of state.purchases || []) {
    for (const payment of purchase.payments) {
      if (isInMonth(payment.date)) businessByChannel[payment.channel] -= payment.amount;
    }
  }
  businessByChannel.cash -= businessAllocated;
  let personalAvailable = personalOpening - personalAllocated;
  let productionNetTransfers = 0;
  let newNotesAvailable = previousTotals?.newNotesAvailable || 0;
  for (const transfer of state.adminCashTransfers || []) {
    if (!isInMonth(transfer.transferDate)) continue;
    const { fromAccount, toAccount } = transfer;
    const amount = Number(transfer.amount || 0);
    if (fromAccount === "business") businessByChannel[normalizeBusinessCashChannel(transfer.businessChannel)] -= amount;
    if (toAccount === "business") businessByChannel[normalizeBusinessCashChannel(transfer.toBusinessChannel || transfer.businessChannel)] += amount;
    if (fromAccount === "personal") personalAvailable -= amount;
    if (toAccount === "personal") personalAvailable += amount;
    if (fromAccount === "production") productionNetTransfers -= amount;
    if (toAccount === "production") productionNetTransfers += amount;
    if (fromAccount === "new_notes") newNotesAvailable -= amount;
    if (toAccount === "new_notes") newNotesAvailable += amount;
  }
  const businessAvailable = businessCashBalancesTotal(businessByChannel);
  const productionUsed = Array.isArray(state.adminCashPeriods)
    ? productionCashUsageRows(month).reduce((sum, row) => sum + Number(row.amount || 0), 0)
    : 0;
  const productionOpening = previousTotals
    ? previousTotals.productionAvailable
    : Number(accounts.productionOpening || 0);
  const productionAvailable = Array.isArray(state.adminCashPeriods)
    ? productionOpening + businessAllocated + personalAllocated + productionNetTransfers - productionUsed
    : cashFloatTotals().available;
  return {
    businessOpening: businessCashBalancesTotal(businessOpeningByChannel),
    businessOpeningByChannel,
    businessByChannel,
    personalOpening,
    productionOpening,
    businessAllocated,
    personalAllocated,
    dailySales,
    expenseShortfall,
    businessAvailable,
    personalAvailable,
    productionUsed,
    productionAvailable,
    newNotesAvailable,
  };
}

function cashAccountLabel(account) {
  return {
    business: "Business Cash",
    personal: "Personal Cash",
    production: "Production Cash",
    new_notes: "New Cash",
    outside: "Cash Use / အပြင်ထုတ်",
  }[account] || account;
}

function saveAdminCashAccounts(form) {
  if (currentStaff()?.role !== "admin") return;
  const month = selectedAdminCashMonth();
  const effectiveDate = adminCashPeriodStart(month);
  const businessOpeningByChannel = Object.fromEntries(BUSINESS_CASH_CHANNELS.map((item) => [
    item.id,
    Number(form.elements[item.openingInput]?.value || 0),
  ]));
  const businessOpening = businessCashBalancesTotal(businessOpeningByChannel);
  const personalOpening = Number(form.personalOpening.value || 0);
  const resetMonth = typeof ADMIN_CASH_RESET_MONTH === "string" ? ADMIN_CASH_RESET_MONTH : "";
  const manualResetOpening = month === resetMonth;
  const productionOpening = month > ADMIN_CASH_FIRST_MONTH && !manualResetOpening
    ? adminCashTotals(previousCashMonth(month)).productionAvailable
    : Number(form.productionOpening.value || 0);
  const validatesBusinessOpening = month <= ADMIN_CASH_START_DATE.slice(0, 7) || manualResetOpening;
  const validatesProductionOpening = month === ADMIN_CASH_FIRST_MONTH || manualResetOpening;
  if ((validatesBusinessOpening && (Object.values(businessOpeningByChannel).some((amount) => amount < 0) || personalOpening < 0)) || (validatesProductionOpening && productionOpening < 0)) {
    els.adminCashStatus.textContent = "Cash စတင်ပမာဏကိုစစ်ပါ";
    return;
  }
  const period = {
    id: `cash-period-${month}`,
    month,
    effectiveDate,
    businessOpening,
    businessOpeningByChannel,
    personalOpening,
    productionOpening,
    note: form.note.value.trim(),
    updatedAt: new Date().toISOString(),
    updatedBy: currentStaff()?.name || "Admin",
  };
  state.adminCashPeriods = (state.adminCashPeriods || []).filter((item) => item.month !== month);
  state.adminCashPeriods.unshift(period);
  // Keep the legacy object populated for older synced clients while monthly periods are rolled out.
  if (month <= currentMonth) {
    state.adminCashAccounts = {
      ...state.adminCashAccounts,
      ...period,
      productionEffectiveDate: effectiveDate,
      productionNote: period.note,
      productionUpdatedAt: period.updatedAt,
      productionUpdatedBy: period.updatedBy,
    };
  }
  saveState();
  renderAll();
  els.adminCashStatus.textContent = `${effectiveDate} လစဉ် Opening Balance သတ်မှတ်ပြီး`;
  if (els.adminCashAccountsSection) els.adminCashAccountsSection.open = false;
}

function addAdminCashTransfer(form, { newNotesDeposit = false } = {}) {
  if (currentStaff()?.role !== "admin") return;
  const month = typeof selectedAdminCashMonth === "function" ? selectedAdminCashMonth() : ADMIN_CASH_START_DATE.slice(0, 7);
  const transferDate = normalizeDateValue(form.transferDate.value);
  const fromAccount = newNotesDeposit ? "new_notes_deposit" : form.fromAccount.value;
  const toAccount = newNotesDeposit ? "new_notes" : form.toAccount.value;
  const businessChannel = fromAccount === "business" && cashTransferNeedsBusinessNotes(toAccount)
    ? "cash"
    : normalizeBusinessCashChannel(form.businessChannel.value);
  const toBusinessChannel = normalizeBusinessCashChannel(form.toBusinessChannel?.value || businessChannel);
  const amount = Number(form.amount.value || 0);
  const periodStart = typeof adminCashPeriodStart === "function" ? adminCashPeriodStart(month) : `${month}-01`;
  const isBusinessChannelTransfer = fromAccount === "business" && toAccount === "business";
  const invalidSameAccount = fromAccount === toAccount && !isBusinessChannelTransfer;
  const invalidSameBusinessChannel = isBusinessChannelTransfer && businessChannel === toBusinessChannel;
  if (normalizeDateValue(transferDate).slice(0, 7) !== month || transferDate < periodStart ||
      !Number.isSafeInteger(amount) || amount <= 0 || invalidSameAccount || invalidSameBusinessChannel) {
    els.adminCashStatus.textContent = invalidSameBusinessChannel
      ? "ပေးမည့် Business Cash Channel နှင့် လက်ခံမည့် Channel မတူရပါ"
      : invalidSameAccount
        ? "ပေးမည့် Account နှင့် လက်ခံမည့် Account မတူရပါ"
        : "ရွေးထားသောလအတွင်း Date နှင့် ငွေပမာဏကိုစစ်ပါ";
    return;
  }
  state.adminCashTransfers.unshift({
    id: uid("cash-transfer"),
    transferDate,
    fromAccount,
    toAccount,
    businessChannel,
    toBusinessChannel,
    amount,
    note: form.note.value.trim(),
    createdAt: new Date().toISOString(),
    createdBy: currentStaff()?.name || "Admin",
  });
  saveState();
  form.reset();
  form.transferDate.value = typeof currentMonth !== "undefined" && month === currentMonth ? today : `${month}-01`;
  form.fromAccount.value = "business";
  form.toAccount.value = "production";
  form.businessChannel.value = "cash";
  if (form.toBusinessChannel) form.toBusinessChannel.value = "aya_pay";
  renderAll();
  els.adminCashStatus.textContent = newNotesDeposit
    ? `New Cash အဝင် ${money(amount)} သိမ်းပြီးပါပြီ။`
    : `${cashAccountMovementLabel(fromAccount, businessChannel)} → ${cashAccountMovementLabel(toAccount, toBusinessChannel)} ${money(amount)} လွှဲပြီး`;
}

function syncAdminCashTransferChannel() {
  const form = els.adminCashTransferForm;
  if (!form) return;
  const newNotesDeposit = els.adminCashEntryType?.value === "new-notes-deposit";
  for (const field of [form.fromAccount, form.toAccount]) {
    field.disabled = newNotesDeposit;
    field.closest("label").hidden = newNotesDeposit;
  }
  if (els.adminCashTransferDateLabel) els.adminCashTransferDateLabel.textContent = newNotesDeposit ? "အဝင်ရက်" : "Transfer Date";
  form.querySelector('button[type="submit"]').textContent = newNotesDeposit ? "New Cash အဝင် သိမ်းမယ်" : "Transfer / Give သိမ်းမယ်";
  form.note.placeholder = newNotesDeposit ? "ဥပမာ - ငွေစက္ကူအသစ် လက်ခံရရှိ" : "ဥပမာ - Production အတွက်ထုတ်ပေး";
  const fromBusiness = !newNotesDeposit && form.fromAccount.value === "business";
  const toBusiness = !newNotesDeposit && form.toAccount.value === "business";
  const cashOnly = fromBusiness && cashTransferNeedsBusinessNotes(form.toAccount.value);
  if (els.adminCashNewNotesHint) {
    els.adminCashNewNotesHint.hidden = newNotesDeposit || (form.fromAccount.value !== "new_notes" && form.toAccount.value !== "new_notes");
  }
  if (cashOnly) form.businessChannel.value = "cash";
  form.businessChannel.disabled = !fromBusiness || cashOnly;
  const fromLabel = form.businessChannel.closest("label");
  if (fromLabel) {
    fromLabel.hidden = !fromBusiness;
    fromLabel.dataset.cashOnly = cashOnly ? "true" : "false";
  }
  if (form.toBusinessChannel) {
    form.toBusinessChannel.disabled = !toBusiness;
    const toLabel = form.toBusinessChannel.closest("label");
    if (toLabel) toLabel.hidden = !toBusiness;
    if (fromBusiness && toBusiness && form.businessChannel.value === form.toBusinessChannel.value) {
      form.toBusinessChannel.value = form.businessChannel.value === "aya_pay" ? "kpay" : "aya_pay";
    }
  }
}

function saveAdminDailyCashSale(form, isShortfall = false) {
  if (currentStaff()?.role !== "admin") return;
  const month = selectedAdminCashMonth();
  const saleDate = normalizeDateValue(form.saleDate.value);
  const settlementType = isShortfall ? "expense_shortfall" : "deposit";
  const businessChannel = normalizeBusinessCashChannel(form.businessChannel.value);
  const amount = Number(form.amount.value || 0);
  const periodStart = adminCashPeriodStart(month);
  if (!dateInCashMonth(saleDate, month) || saleDate < periodStart || !Number.isSafeInteger(amount) || amount < (isShortfall ? 1 : 0)) {
    els.adminCashStatus.textContent = "ရွေးထားသောလအတွင်း နေ့စွဲနဲ့ ငွေပမာဏကို စစ်ပါ။";
    return;
  }
  const createdAt = new Date().toISOString();
  const record = {
    id: uid("daily-cash-sale"),
    saleDate,
    settlementType,
    businessChannel,
    amount,
    note: form.note.value.trim(),
    createdAt,
    updatedAt: createdAt,
    createdBy: currentStaff()?.name || "Admin",
  };
  state.adminDailyCashSales.unshift(record);
  saveState();
  form.reset();
  form.saleDate.value = month === currentMonth ? today : `${month}-01`;
  form.businessChannel.value = "cash";
  renderAll();
  els.adminCashStatus.textContent = settlementType === "expense_shortfall"
    ? `${saleDate} Expense Shortfall ${money(amount)} ကို ${businessCashAccountLabel(businessChannel)} မှ လျှော့ပြီး`
    : `${saleDate} ${businessCashAccountLabel(businessChannel)} ထဲ ${money(amount)} ပေါင်းပြီး`;
}

function deleteAdminCashRecord(type, id) {
  if (currentStaff()?.role !== "admin") return;
  const isSale = type === "sale";
  const list = isSale ? state.adminDailyCashSales : state.adminCashTransfers;
  const record = list.find((item) => item.id === id);
  if (!record) return;
  const ok = confirm(`${isSale ? "နေ့စဉ်ရောင်းရငွေ" : "Cash transfer"} စာရင်းကိုဖျက်မည်။ သေချာပါသလား?`);
  if (!ok) return;
  if (isSale) state.adminDailyCashSales = list.filter((item) => item.id !== id);
  else state.adminCashTransfers = list.filter((item) => item.id !== id);
  saveState();
  renderAll();
}

function productionCashUsageRows(monthValue = "") {
  const matchesPeriod = (dateValue) => !monthValue || dateInCashMonth(dateValue, monthValue);
  const bouquetRows = (state.stock || [])
    .filter((item) => Number(item.cashValue || 0) > 0 && normalizeDateValue(item.productionDate) >= CASH_FLOAT_START_DATE && matchesPeriod(item.productionDate))
    .map((item) => ({
      date: item.productionDate,
      createdAt: item.createdAt || item.productionDate,
      source: "Cash Bouquet Stock",
      productCode: item.productCode || "Code မရှိ",
      voucherNumber: "-",
      description: item.description || "ငွေသားပန်းစည်း",
      amount: Number(item.cashValue || 0),
  }));
  const voucherRows = (state.sales || [])
    .filter((sale) => {
      const usageDate = cashFloatVoucherUsageDate(sale);
      return usageDate >= CASH_FLOAT_START_DATE && usageDate <= today && matchesPeriod(usageDate);
    })
    .flatMap((sale) => (sale.items || [])
      .filter((item) => isCashFloatVoucherItem(item))
      .map((item) => {
        const quantity = Math.max(1, Number(item.quantity || 1));
        const amount = cashFloatVoucherItemValue(item);
        const usageDate = cashFloatVoucherUsageDate(sale);
        return {
          date: usageDate,
          createdAt: sale.createdAt || sale.saleDate,
          source: "Voucher SKU MM",
          productCode: item.productCode || "MM Code မရှိ",
          voucherNumber: sale.voucherNumber || "-",
          description: `${item.description || "Cash SKU"} · Qty ${quantity} · ${money(amount / quantity)} × ${quantity}`,
          amount,
        };
      }));
  const wholesaleRows = (state.wholesaleCashPurchases || [])
    .filter((purchase) => purchase.date >= CASH_FLOAT_START_DATE && purchase.date <= today && matchesPeriod(purchase.date))
    .map((purchase) => ({
      ...purchase,
      source: "Wholesale SKU",
      voucherNumber: "-",
      description: `${purchase.description} · Qty ${purchase.quantity}`,
    }));
  return [...bouquetRows, ...voucherRows, ...wholesaleRows]
    .filter((row) => row.amount > 0)
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")) || String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
}

function productionCashUsageDailyTotals(rows = productionCashUsageRows()) {
  const totals = new Map();
  rows.forEach((row) => {
    const date = String(row.date || "-");
    if (!totals.has(date)) {
      totals.set(date, { date, amount: 0, itemCount: 0, bouquetAmount: 0, voucherAmount: 0 });
    }
    const total = totals.get(date);
    const amount = Number(row.amount || 0);
    total.amount += amount;
    total.itemCount += 1;
    if (row.source === "Voucher SKU MM") total.voucherAmount += amount;
    else if (row.source === "Wholesale SKU") total.wholesaleAmount = (total.wholesaleAmount || 0) + amount;
    else total.bouquetAmount += amount;
  });
  return [...totals.values()].sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

function productionCashDailyDetailHtml(date, rows = productionCashUsageRows()) {
  const matchingRows = rows.filter((row) => String(row.date || "") === String(date || ""));
  const total = productionCashUsageDailyTotals(matchingRows)[0] || {
    amount: 0,
    itemCount: 0,
    bouquetAmount: 0,
    voucherAmount: 0,
  };
  const detailRows = matchingRows.map((row) => `
    <tr>
      <td><strong>${escapeHtml(row.productCode)}</strong></td>
      <td>${escapeHtml(row.voucherNumber)}</td>
      <td>${escapeHtml(row.source)}</td>
      <td>${escapeHtml(row.description)}</td>
      <td class="cash-float-used"><strong>${money(row.amount)}</strong></td>
    </tr>
  `).join("");
  return `
    <div class="production-cash-daily-modal-summary">
      <article><span>စုစုပေါင်း</span><strong>${money(total.amount)}</strong><small>${total.itemCount} စာရင်း</small></article>
      <article><span>Cash Bouquet</span><strong>${money(total.bouquetAmount)}</strong></article>
      <article><span>Voucher SKU MM</span><strong>${money(total.voucherAmount)}</strong></article>
      <article><span>Wholesale SKU</span><strong>${money(total.wholesaleAmount || 0)}</strong></article>
    </div>
    <div class="table-wrap production-cash-daily-modal-table">
      <table class="compact-record-table">
        <thead><tr><th>Product Code</th><th>Voucher No.</th><th>အသုံးအမျိုးအစား</th><th>Item / Qty</th><th>သုံးငွေ</th></tr></thead>
        <tbody>${detailRows || `<tr><td colspan="5"><div class="empty">ဒီနေ့အတွက် Code စာရင်းမရှိပါ</div></td></tr>`}</tbody>
      </table>
    </div>
  `;
}

function openProductionCashDailyModal(date) {
  if (currentStaff()?.role !== "admin" || !date) return;
  els.productionCashDailyModalTitle.textContent = `${date} Production Cash အသုံးစာရင်း`;
  els.productionCashDailyModalBody.innerHTML = productionCashDailyDetailHtml(date);
  openModal(els.productionCashDailyModal);
}

function renderAdminCashManager() {
  if (!els.adminCashManager) return;
  const isAdmin = currentStaff()?.role === "admin";
  els.adminCashManager.hidden = !isAdmin;
  if (!isAdmin) return;

  const month = selectedAdminCashMonth();
  const monthStart = adminCashPeriodStart(month);
  const monthEnd = cashMonthEnd(month);
  const accounts = adminCashPeriod(month);
  const accountTotals = adminCashTotals(month);
  if (els.adminCashMonth) {
    els.adminCashMonth.min = ADMIN_CASH_FIRST_MONTH;
  }
  if (els.adminCashPreviousMonth) els.adminCashPreviousMonth.disabled = month <= ADMIN_CASH_FIRST_MONTH;
  els.adminBusinessCash.textContent = money(accountTotals.businessAvailable);
  const cashBalances = BUSINESS_CASH_CHANNELS.map(({ id, label }) => ({
    id, label, amount: accountTotals.businessByChannel[id],
  }));
  cashBalances.splice(1, 0, { id: "new_notes", label: cashAccountLabel("new_notes"), amount: accountTotals.newNotesAvailable });
  els.adminBusinessCashBreakdown.innerHTML = cashBalances.map(({ id, label, amount }) => `
    <article>
      <span>${escapeHtml(label)}</span>
      <strong${id === "new_notes" ? ` id="adminNewNotesCash"${amount < 0 ? ' class="is-negative"' : ""}` : ""}>${money(amount)}</strong>
    </article>
  `).join("");
  els.adminPersonalCash.textContent = money(accountTotals.personalAvailable);
  els.adminProductionCash.textContent = money(accountTotals.productionAvailable);
  els.adminCashUsed.textContent = money(accountTotals.productionUsed);
  els.adminExpenseShortfall.textContent = money(accountTotals.expenseShortfall);
  els.adminCashAccountsForm.effectiveDate.value = monthStart;
  const businessOpeningByChannel = accountTotals.businessOpeningByChannel;
  const resetMonth = typeof ADMIN_CASH_RESET_MONTH === "string" ? ADMIN_CASH_RESET_MONTH : "";
  const manualResetOpening = month === resetMonth;
  BUSINESS_CASH_CHANNELS.forEach((item) => {
    els.adminCashAccountsForm.elements[item.openingInput].value = Number(businessOpeningByChannel[item.id] || 0) || "";
    els.adminCashAccountsForm.elements[item.openingInput].readOnly = month > ADMIN_CASH_START_DATE.slice(0, 7) && !manualResetOpening;
  });
  els.adminCashAccountsForm.personalOpening.value = Number(accountTotals.personalOpening || 0) || "";
  els.adminCashAccountsForm.personalOpening.readOnly = month > ADMIN_CASH_START_DATE.slice(0, 7) && !manualResetOpening;
  els.adminCashAccountsForm.productionOpening.value = Number(accountTotals.productionOpening || 0) || "";
  els.adminCashAccountsForm.productionOpening.readOnly = month > ADMIN_CASH_FIRST_MONTH && !manualResetOpening;
  if (els.adminProductionOpeningLabel) {
    els.adminProductionOpeningLabel.textContent = month > ADMIN_CASH_FIRST_MONTH && !manualResetOpening ? "Production Cash — အရင်လမှ Carry" : "Production Cash — စတင်ငွေ";
  }
  if (els.adminProductionOpeningHint) {
    els.adminProductionOpeningHint.textContent = manualResetOpening
      ? `${resetMonth} မှစပြီး အရင်လ Balance ကို Carry မယူပါ — Cash အားလုံးကို အသစ်ထည့်ပါ`
      : month > ADMIN_CASH_FIRST_MONTH
      ? `${previousCashMonth(month)} Closing Balance ကို အလိုအလျောက်ယူထားသည်`
      : `${CASH_FLOAT_START_DATE} စတင်ငွေကို သတ်မှတ်ပါ`;
  }
  els.adminCashAccountsForm.note.value = accounts.note || "";
  if (els.adminCashAccountsSection && els.adminCashAccountsSection.dataset.month !== month) {
    els.adminCashAccountsSection.open = false;
    els.adminCashAccountsSection.dataset.month = month;
  }
  els.adminCashTransferForm.transferDate.min = monthStart;
  els.adminCashTransferForm.transferDate.max = monthEnd;
  if (!els.adminCashTransferForm.transferDate.value || !dateInCashMonth(els.adminCashTransferForm.transferDate.value, month)) {
    els.adminCashTransferForm.transferDate.value = month === currentMonth ? today : monthStart;
  }
  syncAdminCashTransferChannel();
  els.adminDailyCashSaleForm.saleDate.min = monthStart;
  els.adminDailyCashSaleForm.saleDate.max = monthEnd;
  if (!els.adminDailyCashSaleForm.saleDate.value || !dateInCashMonth(els.adminDailyCashSaleForm.saleDate.value, month)) {
    els.adminDailyCashSaleForm.saleDate.value = month === currentMonth ? today : monthStart;
  }
  const shortage = Object.values(accountTotals.businessByChannel).some((amount) => amount < 0)
    || accountTotals.personalAvailable < 0 || accountTotals.productionAvailable < 0 || accountTotals.newNotesAvailable < 0;
  els.adminCashStatus.textContent = shortage ? `${month} Cash account တစ်ခုတွင် လက်ကျန်မလုံလောက်ပါ` : `${monthStart} မှစတင်သော လစဉ်စာရင်း`;
  els.adminCashStatus.dataset.state = shortage ? "error" : "ok";
  renderAdminCashSection();
}

function renderAdminCashSection() {
  const month = selectedAdminCashMonth();
  const selected = els.adminCashSection.value;
  const bodies = {
    "production-transfer": els.adminBusinessTransferLedger,
    "summary-imports": els.adminCashSummaryImports,
    "business-added": els.adminCashBusinessAdded,
    shortfall: els.adminCashShortfall,
    ledger: els.adminCashLedger,
    "new-notes": els.adminNewNotesLedger,
    "purchase-payments": els.adminPurchasePaymentsLedger,
    usage: els.adminProductionCashUsage,
    daily: els.adminProductionDailyTotals,
  };
  Object.entries(bodies).forEach(([section, body]) => {
    if (section !== selected && body?.firstChild) body.replaceChildren();
  });
  if (selected === "accounts") return;
  if (selected === "usage" || selected === "daily") {
    renderAdminProductionCashDetails(selected, month);
    return;
  }
  const legacyRows = (state.cashFloatAllocations || [])
    .filter((item) => dateInCashMonth(item.allocationDate, month))
    .map((item) => ({
      id: item.id,
      type: "legacy",
      date: item.allocationDate,
      createdAt: item.createdAt,
      movement: `${item.source === "personal" ? cashAccountLabel("personal") : businessCashAccountLabel("cash")} → Production Cash`,
      amount: Number(item.amount || 0),
      note: item.note || "Production Cash Float",
    }));
  const transferRows = (state.adminCashTransfers || []).filter((item) => dateInCashMonth(item.transferDate, month)).map((item) => ({
    id: item.id,
    type: "transfer",
    date: item.transferDate,
    createdAt: item.createdAt,
    movement: item.fromAccount === "new_notes_deposit"
      ? "New Cash အဝင်"
      : `${cashAccountMovementLabel(item.fromAccount, item.businessChannel)} → ${cashAccountMovementLabel(item.toAccount, item.toBusinessChannel || item.businessChannel)}`,
    amount: Number(item.amount || 0),
    note: item.note || (item.fromAccount === "new_notes_deposit" ? "" : "Transfer / Give"),
    isBusinessToProduction: item.fromAccount === "business" && item.toAccount === "production",
    isNewNotesTransfer: item.fromAccount === "new_notes" || item.toAccount === "new_notes",
    amountPrefix: item.fromAccount === "new_notes" ? "−" : "",
  }));
  const saleRows = (state.adminDailyCashSales || []).filter((item) => dateInCashMonth(item.saleDate, month)).map((item) => ({
    id: item.id,
    type: "sale",
    date: item.saleDate,
    createdAt: item.updatedAt || item.createdAt,
    movement: item.settlementType === "expense_shortfall"
      ? `${businessCashAccountLabel(item.businessChannel)} → Expense Shortfall`
      : `Daily Sales → ${businessCashAccountLabel(item.businessChannel)}`,
    amount: Number(item.amount || 0),
    amountPrefix: item.settlementType === "expense_shortfall" ? "−" : "",
    settlementType: item.settlementType === "expense_shortfall" ? "expense_shortfall" : "deposit",
    isDailySummary: Boolean(item.dailyTransferId),
    note: item.note || (item.settlementType === "expense_shortfall" ? "Expense Shortfall" : "နေ့စဉ်ရောင်းရငွေ"),
    locked: Boolean(item.dailyTransferId),
  }));
  const rows = [...legacyRows, ...transferRows, ...saleRows]
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")) || String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  const businessTransferRows = rows.filter((item) => item.isBusinessToProduction);
  const summaryImportRows = rows.filter((item) => item.isDailySummary);
  const businessAddedRows = rows.filter((item) => item.type === "sale" && item.settlementType === "deposit");
  const shortfallRows = rows.filter((item) => item.type === "sale" && item.settlementType === "expense_shortfall");
  const otherCashRows = rows.filter((item) => !item.isBusinessToProduction && !item.isNewNotesTransfer && item.type !== "sale");
  const newNotesRows = rows.filter((item) => item.isNewNotesTransfer);
  const purchaseRows = selected === "purchase-payments"
    ? state.purchases.flatMap((purchase) => purchase.payments
      .filter((payment) => dateInCashMonth(payment.date, month))
      .map((payment) => ({
        date: payment.date, amount: payment.amount, amountPrefix: "−",
        movement: `${businessCashAccountLabel(payment.channel)} → ${purchase.supplier}`,
        purchaseId: purchase.id, note: purchaseReference(purchase),
      }))).sort((a, b) => byDateDesc(a, b, "date"))
    : [];
  const ledgerCardsHtml = (ledgerRows, emptyMessage) => {
    if (!ledgerRows.length) return `<div class="empty">${escapeHtml(emptyMessage)}</div>`;
    const rowsByDate = new Map();
    ledgerRows.forEach((item) => {
      if (!rowsByDate.has(item.date)) rowsByDate.set(item.date, []);
      rowsByDate.get(item.date).push(item);
    });
    return [...rowsByDate.entries()].map(([date, dateRows]) => {
      const dailyTotal = dateRows.reduce((sum, item) => sum + (item.amountPrefix ? -1 : 1) * Number(item.amount || 0), 0);
      const cashRowHtml = (item) => `
        <div class="admin-cash-daily-row ${item.settlementType ? `is-${item.settlementType}` : ""}">
          <div class="admin-cash-daily-copy">
            <strong>${escapeHtml(item.movement)}</strong>
            ${item.note ? `<small>${escapeHtml(item.note)}</small>` : ""}
          </div>
          <div class="admin-cash-daily-action">
            ${item.settlementType ? `<span class="admin-cash-kind-badge ${item.settlementType}">${item.settlementType === "expense_shortfall" ? "Shortfall" : "Business ပေါင်း"}</span>` : ""}
            <strong>${item.amountPrefix || ""}${money(item.amount)}</strong>
            ${item.purchaseId
              ? `<button class="button secondary" type="button" data-open-purchase="${escapeHtml(item.purchaseId)}">Purchase</button>`
              : item.locked
              ? `<span class="stock-badge">စာရင်းချုပ်မှ</span>`
              : item.type === "legacy"
              ? `<button class="icon-button danger" type="button" data-delete-admin-cash-float="${escapeHtml(item.id)}" title="Delete cash float entry">${lucideMarkup("trash-2")}</button>`
              : `<button class="icon-button danger" type="button" data-delete-admin-cash-record="${escapeHtml(item.id)}" data-record-type="${escapeHtml(item.type)}" title="Delete cash record">${lucideMarkup("trash-2")}</button>`}
          </div>
        </div>
      `;
      return `
        <article class="admin-cash-daily-card ${date === today ? "is-today" : ""}">
          <button class="admin-cash-daily-card-heading" type="button" data-toggle-admin-cash-card aria-expanded="false">
            <div><strong>${escapeHtml(date)}</strong><small>${dateRows.length} စာရင်း</small></div>
            <span class="admin-cash-daily-summary">
              <strong class="admin-cash-daily-total ${dailyTotal < 0 ? "is-negative" : ""}">${money(dailyTotal)}</strong>
              <span class="admin-cash-daily-chevron" aria-hidden="true">${lucideMarkup("chevron-down")}</span>
            </span>
          </button>
          <div class="admin-cash-daily-list" hidden>
            ${dateRows.map(cashRowHtml).join("")}
          </div>
        </article>
      `;
    }).join("");
  };
  const ledgers = {
    "production-transfer": [businessTransferRows, "Business → Production Cash transfer"],
    "summary-imports": [summaryImportRows, "စာရင်းချုပ်မှဝင်လာသော စာရင်း"],
    "business-added": [businessAddedRows, "Business ပေါင်းစာရင်း"],
    shortfall: [shortfallRows, "Shortfall စာရင်း"],
    ledger: [otherCashRows, "အခြား Cash movement"],
    "new-notes": [newNotesRows, "New Cash အဝင်/အထွက်"],
    "purchase-payments": [purchaseRows, "Purchase ငွေချေမှု"],
  };
  const [ledgerRows, label] = ledgers[selected];
  bodies[selected].innerHTML = ledgerCardsHtml(ledgerRows, `${month} အတွက် ${label} မရှိသေးပါ`);
}

function renderAdminProductionCashDetails(section, month) {
  const usageRows = productionCashUsageRows(month);
  if (section === "usage") {
    els.adminProductionCashUsage.innerHTML = usageRows.length
    ? usageRows.map((row) => `
        <tr>
          <td>${escapeHtml(row.date)}</td>
          <td>${escapeHtml(row.source)}</td>
          <td><strong>${escapeHtml(row.productCode)}</strong></td>
          <td>${escapeHtml(row.voucherNumber)}</td>
          <td>${escapeHtml(row.description)}</td>
          <td class="cash-float-used"><strong>${money(row.amount)}</strong></td>
        </tr>
      `).join("")
    : `<tr><td colspan="6"><div class="empty">${month} အတွက် Production Cash အသုံးမရှိသေးပါ</div></td></tr>`;
    return;
  }

  const dailyTotals = productionCashUsageDailyTotals(usageRows);
  els.adminProductionDailyTotals.innerHTML = dailyTotals.length
    ? dailyTotals.map((total) => `
        <button class="admin-production-daily-card ${total.date === today ? "is-today" : ""}" type="button" data-production-cash-date="${escapeHtml(total.date)}" aria-label="${escapeHtml(total.date)} Production Cash အသုံးစာရင်းကြည့်ရန်">
          <div class="admin-production-daily-card-heading">
            <span>${escapeHtml(total.date)}</span>
            <small>${total.itemCount} စာရင်း</small>
          </div>
          <strong>${money(total.amount)}</strong>
          <div class="admin-production-daily-breakdown">
            <span>Cash Bouquet <b>${money(total.bouquetAmount)}</b></span>
            <span>Voucher SKU MM <b>${money(total.voucherAmount)}</b></span>
            <span>Wholesale SKU <b>${money(total.wholesaleAmount || 0)}</b></span>
          </div>
        </button>
      `).join("")
    : `<div class="empty">ရက်အလိုက်ချုပ်ရန် Production Cash အသုံးမရှိသေးပါ</div>`;
}

function saveCashFloatOpeningUnsold(form) {
  if (currentStaff()?.role !== "admin") return;
  const amount = Number(form.amount.value || 0);
  if (amount < 0) return;
  state.cashFloatOpeningUnsold = {
    effectiveDate: CASH_FLOAT_START_DATE,
    amount,
    note: form.note.value.trim(),
    updatedAt: new Date().toISOString(),
    updatedBy: currentStaff()?.name || "Admin",
  };
  saveState();
  renderAll();
  els.cashFloatStatus.textContent = `အရင် Stock မရောင်းရသေးငွေ ${money(amount)} သတ်မှတ်ပြီး`;
}

function deleteCashFloatAllocation(id) {
  if (currentStaff()?.role !== "admin") return;
  const allocation = state.cashFloatAllocations.find((item) => item.id === id);
  if (!allocation) return;
  const totals = cashFloatTotals();
  if (totals.allocated - Number(allocation.amount || 0) < totals.used) {
    els.cashFloatStatus.textContent = "အသုံးပြုပြီးငွေရှိသောကြောင့် ဒီအဝင်စာရင်းကိုဖျက်မရပါ";
    return;
  }
  const ok = confirm(`${money(allocation.amount)} Cash Float အဝင်စာရင်းကိုဖျက်မည်။ သေချာပါသလား?`);
  if (!ok) return;
  state.cashFloatAllocations = state.cashFloatAllocations.filter((item) => item.id !== id);
  saveState();
  renderAll();
}

function renderCashFloat() {
  if (!els.cashFloatLedger) return;
  const totals = cashFloatTotals();
  const hasShortage = totals.available < 0;

  els.cashFloatAdminPanel.hidden = currentStaff()?.role !== "admin";
  els.cashFloatAllocated.textContent = money(totals.allocated);
  els.cashFloatAvailable.textContent = money(totals.available);
  els.cashFloatUsed.textContent = money(totals.used);
  els.cashFloatOpeningUnsold.textContent = money(state.cashFloatOpeningUnsold?.amount || 0);
  els.cashFloatUnsold.textContent = money(totals.unsold);
  els.cashFloatSold.textContent = money(totals.sold);
  els.cashFloatStatus.textContent = hasShortage ? "Cash Float လက်ကျန်မလုံလောက်ပါ" : "စာရင်းကိုက်ညီသည်";
  els.cashFloatStatus.dataset.state = hasShortage ? "error" : "ok";
  els.cashFloatEquation.textContent = `${money(totals.allocated)} = လက်ကျန် ${money(totals.available)} + စုစုပေါင်းအသုံး ${money(totals.used)} · Production မှလွှဲထုတ် ${money(totals.transfersOut)}`;
  els.cashFloatOpeningForm.effectiveDate.value = CASH_FLOAT_START_DATE;
  els.cashFloatOpeningForm.amount.value = Number(state.cashFloatOpeningUnsold?.amount || 0) || "";
  els.cashFloatOpeningForm.note.value = state.cashFloatOpeningUnsold?.note || "";

  const allocationRows = (state.cashFloatAllocations || [])
    .filter((item) => normalizeDateValue(item.allocationDate) >= CASH_FLOAT_START_DATE)
    .map((item) => ({
      type: "allocation",
      id: item.id,
      date: item.allocationDate,
      createdAt: item.createdAt || item.allocationDate,
      recordedBy: item.createdBy || "Admin",
      reference: "Cash Float",
      description: `${item.source === "personal" ? "Personal Cash" : "Business Cash"} · ${item.note || `Admin မှထုတ်ပေး (${item.createdBy || "Admin"})`}`,
      incoming: Number(item.amount || 0),
      used: 0,
      status: "ငွေထုတ်ပေး",
    }));
  const transferRows = (state.adminCashTransfers || [])
    .filter((item) => item.fromAccount === "production" || item.toAccount === "production")
    .map((item) => ({
      type: "cash-transfer",
      id: item.id,
      date: item.transferDate,
      createdAt: item.createdAt || item.transferDate,
      recordedBy: item.createdBy || "Admin",
      reference: "Cash Transfer",
      description: `${cashAccountMovementLabel(item.fromAccount, item.businessChannel)} → ${cashAccountMovementLabel(item.toAccount, item.toBusinessChannel || item.businessChannel)} · ${item.note || "Transfer / Give"}`,
      incoming: item.toAccount === "production" ? Number(item.amount || 0) : 0,
      used: item.fromAccount === "production" ? Number(item.amount || 0) : 0,
      status: item.toAccount === "production" ? "Float အဝင်" : "Transfer Out",
    }));
  const productionOpening = Number(state.adminCashAccounts?.productionOpening || 0);
  const productionOpeningRows = productionOpening
    ? [{
        type: "production-opening",
        id: "production-opening",
        date: CASH_FLOAT_START_DATE,
        createdAt: state.adminCashAccounts?.productionUpdatedAt || CASH_FLOAT_START_DATE,
        recordedBy: state.adminCashAccounts?.productionUpdatedBy || "Admin",
        reference: "Opening Balance",
        description: state.adminCashAccounts?.productionNote || "Production Cash စတင်ငွေ",
        incoming: productionOpening,
        used: 0,
        status: "Opening",
      }]
    : [];
  const bouquetRows = state.stock
    .filter(
      (item) => Number(item.cashValue || 0) > 0 && normalizeDateValue(item.productionDate) >= CASH_FLOAT_START_DATE
    )
    .map((item) => ({
      type: "bouquet",
      id: item.id,
      date: item.productionDate,
      createdAt: item.createdAt || item.productionDate,
      recordedBy: item.createdBy || "Production",
      reference: item.productCode,
      description: item.description || "Money Bouquet",
      incoming: 0,
      used: Number(item.cashValue || 0),
      status: item.status === "sold" ? "ရောင်းပြီး" : "မရောင်းရသေး",
    }));
  const voucherRows = state.sales
    .filter((sale) => cashFloatVoucherValue(sale) > 0)
    .map((sale) => ({
      type: "voucher-mm",
      id: sale.id,
      date: sale.saleDate,
      createdAt: sale.createdAt || sale.saleDate,
      recordedBy: sale.salePerson || "Sale Team",
      reference: sale.voucherNumber,
      description: `Voucher MM (${(sale.items || []).filter((item) => isCashFloatVoucherItem(item)).map((item) => item.productCode).filter(Boolean).join(", ")})`,
      incoming: 0,
      used: cashFloatVoucherValue(sale),
      status: "Voucher MM",
    }));
  const openingAmount = Number(state.cashFloatOpeningUnsold?.amount || 0);
  const openingRows = openingAmount
    ? [{
        type: "opening",
        id: "opening-unsold",
        date: CASH_FLOAT_START_DATE,
        createdAt: state.cashFloatOpeningUnsold?.updatedAt || CASH_FLOAT_START_DATE,
        recordedBy: state.cashFloatOpeningUnsold?.updatedBy || "Admin",
        reference: "Opening Unsold Stock",
        description: state.cashFloatOpeningUnsold?.note || `${CASH_FLOAT_START_DATE} မတိုင်ခင် မရောင်းရသေးပန်းစည်းငွေ`,
        incoming: 0,
        used: openingAmount,
        status: "အရင် Stock",
      }]
    : [];
  const wholesaleRows = (state.wholesaleCashPurchases || []).map((purchase) => ({
    ...purchase,
    type: "wholesale",
    reference: purchase.productCode,
    description: `${purchase.description} · Qty ${purchase.quantity}`,
    incoming: 0,
    used: purchase.amount,
    status: "Wholesale SKU",
  }));
  const rows = [...productionOpeningRows, ...allocationRows, ...transferRows, ...bouquetRows, ...voucherRows, ...wholesaleRows, ...openingRows].sort(
    (a, b) => String(b.date || "").localeCompare(String(a.date || "")) || String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
  );
  els.cashFloatLedger.innerHTML = rows.length
    ? rows
        .map(
          (row) => `
            <tr>
              <td>${escapeHtml(row.date)}</td>
              <td><strong>${escapeHtml(row.recordedBy)}</strong></td>
              <td>${escapeHtml(row.reference)}</td>
              <td>${escapeHtml(row.description)}</td>
              <td class="cash-float-incoming">${row.incoming ? money(row.incoming) : "-"}</td>
              <td class="cash-float-used">${row.used ? money(row.used) : "-"}</td>
              <td><span class="stock-badge ${row.status === "ရောင်းပြီး" ? "sold" : ""}">${escapeHtml(row.status)}</span></td>
              <td>${row.type === "allocation" && currentStaff()?.role === "admin" ? `<button class="icon-button danger" type="button" data-delete-cash-float="${row.id}" title="Delete cash float entry">${lucideMarkup("trash-2")}</button>` : "-"}</td>
            </tr>
          `
        )
        .join("")
    : `<tr><td colspan="8"><div class="empty">Cash Float စာရင်းမရှိသေးပါ</div></td></tr>`;
}

function deleteStock(id) {
  if (!hasPermission("stock")) return;
  const item = state.stock.find((stockItem) => stockItem.id === id);
  if (!item || item.status !== "available") return;
  const ok = confirm(
    `${item.productCode} stock ကို ဖျက်တော့မည်။\n\n${item.description || "Description မရှိပါ"}\n\nဖျက်ပြီးလျှင် device အားလုံးမှ ပျောက်သွားပါမည်။ သေချာပါသလား?`
  );
  if (!ok) return;
  state.stock = state.stock.filter((stockItem) => stockItem.id !== id);
  if (selectedStockId === id) selectedStockId = "";
  saveState();
  if (item.photo?.key) {
    deleteStockPhoto(item.photo).catch((error) => console.warn("Deleted stock photo cleanup failed", error));
  }
  renderAll();
  showActionNotice({
    type: "success",
    eyebrow: "Inventory",
    title: "Stock ဖျက်ပြီးပါပြီ",
    message: `${item.productCode} ကို Inventory မှ ဖျက်ပြီးပါပြီ။`,
    details: [item.description || "Description မရှိပါ", "Cloud ကို အလိုအလျောက် Sync လုပ်နေပါသည်"],
  });
}

async function addStaff(form) {
  if (!hasPermission("settings")) return;
  const staff = {
    id: uid("staff"),
    name: form.name.value.trim(),
    role: form.role.value,
  };
  if (staffUsernameLogin) {
    const username = validateNewStaffUsername(form.username.value, staff.id);
    if (!username) return;
    staff.username = username;
    if (staff.role !== "admin") staff.pageAccess = defaultStaffPages(staff.role);
  }
  if (roleHasPermission(staff.role, "sale")) staff.salePersonMode = staffSalePersonMode(staff);
  await setStaffPassword(staff, form.password.value);
  state.staff.push(staff);
  saveState();
  form.reset();
  renderAll();
}

function showStaffAccessStatus(message) {
  const status = document.querySelector("#staffAccessStatus");
  status.hidden = false;
  status.textContent = message;
}

function validateNewStaffUsername(value, id) {
  const username = staffAccessModule.normalizeStaffUsername(value);
  if (!staffAccessModule.usernamePattern.test(username)) {
    showStaffAccessStatus("Username မှာ စာလုံး၊ နံပါတ်၊ . _ - သုံးပြီး ၂ လုံးမှ ၆၄ လုံးအတွင်း ထည့်ပါ။");
    return "";
  }
  if (activeStaff().some((staff) => staff.id !== id && staffAccessModule.staffUsername(staff) === username)) {
    showStaffAccessStatus("ဒီ Username ကို သုံးထားပြီးပါပြီ။");
    return "";
  }
  return username;
}

function defaultStaffPages(role) {
  const inventoryPages = ["stock-inventory", "shop-inventory", "stock-audit"];
  return Object.keys(staffAccessModule.staffAssignablePages).filter((page) =>
    roleHasPermission(role, inventoryPages.includes(page) ? "inventory" : page));
}

async function saveStaffPageAccess(form) {
  if (currentStaff()?.role !== "admin" || !staffUsernameLogin) return;
  const staff = state.staff.find((item) => item.id === form.dataset.staffAccess);
  if (!staff) return;
  const username = validateNewStaffUsername(form.username.value, staff.id);
  if (!username) return;
  staff.username = username;
  if (staff.role !== "admin") staff.pageAccess = new FormData(form).getAll("page");
  saveState();
  form.querySelector('button[type="submit"]').disabled = true;
  showStaffAccessStatus("Username နဲ့ Page access ကို Cloud မှာ သိမ်းနေသည်…");
  const saved = await flushSharedStateSave();
  showStaffAccessStatus(saved ? "Username နဲ့ Page access သိမ်းပြီးပါပြီ။" : window.b3SharedSync?.message || "Cloud မှာ မသိမ်းရသေးပါ။");
  if (saved && hasPermission("settings") && requestedView() === "settings") renderSettings();
  else if (form.isConnected) form.querySelector('button[type="submit"]').disabled = false;
}

async function updateStaffPassword(id, password) {
  if (!hasPermission("settings")) return;
  const staff = state.staff.find((item) => item.id === id);
  if (!staff) return;
  await setStaffPassword(staff, password);
  saveState();
  renderAll();
}

function updateStaff(id, role) {
  if (!hasPermission("settings")) return;
  const staff = state.staff.find((item) => item.id === id);
  if (!staff) return;
  staff.role = role;
  saveState();
  renderAll();
}

function updateStaffSalePersonMode(id, mode) {
  if (!hasPermission("settings") || !["login", "choose"].includes(mode)) return;
  const staff = state.staff.find((item) => item.id === id);
  if (!staff || !roleHasPermission(staff.role, "sale")) return;
  staff.salePersonMode = mode;
  saveState();
  renderAll();
}

function removeStaff(id) {
  if (!hasPermission("settings")) return;
  const staff = state.staff.find((item) => item.id === id);
  if (!staff || staff.locked || staff.id === state.currentStaffId) return;
  state.staff = state.staff.filter((item) => item.id !== id);
  saveState();
  renderAll();
}

function addSalePerson(form) {
  if (!hasPermission("settings")) return;
  const name = form.name.value.trim();
  if (!name) return;
  const existing = activeSalePersons().find((person) => person.name.toLowerCase() === name.toLowerCase());
  if (existing) {
    form.reset();
    return;
  }
  state.salePersons.push({ id: uid("sale-person"), name });
  saveState();
  form.reset();
  renderAll();
}

function removeSalePerson(id) {
  if (!hasPermission("settings")) return;
  const person = state.salePersons.find((item) => item.id === id);
  if (!person) return;
  const isUsed = state.sales.some((sale) => sale.salePerson === person.name) || state.saleDrafts.some((draft) => draft.salePerson === person.name);
  if (isUsed) person.removed = true;
  else state.salePersons = state.salePersons.filter((item) => item.id !== id);
  saveState();
  renderAll();
}

function addCategory(form) {
  if (!hasPermission("settings")) return;
  const categoryName = form.category.value.trim();
  const prefix = normalizeCode(form.prefix.value || categoryName[0] || "X");
  const subCategory = form.subCategory.value.trim();
  let category = state.categories.find((item) => item.name.toLowerCase() === categoryName.toLowerCase());

  if (!category) {
    category = { id: uid("cat"), name: categoryName, prefix, subcategories: [] };
    state.categories.push(category);
  } else {
    category.prefix = prefix || category.prefix;
  }

  if (subCategory && !category.subcategories.includes(subCategory)) {
    category.subcategories.push(subCategory);
  }

  saveState();
  form.reset();
  renderAll();
}

function removeCategory(id) {
  if (!hasPermission("settings")) return;
  state.categories = state.categories.filter((category) => category.id !== id);
  saveState();
  renderAll();
}

function removeSubCategory(categoryId, subCategory) {
  if (!hasPermission("settings")) return;
  const category = state.categories.find((item) => item.id === categoryId);
  if (!category) return;
  category.subcategories = category.subcategories.filter((item) => item !== subCategory);
  saveState();
  renderAll();
}

function addExpenseCategory(form) {
  if (!hasPermission("settings")) return;
  const input = form.name.value.trim();
  if (!input) return;
  const name = expenseCategoryName(input);
  const exists = state.expenseCategories.some((category) => category.toLowerCase() === name.toLowerCase());
  if (!exists) state.expenseCategories.push(name);
  saveState();
  form.reset();
  renderAll();
}

function editExpenseCategory(currentName) {
  if (!hasPermission("settings") || currentName === "Delivery") return;
  const existingCategory = state.expenseCategories.find((category) => category === currentName);
  if (!existingCategory) return;

  const enteredName = prompt("Expense category name အသစ်ထည့်ပါ", existingCategory);
  if (enteredName === null) return;
  if (!enteredName.trim()) return;
  const nextName = expenseCategoryName(enteredName);
  if (nextName === existingCategory) return;

  const duplicate = state.expenseCategories.some(
    (category) => category !== existingCategory && category.toLowerCase() === nextName.toLowerCase()
  );
  if (duplicate) {
    showActionNotice({
      type: "warning",
      eyebrow: "Expense Category",
      title: "Category name ရှိပြီးသားပါ",
      message: `${nextName} ဆိုတဲ့ Expense Category ရှိပြီးသားဖြစ်ပါတယ်။`,
    });
    return;
  }

  const categoryIndex = state.expenseCategories.indexOf(existingCategory);
  state.expenseCategories[categoryIndex] = nextName;
  let updatedExpenseCount = 0;
  state.expenses.forEach((expense) => {
    if (expenseCategoryName(expense.category) !== existingCategory || expense.deliverySaleId) return;
    expense.category = nextName;
    updatedExpenseCount += 1;
  });

  saveState();
  renderAll();
  showActionNotice({
    type: "success",
    eyebrow: "Expense Category",
    title: "Category ပြင်ပြီးပါပြီ",
    message: `${existingCategory} ကို ${nextName} အဖြစ် ပြောင်းပြီးပါပြီ။`,
    details: [`ရှိပြီးသား expense records ${updatedExpenseCount} ခုကိုပါ ပြောင်းပြီးပါပြီ`],
  });
}

function removeExpenseCategory(name) {
  if (!hasPermission("settings") || name === "Delivery") return;
  state.expenseCategories = state.expenseCategories.filter((category) => category !== name);
  saveState();
  renderAll();
}

function renderMetrics() {
  const isAdminDashboard = currentStaff()?.role === "admin";
  if (els.dashboardLegacyHeader) els.dashboardLegacyHeader.hidden = isAdminDashboard;
  if (els.dashboardMetricGrid) els.dashboardMetricGrid.hidden = isAdminDashboard;
  if (els.dashboardHistoryPanel) {
    els.dashboardHistoryPanel.hidden = isAdminDashboard || !hasPermission("sale");
  }
  renderAdminCashManager();
  if (isAdminDashboard) return;

  const todayPayments = allPayments().filter((payment) => payment.paymentDate === today);
  const todayExpenses = state.expenses.filter((expense) => expense.expenseDate === today);
  const cashReceived = paymentTotal(todayPayments);
  const costTotal = soldItemCostForSales(state.sales.filter((sale) => saleCostDate(sale) === today));
  const expenseTotal = todayExpenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const pendingProduction = pendingProductionOrderCount();
  const fulfillmentDue = todayFulfillmentDueCount();

  els.metricStock.textContent = state.stock.filter(isShopInventoryItem).reduce(
    (sum, item) => sum + (item.itemType === "sku" ? Number(item.quantityAvailable || 0) : item.status === "available" ? 1 : 0),
    0
  );
  els.metricSales.textContent = money(cashReceived);
  els.metricExpense.textContent = money(expenseTotal);
  els.metricNet.textContent = money(cashReceived - costTotal - expenseTotal);
  els.metricProductionPending.textContent = pendingProduction;
  els.metricFulfillmentDue.textContent = fulfillmentDue;
}

function quickActionsForCurrentRole() {
  const actions = [
    { group: "sale", icon: "shopping-bag", permission: "sale", view: "sale", action: "newSale", title: "Cashier", detail: "Voucher အသစ်ထည့်ရန်", tone: "primary" },
    { group: "sale", icon: "receipt-text", permission: "vouchers", view: "vouchers", title: "Voucher များ", detail: "အရင် Voucher ကြည့် / ပြင်ရန်", tone: "green" },
    { group: "sale", icon: "hand-coins", permission: "receivables", view: "receivables", title: "ကျန်ငွေရရန်", detail: "Receivables စစ်ရန်", tone: "coral" },
    { group: "sale", icon: "scan-search", permission: "codecheck", view: "codecheck", title: "Code Check", detail: "Code ထည့်ရန်ကျန်စာရင်း", tone: "amber" },
    { group: "sale", icon: "truck", permission: "fulfillment", view: "fulfillment", title: "Pickup / Delivery", detail: "ပစ္စည်းပေးရန်စာရင်း", tone: "blue" },
    { group: "production", icon: "package-plus", permission: "stock", view: "stock", title: "Stock ထည့်ရန်", detail: "ပစ္စည်းအသစ်ထည့်ရန်", tone: "green" },
    { group: "production", icon: "printer", permission: "sticker", view: "sticker", title: "Sticker Print", detail: "Product code label ထုတ်ရန်", tone: "amber" },
    { group: "production", icon: "warehouse", permission: "inventory", view: "stock-inventory", title: "Stock Inventory", detail: "ဆိုင်ထဲမရောက်သေးသောပစ္စည်း", tone: "blue" },
    { group: "production", icon: "store", permission: "inventory", view: "shop-inventory", title: "Shop Inventory", detail: "ဆိုင်အရောင်းလက်ကျန်", tone: "green" },
    { group: isSaleTeamAccount() ? "sale" : "production", icon: "scan-line", permission: "inventory", view: "stock-audit", title: "Stock စာရင်းစစ်", detail: "Barcode ဖြင့် စစ်ပြီး / မစစ်ရသေး ကြည့်ရန်", tone: "green" },
    { group: "production", icon: "hammer", permission: "production", view: "production", title: "Production Orders", detail: "Order inbox / status update", tone: "amber" },
    { group: "production", icon: "banknote", permission: "cashfloat", view: "cashfloat", title: "Cash Float", detail: "Production ငွေသားလက်ကျန်", tone: "coral" },
    { group: isSaleTeamAccount() ? "sale" : "finance", icon: "wallet-cards", permission: "expense", view: "expense", title: "Daily Expense", detail: "နေ့စဉ်အသုံးစရိတ်ထည့်ရန်", tone: "coral" },
    { group: "finance", icon: "shopping-cart", permission: "purchase", view: "purchase", title: "Purchase", detail: "အဝယ်စာရင်းနှင့် ပေးချေမှု", tone: "amber" },
    { group: "finance", icon: "landmark", permission: "finance", view: "finance", title: "Finance", detail: "ငွေဝင် / ငွေထွက်စာရင်း", tone: "blue" },
    { group: isSaleTeamAccount() ? "sale" : "finance", icon: "chart-no-axes-combined", permission: "reports", view: "reports", title: "စာရင်းချုပ်", detail: "Reports / performance", tone: "plum" },
    { group: "admin", icon: "wallet-cards", permission: "dashboard", view: "dashboard", action: "adminCash", adminOnly: true, title: "Cash Management", detail: "Business / Personal / Production Float", tone: "green" },
    { group: "admin", icon: "layout-dashboard", permission: "dashboard", view: "dashboard", title: "Dashboard", detail: "ဆိုင်စာရင်းအကျဉ်းချုပ်", tone: "neutral" },
    { group: "admin", icon: "settings", permission: "settings", view: "settings", title: "Settings", detail: "Staff / category / permission", tone: "neutral" },
  ];
  return actions.filter((action) => (!action.adminOnly || currentStaff()?.role === "admin") && canOpenView(action.view));
}

const homeGroups = [
  { id: "sale", icon: "badge-dollar-sign", title: "Sale", detail: "Cashier, Voucher, ကျန်ငွေ၊ Pickup", tone: "sale" },
  { id: "production", icon: "package-open", title: "Production & Stock", detail: "Stock ထည့်၊ Sticker၊ Inventory", tone: "production" },
  { id: "finance", icon: "chart-no-axes-combined", title: "Finance & Reports", detail: "Expense၊ ငွေစာရင်း၊ စာရင်းချုပ်", tone: "finance" },
  { id: "admin", icon: "settings", title: "Admin", detail: "Dashboard နှင့် Settings", tone: "admin" },
];

function isSaleTeamAccount() {
  return ["cashier", "cashier_expense"].includes(currentStaff()?.role);
}

function isPersonalSaleAccount(staff = currentStaff()) {
  return ["cashier", "cashier_expense"].includes(staff?.role) && staffSalePersonMode(staff) === "login";
}

function saleReminderBadgeForView(view) {
  if (view === "fulfillment") return fulfillmentAttentionCount();
  if (view === "codecheck") return codeCheckAttentionCount();
  if (view === "receivables") return receivablesAttentionCount();
  return 0;
}

function quickActionCardsHtml(actions) {
  return actions
    .map((action) => {
      const homeStats = pageDataEnabled && cloudStaff && homePageSummary?.staffId === cloudStaff.id
        ? homePageSummary.data : null;
      const productionCounts = action.view === "production"
        ? (pageDataEnabled && !hasPageWorkspace() ? homeStats?.production : productionOrderCounts(yangonCalendarDate()))
        : null;
      const badgeCount = action.group === "sale" && (!pageDataEnabled || hasPageWorkspace()) ? saleReminderBadgeForView(action.view) : 0;
      const badgeText = badgeCount > 99 ? "99+" : String(badgeCount);
      const detail = productionCounts
        ? `ရက်ကျော် ${productionCounts.overdue} ခု`
        : action.detail;
      return `
        <button class="quick-action-card ${action.tone}" type="button" data-quick-view="${escapeHtml(action.view)}" data-quick-action="${escapeHtml(action.action || "")}">
          <span class="quick-action-icon" aria-hidden="true">${lucideMarkup(action.icon || "arrow-right")}</span>
          <span class="quick-action-copy"><strong>${escapeHtml(action.title)}</strong><small>${escapeHtml(detail)}</small></span>
          <span class="quick-action-end">
            ${productionCounts
              ? `<span class="production-open-badge" data-has-work="${productionCounts.open > 0}">
                  <strong>${productionCounts.open}</strong><span>လုပ်ရန်ကျန်</span>
                </span>`
              : badgeCount ? `<span class="quick-action-badge" aria-label="${badgeText} ခုရှိ">${badgeText}</span>` : ""}
            <span class="quick-action-arrow" aria-hidden="true">${lucideMarkup("chevron-right")}</span>
          </span>
        </button>
      `;
    })
    .join("");
}

function homeGroupForView(view) {
  return quickActionsForCurrentRole().find((action) => action.view === inventoryMenuView(view))?.group || "";
}

function queueSaleText(sale) {
  const itemText = (sale.items || [])
    .slice(0, 2)
    .map((item) => item.description)
    .join(", ");
  return `${sale.voucherNumber} • ${itemText || "No item"} • ${fulfillmentMethodLabel(sale.fulfillmentMethod)}`;
}

function queueButton({ title, detail, amount = "", view = "vouchers", saleId = "", draftId = "", tone = "" }) {
  return `
    <button class="queue-item ${tone}" type="button" data-queue-view="${escapeHtml(view)}" data-queue-sale="${escapeHtml(saleId)}" data-queue-draft="${escapeHtml(draftId)}">
      <span>${escapeHtml(title)}<small>${escapeHtml(detail)}</small></span>
      ${amount ? `<strong>${escapeHtml(amount)}</strong>` : ""}
    </button>
  `;
}

function renderHome() {
  if (!els.quickActionGrid) return;
  const staff = currentStaff();
  els.queueDateLabel.textContent = today;
  if (pageDataEnabled) {
    renderHomePageSummary();
    refreshHomePage();
  }
  const productionOnly = productionOrdersEnabled && hasPermission("production") && !hasPermission("sale");
  const productionAccount = staff?.role === "production";
  const adminAccount = staff?.role === "admin";
  const personalSale = isPersonalSaleAccount(staff) && hasPermission("sale") && hasPermission("vouchers");
  const allowedActions = quickActionsForCurrentRole()
    .filter((action) => !personalSale || !["sale", "vouchers"].includes(action.view));
  const saleAccount = isSaleTeamAccount();
  const allowedGroups = homeGroups.filter((group) => {
    if (group.id === "admin" && staff?.role !== "admin" && !Array.isArray(staff?.pageAccess)) return false;
    if (saleAccount && !personalSale && group.id === "sale") return false;
    return allowedActions.some((action) => action.group === group.id);
  });
  if (productionAccount || (activeHomeGroup && !allowedGroups.some((group) => group.id === activeHomeGroup))) activeHomeGroup = "";
  const selectedGroup = allowedGroups.find((group) => group.id === activeHomeGroup);

  els.homeGroupGrid.hidden = productionAccount || Boolean(selectedGroup);
  els.quickActionGrid.hidden = !productionAccount && !selectedGroup;
  els.homeWorkQueues.hidden = true;
  els.personalSaleActions.hidden = !personalSale || Boolean(selectedGroup);
  els.personalSaleExpense.hidden = !personalSale || !allowedActions.some((action) => action.view === "expense");
  els.saleAccountHome.dataset.staffRole = staff?.role || "";
  els.saleAccountHome.hidden = !saleAccount || personalSale || Boolean(selectedGroup);
  els.adminDirectHome.hidden = !adminAccount || Boolean(selectedGroup);
  els.homeGroupBack.hidden = !selectedGroup || productionAccount;
  els.homeEyebrow.textContent = selectedGroup ? "Main Menu / " + selectedGroup.title : saleAccount ? "B3 Floral EBS / Sale Team" : "B3 Floral EBS";
  els.homeTitle.textContent = productionAccount ? "Production & Stock"
    : selectedGroup?.title || (adminAccount ? "Admin Home" : personalSale ? staff.name : saleAccount ? "Sale Team Home" : "ဘယ်အပိုင်းကို သုံးမလဲ?");
  els.homeDescription.hidden = productionAccount;
  els.homeDescription.textContent = selectedGroup ? "လုပ်ဆောင်လိုသည်ကို ရွေးပါ။" : saleAccount ? "Sale လုပ်ငန်းတွေကို တစ်နေရာတည်းကနေ ရွေးနိုင်ပါတယ်။" : "လုပ်ငန်းအပိုင်းကို အရင်ရွေးပါ။";
  els.homeGroupGrid.innerHTML = (productionAccount ? [] : allowedGroups)
    .map((group) => {
      const actionCount = allowedActions.filter((action) => action.group === group.id).length;
      return `
        <button class="home-group-card ${group.tone}" type="button" data-home-group="${escapeHtml(group.id)}">
          <span class="home-group-icon" aria-hidden="true">${lucideMarkup(group.icon)}</span>
          <span class="home-group-copy"><strong>${escapeHtml(group.title)}</strong><small>${escapeHtml(group.detail)} · ${actionCount} ခု</small></span>
          <span class="home-group-arrow" aria-hidden="true">${lucideMarkup("chevron-right")}</span>
        </button>
      `;
    })
    .join("");

  els.saleAccountActions.dataset.homeGroup = "sale";
  els.quickActionGrid.dataset.homeGroup = productionAccount ? "production" : activeHomeGroup;
  els.saleAccountActions.innerHTML = saleAccount && !personalSale ? quickActionCardsHtml(allowedActions.filter((action) => action.group === "sale")) : "";
  const adminDirectActionOrder = ["reports", "adminCash", "vouchers", "expense", "purchase", "stock-inventory", "shop-inventory"];
  const adminDirectActions = adminDirectActionOrder
    .map((key) => allowedActions.find((action) => (action.action || action.view) === key))
    .filter(Boolean);
  els.adminDirectActions.innerHTML = adminAccount ? quickActionCardsHtml(adminDirectActions) : "";
  const groupActions = allowedActions.filter((action) => action.group === els.quickActionGrid.dataset.homeGroup);
  els.quickActionGrid.innerHTML = productionAccount && !groupActions.length
    ? '<p class="empty">Production page များအတွက် Admin ဆီမှ access တောင်းပါ။</p>'
    : quickActionCardsHtml(groupActions);

  if (pageDataEnabled && !hasPageWorkspace()) return;
  const orderDateValue = (order) => order.fulfillmentDate || order.orderDate || order.saleDate || today;
  if (productionOnly) {
    const openOrders = (state.productionOrders || [])
      .filter((order) => (order.status || "new") !== "done")
      .sort((a, b) => {
        const urgentCompare = Number(isProductionOrderUrgent(b)) - Number(isProductionOrderUrgent(a));
        if (urgentCompare) return urgentCompare;
        const dateCompare = String(orderDateValue(a)).localeCompare(String(orderDateValue(b)));
        if (dateCompare) return dateCompare;
        return String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
      });
    const dueOrders = openOrders.filter((order) => orderDateValue(order) <= today).slice(0, 8);
    const newOrders = openOrders.filter((order) => (order.status || "new") === "new").slice(0, 6);
    const futureOrders = openOrders.filter((order) => orderDateValue(order) > today).slice(0, 6);

    els.todayWorkQueue.innerHTML = dueOrders.length
      ? dueOrders
          .map((order) =>
            queueButton({
              title: isProductionOrderUrgent(order) ? "Urgent Order" : "လုပ်ရန် Order",
              detail: `${orderDateValue(order)} • ${order.voucherNumber || "-"}${productionOrderUrgencyLabel(order.urgency) ? ` • ${productionOrderUrgencyLabel(order.urgency)}` : ""} • ${order.requirement || order.items?.[0]?.description || "Order"}`,
              amount: productionOrderStatusLabel(order.status),
              view: "production",
              tone: isProductionOrderUrgent(order) || (order.status || "new") === "new" ? "danger" : "pickup",
            })
          )
          .join("")
      : `<div class="empty">ဒီနေ့လုပ်ရန် production order မရှိသေးပါ</div>`;

    const attentionRows = [
      ...newOrders.map((order) =>
        queueButton({
          title: "Order အသစ်",
          detail: `${orderDateValue(order)} • ${order.voucherNumber || "-"} • ${order.requirement || order.items?.[0]?.description || "Accept လုပ်ရန်"}`,
          amount: "Accept",
          view: "production",
          tone: "danger",
        })
      ),
      ...futureOrders.map((order) =>
        queueButton({
          title: "နောက်ရက် Order",
          detail: `${orderDateValue(order)} • ${order.voucherNumber || "-"} • ${order.requirement || order.items?.[0]?.description || "Order"}`,
          amount: productionOrderStatusLabel(order.status),
          view: "production",
          tone: "delivery",
        })
      ),
    ];
    els.attentionQueue.innerHTML = attentionRows.length
      ? attentionRows.join("")
      : `<div class="empty">Production team အတွက် သတိထားရန် order မရှိသေးပါ</div>`;
    return;
  }

  const dueToday = state.sales
    .filter((sale) => (sale.fulfillmentStatus || "pending") !== "delivered")
    .filter((sale) => (sale.fulfillmentDate || sale.saleDate) === today)
    .sort((a, b) => String(a.voucherNumber || "").localeCompare(String(b.voucherNumber || "")));
  const draftRows = (state.saleDrafts || []).slice(0, 3);
  const newProductionOrders = productionOrdersEnabled
    ? (state.productionOrders || []).filter((order) => order.status !== "done").slice(0, 4)
    : [];
  const productionPendingCount = productionOrdersEnabled ? pendingProductionOrderCount() : 0;
  const fulfillmentDueCount = todayFulfillmentDueCount();
  const codeCheckCount = codeCheckAttentionCount();

  const queueRows = [
    ...(productionPendingCount && hasPermission("production")
      ? [
          queueButton({
            title: "Production Pending",
            detail: "Order / Pending မပြီးသေး",
            amount: `${productionPendingCount}`,
            view: "production",
            tone: "danger",
          }),
        ]
      : []),
    ...(fulfillmentDueCount && hasPermission("fulfillment")
      ? [
          queueButton({
            title: "Pickup / Delivery Today",
            detail: "ဒီနေ့ ပစ္စည်းပေးရန်ကျန်",
            amount: `${fulfillmentDueCount}`,
            view: "fulfillment",
            tone: "delivery",
          }),
        ]
      : []),
    ...(codeCheckCount && hasPermission("codecheck")
      ? [
          queueButton({
            title: "Code Check",
            detail: "Code ထည့်ရန်ကျန်သော voucher",
            amount: `${codeCheckCount}`,
            view: "codecheck",
            tone: "danger",
          }),
        ]
      : []),
    ...newProductionOrders.map((order) =>
      queueButton({
        title: "Production Order",
        detail: `${order.voucherNumber} • ${order.requirement || order.items?.[0]?.description || "New order"}`,
        amount: productionOrderStatusLabel(order.status),
        view: "production",
        tone: isProductionOrderUrgent(order) ? "danger" : "pickup",
      })
    ),
    ...dueToday.map((sale) =>
      queueButton({
        title: "ပစ္စည်းပေးရန်",
        detail: queueSaleText(sale),
        amount: saleBalance(sale) ? `Balance ${money(saleBalance(sale))}` : "Paid",
        view: "fulfillment",
        saleId: sale.id,
        tone: sale.fulfillmentMethod === "delivery" ? "delivery" : "pickup",
      })
    ),
    ...(saleAccount
      ? []
      : draftRows.map((draft) =>
          queueButton({
            title: "Hold Voucher",
            detail: `${draft.voucherNumber || "No Voucher No."} • ${draft.items?.length || 0} items`,
            amount: money((draft.items || []).reduce((sum, item) => sum + Number(item.price || 0), 0)),
            view: "sale",
            draftId: draft.id,
          })
        )),
  ];
  els.todayWorkQueue.innerHTML = queueRows.length ? queueRows.join("") : `<div class="empty">ဒီနေ့အတွက် လုပ်ရန် queue မရှိသေးပါ</div>`;

  const overdue = state.sales
    .filter((sale) => (sale.fulfillmentStatus || "pending") !== "delivered")
    .filter((sale) => (sale.fulfillmentDate || sale.saleDate) < today)
    .slice(0, 4);
  const balances = state.sales.filter((sale) => saleBalance(sale) > 0).slice(0, 4);
  const attentionRows = [
    ...overdue.map((sale) =>
      queueButton({
        title: "Overdue pickup/delivery",
        detail: `${sale.fulfillmentDate || sale.saleDate} • ${queueSaleText(sale)}`,
        amount: fulfillmentStatusLabel(sale.fulfillmentStatus),
        view: "fulfillment",
        saleId: sale.id,
        tone: "danger",
      })
    ),
    ...balances.map((sale) =>
      queueButton({
        title: "ကျန်ငွေရရန်",
        detail: `${sale.voucherNumber} • ${sale.salePerson || "-"}`,
        amount: money(saleBalance(sale)),
        view: "vouchers",
        saleId: sale.id,
        tone: "money",
      })
    ),
  ];
  els.attentionQueue.innerHTML = attentionRows.length
    ? attentionRows.join("")
    : `<div class="empty">${staff?.name || "Staff"} အတွက် သတိထားရန် record မရှိသေးပါ</div>`;
}

function openQueueTarget(view, saleId = "", draftId = "") {
  const sale = state.sales.find((item) => item.id === saleId);
  if (view === "sale" && draftId) {
    goToView("sale");
    openSaleDraft(draftId);
    return;
  }
  if (view === "vouchers" && sale) {
    document.querySelector("#voucherPaymentPanel").open = true;
    els.voucherSearch.value = sale.voucherNumber || "";
    renderVoucherPaymentDetails();
  }
  if (view === "fulfillment" && sale) {
    els.fulfillmentFilterDate.value = sale.fulfillmentDate || sale.saleDate || today;
    els.fulfillmentSearch.value = sale.voucherNumber || "";
    renderFulfillmentTable();
  }
  if (view === "codecheck" && sale) {
    els.codeCheckSearch.value = sale.voucherNumber || "";
    renderCodeCheckTable();
  }
  goToView(view);
}

function productionOrderStatusLabel(status) {
  return {
    new: "New",
    accepted: "Making",
    making: "Making",
    ready_for_code: "Ready for Code",
    done: "Done",
  }[status] || status || "New";
}

function productionOrderColumn(status) {
  if (status === "done") return "done";
  if (["accepted", "making", "ready_for_code"].includes(status)) return "pending";
  return "order";
}

function productionJobNumber(order = {}) {
  if (order.jobNumber) return String(order.jobNumber);
  const compactDate = normalizeDateValue(order.createdAt || order.orderDate || today).replaceAll("-", "").slice(2);
  const token = String(order.id || "")
    .replace(/^prod-/i, "")
    .replace(/[^a-z0-9]/gi, "")
    .slice(-4)
    .toUpperCase()
    .padStart(4, "0");
  return `JOB-${compactDate}-${token}`;
}

function productionOrderUrgencyLabel(value) {
  const urgency = String(value || "").trim();
  if (urgency.toLowerCase() === "urgent") return "Urgent";
  if (urgency.toLowerCase() === "normal") return "Normal";
  return urgency;
}

function isProductionOrderUrgent(order) {
  return /urgent|အရေးကြီး|အမြန်|ချက်ချင်း/i.test(productionOrderUrgencyLabel(order?.urgency));
}

function playProductionOrderSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const audioContext = new AudioContextClass();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, audioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.45);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.5);
  } catch {
    // Notification sound is a convenience; order saving must not fail if audio is blocked.
  }
}

function notifyProductionOrder(order) {
  playProductionOrderSound();
  if (!("Notification" in window)) return;
  const title = `Production Order ${order.voucherNumber}`;
  const urgency = productionOrderUrgencyLabel(order.urgency);
  const body = `${urgency ? `${urgency} • ` : ""}${order.items.map((item) => item.description).join(", ") || "New order"}`;
  if (Notification.permission === "granted") {
    new Notification(title, { body });
    return;
  }
  if (Notification.permission === "default") {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") new Notification(title, { body });
    });
  }
}

function productionOrderItemsFromSale() {
  return saleItems.map((item) => ({
    id: item.id,
    productCode: item.productCode || "",
    description: item.description || "",
    quantity: Number(item.quantity || 1),
  }));
}

function renderProductionPhotoPreview() {
  els.productionOrderPhotoPreview.innerHTML = productionPhotoDraft.length
    ? productionPhotoDraft
        .map(
          (photo, index) => `
            <div class="photo-preview">
              <img src="${photo.dataUrl}" alt="${escapeHtml(photo.name)}" />
              <button class="icon-button danger" type="button" data-remove-production-photo="${index}" title="Remove photo">${lucideMarkup("trash-2")}</button>
            </div>
          `
        )
        .join("")
    : `<span class="muted">Reference photo ရှိရင် ဒီမှာတွဲပို့နိုင်ပါတယ်</span>`;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function loadImageFromDataUrl(dataUrl) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = dataUrl;
  });
}

function canvasToDataUrl(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("Photo compression failed"));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    }, type, quality);
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Photo compression failed"));
    }, type, quality);
  });
}

function stockPhotoUrl(photo) {
  return photo?.key ? `${STOCK_PHOTO_ENDPOINT}?key=${encodeURIComponent(photo.key)}` : "";
}

async function readStockPhotoFile(file) {
  if (!file?.type?.startsWith("image/")) throw new Error("JPG/PNG/WEBP ပုံကိုရွေးပါ");
  if (Number(file.size || 0) > 15 * 1024 * 1024) throw new Error("မူရင်းပုံ 15 MB ထက်မကြီးရပါ");
  const originalDataUrl = await fileToDataUrl(file);
  const image = await loadImageFromDataUrl(originalDataUrl);
  let edge = MAX_STOCK_PHOTO_EDGE;
  let quality = STOCK_PHOTO_QUALITY;
  let blob;
  let width;
  let height;
  let canvas;

  for (let attempt = 0; attempt < 7; attempt += 1) {
    const scale = Math.min(1, edge / Math.max(image.naturalWidth, image.naturalHeight));
    width = Math.max(1, Math.round(image.naturalWidth * scale));
    height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("ဒီ browser မှာ ပုံချုံ့၍မရပါ");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    blob = await canvasToBlob(canvas, "image/jpeg", quality);
    if (blob.size <= MAX_STOCK_PHOTO_BYTES) break;
    quality = Math.max(0.5, quality - 0.07);
    edge = Math.max(900, Math.round(edge * 0.88));
  }

  if (!blob || blob.size > MAX_STOCK_PHOTO_BYTES) throw new Error("ပုံဖိုင်ကို လုံလောက်အောင်ချုံ့၍မရပါ");
  return {
    blob,
    dataUrl: await fileToDataUrl(blob),
    width,
    height,
    size: blob.size,
    contentType: "image/jpeg",
  };
}

function stockPhotoPreviewMarkup(draft, savedPhoto, { editable = true } = {}) {
  if (draft?.remove) {
    return `<div class="stock-photo-empty warning"><i data-lucide="image-off" aria-hidden="true"></i><span>Save လုပ်လျှင် လက်ရှိပုံကိုဖျက်ပါမယ်</span></div>`;
  }
  const src = draft?.dataUrl || stockPhotoUrl(savedPhoto);
  if (!src) {
    return `<div class="stock-photo-empty"><i data-lucide="image-plus" aria-hidden="true"></i><span>ပန်းစည်းပုံ မထည့်ရသေးပါ</span></div>`;
  }
  const size = Number(draft?.size || savedPhoto?.size || 0);
  return `
    <div class="stock-photo-preview-card">
      <button class="stock-photo-image-button" type="button" data-preview-stock-photo title="ပုံအကြီးကြည့်ရန်">
        <img src="${escapeHtml(src)}" alt="ပန်းစည်းဓာတ်ပုံ preview" />
      </button>
      <div><strong>${draft ? "ပုံအသစ် အသင့်ဖြစ်ပြီ" : "လက်ရှိသိမ်းထားသောပုံ"}</strong><small>${size ? `${Math.max(1, Math.round(size / 1024))} KB` : "Stock photo"}</small></div>
      ${editable ? `<button class="icon-button danger" type="button" data-remove-stock-photo title="ပုံဖယ်ရန်">${lucideMarkup("trash-2")}</button>` : ""}
    </div>`;
}

function renderStockPhotoDraft() {
  els.stockPhotoPreview.innerHTML = stockPhotoPreviewMarkup(stockPhotoDraft, null);
  els.stockPhotoPickerLabel.textContent = stockPhotoDraft ? "ပြန်ရိုက် / အစားထိုး" : "ပုံရိုက် / ပုံရွေး";
  refreshLucideIcons();
}

function renderEditStockPhotoDraft() {
  const item = state.stock.find((stockItem) => stockItem.id === editingStockId);
  if (!item || item.itemType === "sku") {
    els.editStockPhotoField.hidden = true;
    return;
  }
  els.editStockPhotoField.hidden = false;
  els.editStockPhotoPreview.innerHTML = stockPhotoPreviewMarkup(editStockPhotoDraft, item.photo);
  refreshLucideIcons();
}

async function handleStockPhotoFile(file, isEdit = false) {
  const status = isEdit ? els.stockStatus : els.stockStatus;
  if (!file) return;
  status.textContent = "Photo ချုံ့နေပါတယ်…";
  try {
    const draft = await readStockPhotoFile(file);
    if (isEdit) {
      editStockPhotoDraft = draft;
      renderEditStockPhotoDraft();
    } else {
      stockPhotoDraft = draft;
      renderStockPhotoDraft();
    }
    status.textContent = `Photo အသင့်ဖြစ်ပြီ · ${Math.max(1, Math.round(draft.size / 1024))} KB`;
  } catch (error) {
    status.textContent = error?.message || "Photo ဖတ်မရပါ";
  }
}

async function uploadStockPhoto(draft, stockId, productCode) {
  const response = await fetch(STOCK_PHOTO_ENDPOINT, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": draft.contentType || "image/jpeg",
      "X-Stock-Id": stockId,
      "X-Product-Code": productCode,
      "X-Photo-Width": String(draft.width || 0),
      "X-Photo-Height": String(draft.height || 0),
    },
    body: draft.blob,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result?.error || `Photo upload မရပါ (${response.status})`);
  return result.photo;
}

async function deleteStockPhoto(photo) {
  if (!photo?.key) return;
  const response = await fetch(STOCK_PHOTO_ENDPOINT, {
    method: "DELETE",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key: photo.key }),
  });
  if (!response.ok) throw new Error("Photo ဖျက်၍မရပါ");
}

function openStockPhoto(item, source = "") {
  const src = source || stockPhotoUrl(item?.photo);
  if (!src) return;
  els.stockPhotoModalImage.src = src;
  els.stockPhotoModalName.textContent = `${item?.productCode || "Stock"} · ${item?.description || "ပန်းစည်းဓာတ်ပုံ"}`;
  openModal(els.stockPhotoModal);
}

async function readImageFile(file) {
  const originalDataUrl = await fileToDataUrl(file);
  const image = await loadImageFromDataUrl(originalDataUrl);
  const scale = Math.min(1, MAX_PRODUCTION_PHOTO_EDGE / Math.max(image.naturalWidth, image.naturalHeight));
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  context.drawImage(image, 0, 0, width, height);
  const dataUrl = await canvasToDataUrl(canvas, "image/jpeg", PRODUCTION_PHOTO_QUALITY);
  return {
    name: String(file.name || "Reference photo").replace(/\.[^.]+$/, "") + ".jpg",
    type: "image/jpeg",
    dataUrl,
    width,
    height,
    originalSize: Number(file.size || 0),
  };
}

async function handleProductionPhotos(event) {
  const allImageFiles = [...(event.target.files || [])].filter((file) => file.type.startsWith("image/"));
  const files = allImageFiles.slice(0, MAX_PRODUCTION_PHOTOS);
  els.productionComposeStatus.textContent = "Photo ချုံ့နေပါတယ်...";
  try {
    productionPhotoDraft = await Promise.all(files.map(readImageFile));
    const limitNote = allImageFiles.length > MAX_PRODUCTION_PHOTOS ? ` • ပထမ ${MAX_PRODUCTION_PHOTOS} ပုံပဲယူထားပါတယ်` : "";
    els.productionComposeStatus.textContent = `${productionPhotoDraft.length} photo တွဲပြီး${limitNote}`;
    renderProductionPhotoPreview();
  } catch {
    productionPhotoDraft = [];
    els.productionComposeStatus.textContent = "Photo ဖတ်မရပါ။ JPG/PNG ပုံကိုပြန်ရွေးပါ";
    renderProductionPhotoPreview();
  }
}

function salePhotoUploadInProgress() {
  if (!saleItems.some((item) => loadingSaleProductionPhotos.has(item))) return false;
  els.saleStatus.textContent = "Production ပုံတွေ ချုံ့နေပါတယ်။ ခဏစောင့်ပါ";
  return true;
}

async function handleSaleProductionPhotos(event) {
  const input = event.currentTarget;
  const item = saleItems.find((entry) => entry.id === input.dataset.itemId);
  const photos = [...input.files].filter((file) => file.type.startsWith("image/"));
  input.value = "";
  if (!item || !photos.length || loadingSaleProductionPhotos.has(item)) return;
  loadingSaleProductionPhotos.add(item);
  renderSaleItems();
  try {
    item.productionPhotos = await Promise.all(photos.slice(0, MAX_PRODUCTION_PHOTOS).map(readImageFile));
    if (saleItems.includes(item)) els.saleStatus.textContent = `Production ပုံ ${item.productionPhotos.length} ပုံ တွဲပြီးပါပြီ`;
  } catch {
    if (saleItems.includes(item)) els.saleStatus.textContent = "ပုံဖတ်မရပါ။ JPG/PNG ပုံ ပြန်ရွေးပါ";
  } finally {
    loadingSaleProductionPhotos.delete(item);
    if (saleItems.includes(item)) renderSaleItems();
  }
}

function openProductionPhoto(orderId, photoIndex) {
  const order = state.productionOrders.find((item) => item.id === orderId);
  const photo = order?.photos?.[Number(photoIndex)];
  if (!photo || !els.productionPhotoModalImage) return;
  els.productionPhotoModalImage.src = photo.dataUrl;
  els.productionPhotoModalImage.alt = photo.name || "Production reference photo";
  els.productionPhotoModalName.textContent = `${order.voucherNumber || "Order"} • ${photo.name || "Reference photo"}`;
  openModal(els.productionPhotoModal);
}

function clearProductionCompose() {
  editingProductionOrderId = "";
  productionPhotoDraft = [];
  els.productionOrderVoucher.value = "";
  els.productionOrderRequirement.value = "";
  els.productionOrderUrgency.value = "";
  els.productionOrderDate.value = els.fulfillmentDate.value || els.saleForm.saleDate.value || today;
  els.productionOrderPhotos.value = "";
  els.sendProductionOrderButton.textContent = "Order တင်မယ်";
  els.cancelProductionEditButton.hidden = true;
  renderProductionPhotoPreview();
}

function openProductionOrderFromSale() {
  if (!isSaleTeamAccount()) return;
  els.productionOrderVoucher.value = els.saleForm.voucherNumber.value.trim();
  els.productionOrderDate.value = els.fulfillmentDate.value || els.saleForm.saleDate.value || today;
  els.productionComposeStatus.textContent = saleItems.length
    ? `${saleItems.length} item နဲ့ Production Order တင်နိုင်ပါပြီ`
    : "Voucher item ထည့်ပြီး Production Order တင်ပါ";
  renderProductionPhotoPreview();
  activeHomeGroup = "";
  renderHome();
  goToView("home");
  document.querySelector("#saleHomeProductionOrder")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function removeObsoleteVoucherProductionOrders(sale, beforeSale) {
  const codeFreeItemIds = new Set((sale.items || [])
    .filter((item) => item.id && item.requiresCode === false && !item.productCode && !item.stockId)
    .map((item) => item.id));
  const currentItemIds = new Set((sale.items || []).map((item) => item.id));
  const removedItemIds = new Set((beforeSale?.items || []).filter((item) => !currentItemIds.has(item.id)).map((item) => item.id));
  if (!codeFreeItemIds.size && !removedItemIds.size) return;
  state.productionOrders = state.productionOrders.filter((order) => !(
    order.sourceSaleId === sale.id && order.id === `prod-auto-${order.sourceSaleItemId}` &&
    ((codeFreeItemIds.has(order.sourceSaleItemId) && (order.status || "new") === "new") ||
      (removedItemIds.has(order.sourceSaleItemId) && ["new", "accepted", "making", "ready_for_code"].includes(order.status || "new"))) &&
    !order.linkedSaleId && !order.linkedSaleItemId && !order.assignedProductCode
  ));
}

function addVoucherProductionOrders(sale, workspace = state) {
  if (!productionOrdersEnabled) return [];
  const orders = [];
  const createdAt = sale.updatedAt;
  const createdBy = currentStaff()?.name || "";
  sale.items = sale.items.flatMap(({ productionPhotos, ...item }) => {
    if (item.productCode || !saleItemRequiresCode(item)) return [item];
    const quantity = Number(item.quantity ?? 1);
    const existingOrder = productionOrderForSaleItem(item, sale.voucherNumber, sale.id, workspace.productionOrders);
    const existingSingleBouquetJob = existingOrder?.id === `prod-auto-${item.id}`;
    if (existingOrder && existingOrder.status !== "done" && Array.isArray(productionPhotos)) {
      existingOrder.photos = productionPhotos.map((photo) => ({ ...photo }));
      existingOrder.updatedAt = createdAt;
    }
    if (existingOrder && (quantity === 1 || !existingSingleBouquetJob)) return [item];

    // Each bouquet gets its own item and job so Production can link one code per bouquet.
    const batchId = existingOrder?.productionBatchId || (quantity > 1 ? item.id : "");
    if (existingOrder && batchId) existingOrder.productionBatchId = batchId;
    const unitPrice = Number(item.price || 0) / quantity;
    const unitCost = Number(item.cost || 0) / quantity;
    const pieces = quantity === 1 ? [item] : Array.from({ length: quantity }, (_, index) => ({
      ...item,
      id: index === 0 ? item.id : uid("item"),
      productionBatchId: batchId,
      quantity: 1,
      price: unitPrice,
      cost: unitCost,
      unitPrice,
    }));

    for (const piece of existingOrder ? pieces.slice(1) : pieces) {
      const id = `prod-auto-${piece.id}`;
      const order = {
        id,
        jobNumber: productionJobNumber({ id, createdAt }),
        voucherNumber: sale.voucherNumber,
        sourceSaleId: sale.id,
        sourceSaleItemId: piece.id,
        ...(batchId ? { productionBatchId: batchId } : {}),
        orderDate: today,
        saleDate: sale.saleDate,
        salePerson: sale.salePerson,
        fulfillmentDate: sale.fulfillmentDate,
        fulfillmentMethod: sale.fulfillmentMethod,
        urgency: "",
        requirement: piece.description || "",
        items: [{ id: piece.id, productCode: "", description: piece.description || "", quantity: 1 }],
        photos: (productionPhotos ?? existingOrder?.photos ?? []).map((photo) => ({ ...photo })),
        status: "new",
        createdBy,
        createdAt,
        updatedAt: createdAt,
      };
      recordProductionOrderStatus(order, "new", createdAt);
      orders.push(order);
    }
    return pieces;
  });
  workspace.productionOrders = orders.concat(workspace.productionOrders);
  return orders;
}

function sendProductionOrder() {
  if (!hasPermission("production") && !hasPermission("sale")) return;
  const existingOrder = editingProductionOrderId ? state.productionOrders.find((item) => item.id === editingProductionOrderId) : null;
  const voucherNumber = (els.productionOrderVoucher.value || els.saleForm.voucherNumber.value).trim();
  const requirement = els.productionOrderRequirement.value.trim() || currentSaleNote;
  const items = existingOrder ? existingOrder.items || [] : productionOrderItemsFromSale();
  if (!voucherNumber) {
    els.productionComposeStatus.textContent = "Voucher Number ထည့်ပြီးမှ order တင်ပါ";
    els.productionOrderVoucher.focus();
    return;
  }
  if (!items.length && !requirement) {
    els.productionComposeStatus.textContent = "Item သို့မဟုတ် customer requirement ထည့်ပါ";
    return;
  }

  const newOrderId = existingOrder?.id || uid("prod");
  const newOrderCreatedAt = existingOrder?.createdAt || new Date().toISOString();
  const order = existingOrder || {
    id: newOrderId,
    jobNumber: productionJobNumber({ id: newOrderId, createdAt: newOrderCreatedAt }),
    voucherNumber,
    sourceSaleId: editingSaleId || "",
    sourceSaleItemId: items.length === 1 ? items[0].id || "" : "",
    orderDate: today,
    status: "new",
    createdBy: currentStaff()?.name || "",
    createdAt: newOrderCreatedAt,
  };

  Object.assign(order, {
    voucherNumber,
    saleDate: existingOrder?.saleDate || els.saleForm.saleDate.value || today,
    salePerson: existingOrder?.salePerson || els.saleForm.salePerson.value || currentStaff()?.name || "",
    fulfillmentDate: els.productionOrderDate.value || els.fulfillmentDate.value || els.saleForm.saleDate.value || today,
    fulfillmentMethod: existingOrder?.fulfillmentMethod || els.fulfillmentMethod.value || defaultFulfillmentMethod,
    urgency: els.productionOrderUrgency.value.trim(),
    requirement,
    items,
    photos: productionPhotoDraft.map((photo) => ({ ...photo })),
    updatedAt: new Date().toISOString(),
  });

  if (!existingOrder) {
    recordProductionOrderStatus(order, "new", newOrderCreatedAt);
    state.productionOrders.unshift(order);
  }
  saveState();
  clearProductionCompose();
  els.productionComposeStatus.textContent = `${productionJobNumber(order)} · ${order.voucherNumber} ${existingOrder ? "ပြင်ပြီး" : "Production ထဲပို့ပြီး"}`;
  if (!existingOrder) notifyProductionOrder(order);
  renderAll();
}

function productionOrderBatchKey(order) {
  return order.sourceSaleId && order.productionBatchId
    ? JSON.stringify([order.sourceSaleId, order.productionBatchId]) : "";
}

function productionOrderBatches(orders) {
  const batches = new Map();
  for (const order of orders) {
    const key = productionOrderBatchKey(order) || order.id;
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key).push(order);
  }
  return batches;
}

function renderProductionOrders() {
  if (!els.productionOrderList) return;
  const date = yangonCalendarDate();
  const keyword = els.productionOrderSearch.value.trim().toLowerCase();
  const selectedDate = els.productionOrderDateFilter.value;
  const scope = els.productionOrderFilters.querySelector('[aria-pressed="true"]').dataset.productionFilter;
  const counts = productionOrderCounts(date);
  els.productionOrderFilters.querySelectorAll("[data-production-filter]").forEach((button) => {
    button.querySelector("strong").textContent = counts[button.dataset.productionFilter];
  });
  renderNavBadges();

  const openBatches = new Set([...els.productionOrderList.querySelectorAll("details[data-production-batch][open]")]
    .map((details) => details.dataset.productionBatch));
  const grouped = { overdue: [], today: [], upcoming: [], undated: [], done: [] };
  for (const [key, orders] of productionOrderBatches(state.productionOrders)) {
    const order = orders.find((entry) => {
      const group = productionDueGroup(entry, date);
      return (scope === "open" ? group !== "done" : group === scope) &&
        (!selectedDate || productionDueDate(entry) === selectedDate);
    });
    if (!order) continue;
    const group = productionDueGroup(order, date);
    const matches = !keyword || orders.some((entry) => {
      const itemText = (entry.items || []).map((item) => `${item.productCode || ""} ${item.description || ""}`).join(" ");
      const text = [productionJobNumber(entry), entry.voucherNumber, entry.requirement, entry.salePerson, entry.createdBy,
        productionOrderUrgencyLabel(entry.urgency), entry.assignedProductCode, itemText].join(" ").toLowerCase();
      return text.includes(keyword);
    });
    if (matches) grouped[group].push({ order, orders, key });
  }

  const titles = { overdue: "ရက်ကျော်", today: "ဒီနေ့", upcoming: "နောက်ရက်", undated: "ရက်မသတ်မှတ်ရသေး", done: "ပြီးပြီ" };
  const sections = Object.entries(grouped).filter(([, cards]) => cards.length).map(([group, cards]) => {
    cards.sort(({ order: a }, { order: b }) => {
      if (group === "done") return byDateDesc(a, b, "updatedAt");
      return productionDueDate(a).localeCompare(productionDueDate(b)) ||
        Number(isProductionOrderUrgent(b)) - Number(isProductionOrderUrgent(a)) ||
        String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
    });
    return `<section class="production-column" data-due-group="${group}">
      <div class="production-column-head"><h3>${titles[group]}</h3><span>${cards.length}</span></div>
      <div class="production-column-list">${cards.map(({ order, orders, key }) => orders.length > 1
        ? productionBatchCardHtml(order, orders, group, key, openBatches.has(key))
        : productionOrderCardHtml(order, group)).join("")}</div>
    </section>`;
  });
  els.productionOrderList.innerHTML = sections.join("") || '<div class="empty compact-empty">ကိုက်ညီတဲ့ Production Order မရှိပါ</div>';
}

function productionBatchCardHtml(order, orders, dueGroup, key, open) {
  const title = order.items?.[0]?.description || order.requirement || "Production Order";
  const dueDate = productionDueDate(order);
  const newCount = orders.filter((entry) => productionOrderColumn(entry.status) === "order").length;
  const readyCount = orders.filter((entry) => entry.status === "ready_for_code").length;
  const canMarkReady = orders.every((entry) => ["making", "accepted", "ready_for_code"].includes(entry.status));
  const orderId = escapeHtml(order.id);
  let action = "";
  if (dueGroup !== "done" && newCount) {
    action = `<button class="button primary tiny-button" type="button" data-accept-production-batch="${orderId}">${newCount} စည်း${newCount === orders.length ? "လုံး" : ""} လက်ခံမယ်</button>`;
  } else if (readyCount === orders.length) {
    action = `<button class="button primary tiny-button" type="button" data-production-batch-sku="${orderId}">SKU code ချိတ်မယ်</button>`;
  } else if (canMarkReady) {
    action = `<button class="button primary tiny-button" type="button" data-ready-production-batch="${orderId}">အားလုံး Code အသင့်</button>`;
  }
  return `
    <article class="production-order-card" data-due-group="${dueGroup}">
      <div class="production-order-main">
        <div class="production-order-copy">
          <strong>${escapeHtml(title)}</strong> <span class="production-row-status">Qty ${orders.length}</span>
          <div class="production-order-meta">
            ${voucherPopupButtonByNumber(order.voucherNumber)}
            <span class="production-due-date" data-due-group="${dueGroup}">${dueDate ? `<time datetime="${escapeHtml(dueDate)}">${escapeHtml(dueDate)}</time>` : "ရက်မသတ်မှတ်ရသေး"}</span>
          </div>
        </div>
        ${action ? `<div class="production-row-action">${action}</div>` : ""}
      </div>
      <details class="production-order-details" data-production-batch="${escapeHtml(key)}"${open ? " open" : ""}>
        <summary>အသေးစိတ်</summary>
        <div class="production-order-detail-body">
          ${orders.map((entry) => productionOrderCardHtml(entry, dueGroup, true)).join("")}
        </div>
      </details>
    </article>
  `;
}

function productionOrderCardHtml(order, dueGroup, batchMember = false) {
  const urgency = productionOrderUrgencyLabel(order.urgency);
  const dueDate = productionDueDate(order);
  const itemDescriptions = (order.items || []).map((item) => String(item.description || "").trim()).filter(Boolean);
  const items = (order.items || [])
    .map((item) => `<li>${item.productCode ? `<b>${escapeHtml(item.productCode)}</b> · ` : ""}${escapeHtml(item.description || "-")}${Number(item.quantity) > 1 ? ` × ${escapeHtml(item.quantity)}` : ""}</li>`)
    .join("");
  const requirement = String(order.requirement || "").trim();
  const normalizedDescription = (value) => String(value || "").toLowerCase().replace(/[\s•\-–—.,၊။]+/g, "").trim();
  const normalizedRequirement = normalizedDescription(requirement);
  const requirementDuplicatesItem = normalizedRequirement && itemDescriptions.some((description) => normalizedDescription(description) === normalizedRequirement);
  const requirementHtml = requirement && !requirementDuplicatesItem ? `<p>${escapeHtml(requirement)}</p>` : "";
  const photos = (order.photos || [])
    .map((photo, index) => `<button class="order-photo-button" type="button" data-view-production-photo="${escapeHtml(order.id)}|${index}" aria-label="${escapeHtml(photo.name || "Reference photo")} အကြီးချဲ့ကြည့်ရန်"><img src="${photo.dataUrl}" alt="${escapeHtml(photo.name || "Order photo")}" loading="lazy" /></button>`)
    .join("");
  const column = productionOrderColumn(order.status);
  const readyForCode = order.status === "ready_for_code";
  const linkTarget = readyForCode ? productionOrderLinkTarget(order) : null;
  const canMarkDone = canCompleteProductionOrderManually(order, linkTarget);
  const primaryAction =
    canMarkDone
      ? `<button class="button secondary tiny-button" type="button" data-production-status="${order.id}|done">ပြီးပြီ မှတ်မယ်</button>`
      : column === "order"
      ? `<button class="button primary tiny-button" type="button" data-production-status="${order.id}|making">လက်ခံမယ်</button>`
        : ["accepted", "making"].includes(order.status)
          ? `<button class="button primary tiny-button" type="button" data-production-status="${order.id}|ready_for_code">Code အသင့်</button>`
          : linkTarget
            ? `<button class="button primary tiny-button" type="button" data-production-open-stock="${escapeHtml(order.id)}">Code ထုတ်မယ်</button>`
            : `<span class="production-row-status">${readyForCode ? "Voucher စစ်ရန်" : "ပြီးပြီ"}</span>`;
  const secondaryActions = `
    ${readyForCode || column === "done"
      ? `<button class="button secondary tiny-button" type="button" data-production-status="${order.id}|making">${readyForCode ? "လုပ်နေဆဲသို့ ပြန်ထားမယ်" : "ပြန်ဖွင့်မယ်"}</button>`
      : ""}
    ${
      hasPermission("sale")
        ? `<button class="button secondary tiny-button" type="button" data-edit-production-order="${order.id}">Edit</button>
           <button class="icon-button danger" type="button" data-delete-production-order="${order.id}" title="Delete order">${lucideMarkup("trash-2")}</button>`
        : ""
    }
  `;

  if (batchMember) {
    const code = order.assignedProductCode || order.items?.[0]?.productCode;
    return `<div class="production-batch-member">
      <div class="production-order-main">
        <div class="production-order-copy">
          <small class="production-job-number">${escapeHtml(productionJobNumber(order))}</small>
          <p>${escapeHtml(productionOrderStatusLabel(order.status))} · ${code ? `<strong>${escapeHtml(code)}</strong>` : "Code မထုတ်ရသေးပါ"}</p>
        </div>
        <div class="production-row-action">${primaryAction}</div>
      </div>
      ${requirementHtml}
      ${photos ? `<div class="order-photo-grid">${photos}</div>` : ""}
      ${secondaryActions.trim() ? `<div class="row-actions">${secondaryActions}</div>` : ""}
    </div>`;
  }

  return `
    <article class="production-order-card" data-due-group="${dueGroup}">
      <div class="production-order-main">
        <div class="production-order-copy">
          ${items ? `<ul>${items}</ul>` : requirementHtml || `<p>ပစ္စည်းအကြောင်းအရာ မရှိပါ</p>`}
          <div class="production-order-meta">
            ${voucherPopupButtonByNumber(order.voucherNumber)}
            <span class="production-due-date" data-due-group="${dueGroup}">${dueDate ? `<time datetime="${escapeHtml(dueDate)}">${escapeHtml(dueDate)}</time>` : "ရက်မသတ်မှတ်ရသေး"}</span>
            ${urgency ? `<span class="production-urgency-badge">${escapeHtml(urgency)}</span>` : ""}
          </div>
        </div>
        <div class="production-row-action">${primaryAction}</div>
      </div>
      <details class="production-order-details">
        <summary>အသေးစိတ်${photos ? ` · ပုံ ${order.photos.length}` : ""}${items && requirementHtml ? " · မှတ်ချက်" : ""}</summary>
        <div class="production-order-detail-body">
          <small class="production-job-number">${escapeHtml(productionJobNumber(order))}</small>
          ${items ? requirementHtml : ""}
          ${photos ? `<div class="order-photo-grid">${photos}</div>` : ""}
          ${readyForCode && !linkTarget && !canMarkDone ? '<p>ချိတ်ဆက်ထားတဲ့ Code Pending Item ကို Voucher မှာ ပြန်စစ်ပါ</p>' : ""}
          ${secondaryActions.trim() ? `<div class="row-actions">${secondaryActions}</div>` : ""}
        </div>
      </details>
    </article>
  `;
}

function recordProductionOrderStatus(order, status, at = new Date().toISOString()) {
  const history = Array.isArray(order.statusHistory) ? order.statusHistory : [];
  if (history.length && order.status === status) return;
  const field = { new: "orderedAt", accepted: "makingStartedAt", making: "makingStartedAt", ready_for_code: "readyForCodeAt", done: "completedAt" }[status];
  if (field && !order[field]) order[field] = at;
  order.statusHistory = [...history, {
    from: history.length || order.status !== status ? order.status || null : null,
    to: status,
    at,
    staffId: currentStaff()?.id || "",
    staffName: currentStaff()?.name || "",
  }];
  order.status = status;
  order.updatedAt = at;
}

function markProductionOrderCodeLinked(order, sale, item, at) {
  recordProductionOrderStatus(order, "done", at);
  Object.assign(order, {
    assignedProductCode: item.productCode,
    linkedSaleId: sale.id,
    linkedSaleItemId: item.id,
    codeAssignedAt: at,
    codeAssignedBy: currentStaff()?.name || "Production",
  });
}

function completeVoucherOrdersFromStock(sale, stockRows, orders) {
  if (!productionOrdersEnabled) return;
  const inventory = new Map(stockRows.map((stock) => [stock.id, stock]));
  const voucherNumber = String(sale.voucherNumber || "").trim().toLowerCase();
  for (const item of sale.items || []) {
    const stock = inventory.get(item.stockId);
    const soldStock = item.type === "stock" && stock?.status === "sold" && stock.saleId === sale.id;
    const soldSku = item.type === "sku_stock" && stock?.itemType === "sku";
    if (!item.id || !item.productCode || stock?.productCode !== item.productCode || !isShopInventoryItem(stock) ||
        !(soldStock || soldSku)) continue;
    const matches = orders.filter((order) => {
      if (order.sourceSaleId && order.sourceSaleId !== sale.id) return false;
      if (order.linkedSaleId && order.linkedSaleId !== sale.id) return false;
      if (order.linkedSaleItemId && order.linkedSaleItemId !== item.id) return false;
      if (order.sourceSaleItemId === item.id && order.sourceSaleId === sale.id) return true;
      return order.linkedSaleId === sale.id && order.linkedSaleItemId === item.id ||
        (order.sourceSaleItemId === item.id && voucherNumber &&
          String(order.voucherNumber || "").trim().toLowerCase() === voucherNumber);
    });
    if (matches.length !== 1) continue;
    const [order] = matches;
    if (order.status === "done" || (order.assignedProductCode && order.assignedProductCode !== item.productCode)) continue;
    markProductionOrderCodeLinked(order, sale, item, sale.updatedAt);
  }
}

function updateProductionOrderStatus(id, status) {
  const order = state.productionOrders.find((item) => item.id === id);
  if (!order) return;
  if (status === "done") {
    if (!canCompleteProductionOrderManually(order, productionOrderLinkTarget(order))) return;
    if (!confirm(`${productionJobNumber(order)} · ${order.voucherNumber} ကို ပြီးပြီလို့ မှတ်မလား?`)) return;
  }
  recordProductionOrderStatus(order, status);
  saveState();
  renderProductionOrders();
  renderHome();
}

function updateProductionBatchStatus(orderId, status) {
  if (!hasPermission("production") && !hasPermission("sale")) return;
  const order = state.productionOrders.find((entry) => entry.id === orderId);
  const key = order && productionOrderBatchKey(order);
  if (!key) return;
  const orders = state.productionOrders.filter((entry) => productionOrderBatchKey(entry) === key);
  const making = (entry) => ["making", "accepted"].includes(entry.status);
  if (status === "ready_for_code" && !orders.every((entry) => making(entry) || entry.status === status)) return;
  const pending = orders.filter(status === "making"
    ? (entry) => productionOrderColumn(entry.status) === "order" : making);
  if (!pending.length) return;
  const acceptedAt = new Date().toISOString();
  pending.forEach((entry) => recordProductionOrderStatus(entry, status, acceptedAt));
  saveState();
  renderProductionOrders();
  renderHome();
}

function canCompleteUnlinkedProductionOrder(order, linkTarget) {
  return order.status === "ready_for_code" && !linkTarget &&
    !order.sourceSaleId && !order.sourceSaleItemId && !order.linkedSaleId && !order.linkedSaleItemId;
}

function canCompleteProductionOrderManually(order, linkTarget) {
  if (order.status === "done") return false;
  if (canCompleteUnlinkedProductionOrder(order, linkTarget)) return true;
  if (!order.linkedSaleId || !order.linkedSaleItemId || !order.assignedProductCode) return false;
  const sale = state.sales.find((item) => item.id === order.linkedSaleId);
  return Boolean(sale?.items?.some((item) =>
    item.id === order.linkedSaleItemId && item.productCode === order.assignedProductCode
  ));
}

function productionOrderLinkTarget(order) {
  const normalizedVoucher = String(order?.voucherNumber || "").trim().toLowerCase();
  const sale =
    (order?.linkedSaleId && state.sales.find((entry) => entry.id === order.linkedSaleId)) ||
    (order?.sourceSaleId && state.sales.find((entry) => entry.id === order.sourceSaleId)) ||
    state.sales.find((entry) => String(entry.voucherNumber || "").trim().toLowerCase() === normalizedVoucher);
  if (!sale) return null;
  const pendingItems = pendingCodeItemsForSale(sale);
  if (order.linkedSaleItemId) {
    const item = pendingItems.find((entry) => entry.id === order.linkedSaleItemId);
    return item ? { sale, item } : null;
  }
  const orderItemIds = new Set((order.items || []).map((item) => item.id).filter(Boolean));
  const directMatch = pendingItems.find((item) => item.id === order.sourceSaleItemId || orderItemIds.has(item.id));
  if (directMatch) return { sale, item: directMatch };
  if (order.sourceSaleItemId) return null;
  return pendingItems.length === 1 ? { sale, item: pendingItems[0] } : null;
}

async function startProductionCodeEntry(orderId) {
  if (!hasPermission("production") && !hasPermission("sale")) return;
  const order = state.productionOrders.find((item) => item.id === orderId);
  if (!order || order.status !== "ready_for_code") return;
  const target = productionOrderLinkTarget(order);
  if (!target) {
    alert("ချိတ်ဆက်ထားတဲ့ Code Pending Item မတွေ့ပါ။ Voucher ကို ပြန်စစ်ပါ");
    return;
  }
  const quantity = Math.max(1, Number(target.item.quantity || 1));
  if (quantity !== 1) {
    alert("Code တစ်ခုကို ပန်းစည်းတစ်ခုနဲ့သာချိတ်နိုင်ပါတယ်။ Voucher item ကို တစ်ခုချင်းခွဲပြီး Production တင်ပါ");
    return;
  }

  linkingProductionOrderId = order.id;
  editingStockId = "";
  els.stockForm.reset();
  els.stockMode.value = "floral";
  els.stockForm.productionDate.value = today;
  els.stockForm.inventoryLocation.value = "shop";
  const voucherDescription = String(target.item.description || "").trim();
  const requirement = String(order.requirement || "").trim();
  const orderDescription = voucherDescription || requirement;
  els.stockForm.description.value = orderDescription || "Custom Production Order";
  els.stockForm.salePrice.value = Number(target.item.unitPrice ?? target.item.price ?? 0) || "";
  stockPhotoDraft = null;
  els.stockPhotoInput.value = "";
  renderDropdowns("stock");
  const preferredCategory = String(target.item.category || "");
  if (state.categories.some((category) => category.name === preferredCategory)) {
    els.stockCategory.value = preferredCategory;
  }
  renderSubcategories();
  forceAutoProductCode();
  const staffName = currentStaff()?.name || "";
  els.stockForm.florist.value = stockFloristNames.includes(staffName) ? staffName : stockFloristNames[0] || "";
  renderStockEntryMode();

  els.productionCodeEntryBanner.hidden = false;
  els.productionCodeEntryTitle.textContent = `${productionJobNumber(order)} · ${target.sale.voucherNumber}`;
  els.productionCodeEntryDescription.textContent = orderDescription || "Voucher မှာ Description မထည့်ထားပါ";
  const hasSeparateRequirement = Boolean(requirement) && requirement.toLowerCase() !== orderDescription.toLowerCase();
  els.productionCodeEntryRequirement.hidden = !hasSeparateRequirement;
  els.productionCodeEntryRequirement.textContent = hasSeparateRequirement ? `မှတ်ချက် · ${requirement}` : "";
  els.productionCodeEntryMessage.textContent = "Stock သိမ်းပြီးတာနဲ့ Code ကို Voucher နဲ့ ချိတ်ပေးမယ်။";
  els.stockStatus.textContent = "Production order အတွက် Stock form ဖြည့်နေသည်";
  renderStockPhotoDraft();
  goToView("stock");

  const referencePhoto = (order.photos || []).find((photo) => photo?.dataUrl);
  if (referencePhoto) {
    try {
      els.stockStatus.textContent = "Order reference photo ကို Stock photo အဖြစ်ပြင်ဆင်နေသည်…";
      const response = await fetch(referencePhoto.dataUrl);
      stockPhotoDraft = await readStockPhotoFile(await response.blob());
      renderStockPhotoDraft();
      els.stockStatus.textContent = "Order ပုံကို ကြိုဖြည့်ပြီးပါပြီ";
    } catch (error) {
      els.stockStatus.textContent = "Order ပုံကို ကြိုမဖြည့်နိုင်ပါ။ Stock photo ကိုရွေးပေးပါ";
    }
  }
  els.productionCodeEntryBanner.scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelProductionCodeEntry({ resetForm = true } = {}) {
  linkingProductionOrderId = "";
  if (productionBatchStock) els.stockForm.salePrice.closest("label").hidden = false;
  productionBatchStock = null;
  els.stockModeSwitch.hidden = false;
  els.stockForm.quantity.readOnly = false;
  els.stockForm.unitCost.required = false;
  els.stockForm.inventoryLocation.disabled = false;
  els.productionCodeEntryBanner.hidden = true;
  els.productionCodeEntryTitle.textContent = "Production Order အတွက် Code ထုတ်နေသည်";
  els.productionCodeEntryDescription.textContent = "";
  els.productionCodeEntryRequirement.textContent = "";
  els.productionCodeEntryRequirement.hidden = true;
  els.productionCodeEntryMessage.textContent = "";
  if (!resetForm) return;
  stockPhotoDraft = null;
  els.stockPhotoInput.value = "";
  els.stockForm.reset();
  els.stockMode.value = "floral";
  els.stockForm.productionDate.value = today;
  renderDropdowns();
  renderStockEntryMode();
  renderStockPhotoDraft();
  els.stockStatus.textContent = "Production order ချိတ်ဆက်မှု ပယ်ဖျက်ပြီး";
}

function completeProductionCodeLink(stockItem) {
  if (!linkingProductionOrderId) return null;
  const order = state.productionOrders.find((item) => item.id === linkingProductionOrderId);
  const target = productionOrderLinkTarget(order);
  if (!order || order.status !== "ready_for_code" || !target) return null;
  const linkedAt = new Date().toISOString();
  const unitCost = saleStockUnitCost(stockItem);
  const quantity = Math.max(1, Number(target.item.quantity || 1));

  Object.assign(stockItem, {
    status: "sold",
    quantityAvailable: 0,
    saleId: target.sale.id,
    soldAt: target.sale.saleDate || today,
    sourceProductionOrderId: order.id,
    updatedAt: linkedAt,
  });
  Object.assign(target.item, {
    type: "stock",
    stockId: stockItem.id,
    productCode: stockItem.productCode,
    ...(stockItem.moneyBouquet || stockItem.flowerBouquet || stockItem.giftProduct || stockItem.bouquetAddOns?.length ? { description: stockItem.description } : {}),
    unitCost,
    cost: unitCost * quantity,
    pendingBouquetCash: 0,
    costSource: "production-job",
    requiresCode: true,
  });
  recalculateSaleProductionCost(target.sale);
  target.sale.updatedAt = linkedAt;
  markProductionOrderCodeLinked(order, target.sale, target.item, linkedAt);
  linkingProductionOrderId = "";
  els.productionCodeEntryBanner.hidden = true;
  return { order, sale: target.sale, item: target.item };
}

function editProductionOrder(id) {
  if (!hasPermission("sale")) return;
  const order = state.productionOrders.find((item) => item.id === id);
  if (!order) return;
  editingProductionOrderId = id;
  productionPhotoDraft = (order.photos || []).map((photo) => ({ ...photo }));
  els.productionOrderVoucher.value = order.voucherNumber || "";
  els.productionOrderUrgency.value = productionOrderUrgencyLabel(order.urgency);
  els.productionOrderDate.value = order.fulfillmentDate || order.orderDate || today;
  els.productionOrderRequirement.value = order.requirement || "";
  els.productionOrderPhotos.value = "";
  els.sendProductionOrderButton.textContent = "Order ပြင်မယ်";
  els.cancelProductionEditButton.hidden = false;
  els.productionComposeStatus.textContent = `${order.voucherNumber || "Order"} ပြင်နေသည်`;
  renderProductionPhotoPreview();
  activeHomeGroup = "";
  renderHome();
  goToView("home");
  document.querySelector("#saleHomeProductionOrder")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteProductionOrder(id) {
  if (!hasPermission("sale")) return;
  const order = state.productionOrders.find((item) => item.id === id);
  if (!order) return;
  const ok = confirm(`${order.voucherNumber || "Order"} ကိုဖျက်မည်။ သေချာပါသလား?`);
  if (!ok) return;
  state.productionOrders = state.productionOrders.filter((item) => item.id !== id);
  if (editingProductionOrderId === id) clearProductionCompose();
  saveState();
  els.productionComposeStatus.textContent = `${order.voucherNumber || "Order"} ဖျက်ပြီး`;
  renderProductionOrders();
  renderHome();
}

function soldByForStock(stockId) {
  const sale = saleForStock(stockId);
  return sale?.salePerson || "-";
}

function saleForStock(stockId) {
  const stockItem = state.stock.find((item) => item.id === stockId);
  if (stockItem?.saleId) {
    const sale = state.sales.find((entry) => entry.id === stockItem.saleId);
    if (sale) return sale;
  }
  return state.sales.find((entry) => entry.items?.some((item) => item.stockId === stockId));
}

function voucherForStock(stockId) {
  const sale = saleForStock(stockId);
  return sale
    ? {
        id: sale.id,
        voucherNumber: sale.voucherNumber || "-",
      }
    : null;
}

function salePaid(sale) {
  return (sale.payments || []).reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
}

function salePaymentsForDate(sale, paymentDate = "") {
  const payments = sale.payments || [];
  return paymentDate ? payments.filter((payment) => payment.paymentDate === paymentDate) : payments;
}

function salePaidForDate(sale, paymentDate = "") {
  return salePaymentsForDate(sale, paymentDate).reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
}

function paymentBreakdownText(sale, paymentDate = "") {
  const grouped = salePaymentsForDate(sale, paymentDate).reduce((map, payment) => {
    const type = payment.paymentType || sale.paymentType || "Cash";
    map[type] = (map[type] || 0) + Number(payment.amount || 0);
    return map;
  }, {});
  const entries = Object.entries(grouped).filter(([, amount]) => Number(amount || 0) > 0);
  return entries.length ? entries.map(([type, amount]) => `${escapeHtml(type)} ${money(amount)}`).join(" • ") : "Payment မရှိသေးပါ";
}

function expensePaidBy(expense) {
  return expense.paidBy || expense.paymentType || "Cash";
}

function expenseTotalsByPayment(expenses) {
  return expenses.reduce((map, expense) => {
    const type = expensePaidBy(expense);
    map[type] = (map[type] || 0) + Number(expense.amount || 0);
    return map;
  }, {});
}

function expenseTotalsByCategory(expenses) {
  return expenses.reduce((map, expense) => {
    const category = expenseCategoryName(expense.category);
    map[category] = (map[category] || 0) + Number(expense.amount || 0);
    return map;
  }, {});
}

function saleOutstanding(sale) {
  return Number(sale.totalPrice || 0) - salePaid(sale);
}

function saleBalance(sale) {
  return Math.max(0, saleOutstanding(sale));
}

function allPayments(matches = null) {
  const payments = [];
  for (const sale of state.sales) {
    for (const payment of sale.payments || []) {
      if (!matches || matches(payment)) {
        payments.push({ ...payment, saleId: sale.id, voucherNumber: sale.voucherNumber, salePerson: sale.salePerson });
      }
    }
  }
  return payments;
}

function periodPayments() {
  return allPayments((payment) => isInPeriod(payment.paymentDate));
}

function paidSaleIdsForPayments(payments) {
  return new Set(payments.map((payment) => payment.saleId));
}

function firstPaymentDate(sale) {
  let first;
  for (const payment of sale.payments || []) {
    if (Number(payment.amount || 0) > 0 && (!first ||
        String(payment.paymentDate || "").localeCompare(String(first.paymentDate || "")) < 0)) {
      first = payment;
    }
  }
  return first?.paymentDate;
}

function saleCostDate(sale) {
  return firstPaymentDate(sale) || "";
}

function saleItemCost(item, stockItems = state.stock, lookup = null) {
  const stockItem = lookup
    ? (item?.stockId && lookup.firstById.get(item.stockId)) || lookup.firstByCode.get(normalizeCode(item?.productCode))
    :
    (item?.stockId && (stockItems || []).find((stock) => stock.id === item.stockId)) ||
    (stockItems || []).find((stock) => normalizeCode(stock.productCode) === normalizeCode(item?.productCode));
  const quantity = Math.max(1, Number(item?.quantity || 1));
  return resolvedSaleItemCostState(item, stockItem).unitCost * quantity;
}

function saleProductionCost(sale) {
  return (sale.items || []).reduce((sum, item) => sum + saleItemCost(item), 0);
}

function saleProductCodeBouquetCount(sale, stockLookup = buildStockCostLookup(state.stock)) {
  return (sale.items || []).reduce((count, item) => {
    if (!normalizeCode(item.productCode) || item.type === "sku_stock") return count;
    const stockItem =
      (item.stockId && stockLookup.firstById.get(item.stockId)) ||
      stockLookup.firstByCode.get(normalizeCode(item.productCode));
    if (stockItem?.itemType === "sku") return count;
    return count + Math.max(1, Number(item.quantity || 1));
  }, 0);
}

function voucherCostPayable(sale) {
  return (sale.fulfillmentStatus || "pending") === "delivered" ? 0 : saleProductionCost(sale);
}

function recalculateSaleProductionCost(sale) {
  sale.productionCost = (sale.items || []).reduce((sum, item) => sum + saleItemCost(item), 0);
}

function syncSaleCostsForStock(stockId) {
  const stockItem = state.stock.find((item) => item.id === stockId);
  if (!stockItem) return;

  state.sales.forEach((sale) => {
    let changed = false;
    (sale.items || []).forEach((item) => {
      if (item.stockId !== stockId) return;
      const resolvedCost = resolvedSaleItemCostState(item, stockItem);
      item.unitCost = resolvedCost.unitCost;
      item.cost = resolvedCost.unitCost * Math.max(1, Number(item.quantity || 1));
      item.pendingBouquetCash = resolvedCost.pendingBouquetCash;
      item.costSource = resolvedCost.costSource;
      changed = true;
    });
    if (changed) recalculateSaleProductionCost(sale);
  });
}

function soldItemCostForSales(sales) {
  return sales.reduce((sum, sale) => {
    if (!firstPaymentDate(sale)) return sum;
    return sum + saleProductionCost(sale);
  }, 0);
}

function cashBouquetValueForSales(sales) {
  const saleIds = new Set(sales.map((sale) => sale.id));
  const stockIds = new Set(sales.flatMap((sale) => (sale.items || []).map((item) => item.stockId).filter(Boolean)));
  return state.stock
    .filter(
      (item) =>
        Number(item.cashValue || 0) > 0 &&
        normalizeDateValue(item.productionDate) >= CASH_FLOAT_START_DATE &&
        (stockIds.has(item.id) || saleIds.has(item.saleId))
    )
    .reduce((sum, item) => sum + Number(item.cashValue || 0), 0);
}

function cashBouquetValueInCurrentPeriod() {
  return cashBouquetValueForSales(state.sales.filter((sale) => isInPeriod(saleCostDate(sale))));
}

function paymentTotal(payments) {
  return payments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
}

function releaseSaleStock(sale, stockRows = state.stock) {
  const changedAt = new Date().toISOString();
  (sale.items || []).forEach((item) => {
    const stockItem = stockRows.find((stock) => stock.id === item.stockId);
    if (!stockItem) return;
    if (item.type === "sku_stock") {
      if (isCashInventoryItem(stockItem)) {
        stockItem.quantityAvailable = 0;
        stockItem.quantityTotal = 0;
        stockItem.status = "available";
        return;
      }
      stockItem.quantityAvailable = Number(stockItem.quantityAvailable || 0) + Math.max(1, Number(item.quantity || 1));
      stockItem.status = stockItem.quantityAvailable > 0 ? "available" : "sold";
      stockItem.updatedAt = changedAt;
      return;
    }
    if (item.type !== "stock") return;
    if (stockItem.saleId === sale.id) {
      stockItem.status = "available";
      stockItem.quantityAvailable = 1;
      delete stockItem.saleId;
      delete stockItem.soldAt;
      stockItem.updatedAt = changedAt;
    }
  });
}

function applySaleStock(sale, stockRows = state.stock) {
  const changedAt = new Date().toISOString();
  (sale.items || []).forEach((item) => {
    const stockItem = stockRows.find((stock) => stock.id === item.stockId);
    if (!stockItem) return;
    if (item.moveToShopOnSale && !isShopInventoryItem(stockItem)) {
      stockItem.inventoryLocation = "shop";
      stockItem.movedToShopAt = new Date().toISOString();
      stockItem.movedToShopByVoucher = sale.voucherNumber || sale.id;
    }
    if (item.type === "sku_stock") {
      if (isCashInventoryItem(stockItem)) {
        stockItem.quantityAvailable = 0;
        stockItem.quantityTotal = 0;
        stockItem.status = "available";
        return;
      }
      stockItem.quantityAvailable = Math.max(0, Number(stockItem.quantityAvailable || 0) - Math.max(1, Number(item.quantity || 1)));
      stockItem.status = stockItem.quantityAvailable > 0 ? "available" : "sold";
      stockItem.updatedAt = changedAt;
      return;
    }
    if (item.type === "stock") {
      stockItem.status = "sold";
      stockItem.quantityAvailable = 0;
      stockItem.saleId = sale.id;
      stockItem.soldAt = sale.saleDate;
      stockItem.updatedAt = changedAt;
    }
  });
}

function moveStockInventory(id) {
  if (!hasPermission("stock")) return;
  const item = state.stock.find((stockItem) => stockItem.id === id);
  if (!item || item.status !== "available") return;
  const previousLocation = item.inventoryLocation === "pending" ? "pending" : "shop";
  item.inventoryLocation = previousLocation === "pending" ? "shop" : "pending";
  item.updatedAt = new Date().toISOString();
  saveState();
  renderAll();
  showActionNotice({
    type: "success",
    eyebrow: "Inventory Move",
    title: `${item.productCode} နေရာရွှေ့ပြီးပါပြီ`,
    message: `${inventoryLocationLabel(previousLocation)} မှ ${inventoryLocationLabel(item.inventoryLocation)} သို့ ရွှေ့ပြီးပါပြီ။`,
    details: [item.description || "Description မရှိပါ", `လက်ရှိနေရာ: ${inventoryLocationLabel(item.inventoryLocation)}`],
  });
}

function toggleStockReservation(id) {
  if (!hasPermission("stock")) return;
  const item = state.stock.find((stockItem) => stockItem.id === id);
  if (
    !item ||
    item.itemType === "sku" ||
    !isShopInventoryItem(item) ||
    !["available", "reserved"].includes(item.status)
  ) return;

  const isReserving = item.status === "available";
  item.status = isReserving ? "reserved" : "available";
  item.updatedAt = new Date().toISOString();
  if (isReserving) {
    item.reservedAt = item.updatedAt;
    item.reservedBy = currentStaff()?.name || "Staff";
  } else {
    item.reservedAt = "";
    item.reservedBy = "";
  }
  saveState();
  renderAll();
  showActionNotice({
    type: "success",
    eyebrow: "Customer Catalog",
    title: isReserving ? `${item.productCode} Reserved လုပ်ပြီးပါပြီ` : `${item.productCode} Available ပြန်ထားပြီးပါပြီ`,
    message: isReserving
      ? "Customer catalog မှာ ဒီပန်းစည်း မပေါ်တော့ပါ။"
      : "Customer catalog မှာ ဒီပန်းစည်း ပြန်ပေါ်လာပါမယ်။",
    details: [item.description || "Description မရှိပါ"],
  });
}

let selectedStockAuditId = localStorage.getItem(STOCK_AUDIT_SELECTION_KEY) || "";
const pendingAuditSplitEnabled = false;

function stockAuditExpected(stock, location) {
  return stock.filter((item) => !isCashInventoryItem(item)
    && (item.inventoryLocation === "pending" ? "pending" : "shop") === location
    && (item.itemType === "sku" ? Number(item.quantityAvailable || 0) > 0 : item.status !== "sold"))
    .map((item) => ({ stockId: item.id, productCode: item.productCode, description: item.description || "", paperColor: item.paperColor || "", itemType: item.itemType || "floral", quantity: item.itemType === "sku" ? Number(item.quantityAvailable) : 1 }));
}

function addLiveStockToAudit(audit, stock, code) {
  const normalized = normalizeCode(code);
  if (!audit || audit.completedAt || !normalized || audit.expected.some((item) => normalizeCode(item.productCode) === normalized)) return null;
  const eligible = stockAuditExpected(stock, audit.location).filter((item) => normalizeCode(item.productCode) === normalized);
  if (eligible.length !== 1) return null;
  const item = { ...eligible[0], addedDuringAudit: true, addedAt: new Date().toISOString() };
  audit.expected.push(item);
  return item;
}

function addScannedLiveStockToAudit(audit, scans, stock) {
  if (!audit || audit.completedAt) return 0;
  let added = 0;
  scans.filter((scan) => scan.auditId === audit.id).forEach((scan) => {
    const code = scan.productCode || audit.expected.find((item) => item.stockId === scan.stockId)?.productCode || "";
    if (addLiveStockToAudit(audit, stock, code)) added += 1;
  });
  return added;
}

function stockAuditScanResult(audit, scans, stock, code) {
  if (!audit || audit.completedAt) return { error: "ဖွင့်ထားသော စစ်ပွဲကို ရွေးပါ။" };
  const normalized = normalizeCode(code);
  if (!normalized) return { error: "Barcode / Code ထည့်ပါ။" };
  const matches = audit.expected.filter((item) => normalizeCode(item.productCode) === normalized);
  if (matches.length > 1) return { error: "Code တူ stock များနေပါသည်။ Inventory တွင် ပြန်စစ်ပါ။" };
  const item = matches[0];
  if (!item) {
    const live = stock.filter((row) => normalizeCode(row.productCode) === normalized);
    return { error: live.length ? "ဤ code သည် စစ်ပွဲစချိန်ရှိ စာရင်းတွင် မပါပါ။ နေရာ၊ ရောင်းပြီးမှု သို့မဟုတ် အသစ်ဝင် stock ကို စစ်ပါ။" : "ဤ code ကို app ထဲတွင် မတွေ့ပါ။" };
  }
  if (scans.some((scan) => scan.auditId === audit.id && scan.stockId === item.stockId)) return { error: `${item.productCode} — စစ်ပြီးသားပါ။` };
  return { item };
}

function auditSkuItem(audit, code, stock) {
  const key = normalizeCode(code);
  const snapshots = (audit?.expected || []).filter((item) => normalizeCode(item.productCode) === key);
  const live = stock.filter((item) => normalizeCode(item.productCode) === key);
  if (snapshots.length > 1 || live.length > 1) return null;
  const item = snapshots[0] || live[0];
  return item && (item.itemType === "sku" || (!item.itemType && (live[0]?.itemType === "sku" || Number(item.quantity) > 1))) ? item : null;
}

function auditQuantityStatus(item, scan) {
  if (!scan) return "မစစ်ရသေး";
  const sku = item.itemType === "sku" || (!item.itemType && Number(item.quantity) > 1) || scan.itemType === "sku";
  if (!sku) return "✓ စစ်ပြီး";
  if (!Number.isSafeInteger(scan.countedQuantity) || scan.countedQuantity < 0) return "Qty မစစ်ရသေး";
  const difference = scan.countedQuantity - Number(item.quantity);
  return "Qty " + scan.countedQuantity + " · " + (difference === 0 ? "✓ ကိုက်ညီ" : difference > 0 ? "ပို " + difference : "လို " + Math.abs(difference));
}

function canEditAuditScans(audit, role) {
  if (role === "admin") return Boolean(audit);
  // Older admin-reopened sessions predate the explicit sale-editing flag.
  const saleEditingAllowed = audit?.saleEditingEnabled === true
    || (audit?.saleEditingEnabled == null && Boolean(audit?.previousCompletedAt));
  return Boolean(audit && !audit.completedAt
    && saleEditingAllowed && ["cashier", "cashier_expense"].includes(role));
}

function resetAuditQuantity() {
  document.querySelector("#auditQtyField").hidden = true;
  document.querySelector("#auditQty").value = "";
  document.querySelector("#auditQty").dataset.code = "";
}

function currentStockAudit() {
  return state.stockAudits.find((audit) => audit.id === selectedStockAuditId);
}

function reconcileStockAudit(audit, scans) {
  const matched = [];
  const exceptions = [];
  const seen = new Set();
  for (const scan of scans.filter((row) => row.auditId === audit.id)) {
    const code = scan.productCode || audit.expected.find((item) => item.stockId === scan.stockId)?.productCode || "";
    const key = normalizeCode(code);
    const matches = audit.expected.filter((item) => normalizeCode(item.productCode) === key);
    const reason = seen.has(key) ? "ထပ် scan ထားသော code" : matches.length > 1 ? "Stock code တူများနေသည်" : matches.length === 0 ? "မူလစစ်မည့်စာရင်းတွင် မပါသော code" : "";
    seen.add(key);
    if (reason) exceptions.push({ ...scan, productCode: code, reason });
    else matched.push({ ...scan, productCode: code, stockId: matches[0].stockId });
  }
  return { matched, exceptions };
}

function planPendingAuditSplit(audit, scans, stock) {
  const expected = stockAuditExpected(stock, "pending");
  const sourceCodes = new Set((audit?.expected || []).map((item) => normalizeCode(item.productCode)));
  const pendingCounts = new Map();
  expected.forEach((item) => {
    const code = normalizeCode(item.productCode);
    pendingCounts.set(code, (pendingCounts.get(code) || 0) + 1);
  });
  const selected = !audit?.completedAt || audit.location !== "shop" ? [] : scans.filter((scan) => {
    const code = normalizeCode(scan.productCode || audit.expected.find((item) => item.stockId === scan.stockId)?.productCode || "");
    return scan.auditId === audit.id && !sourceCodes.has(code) && pendingCounts.get(code) === 1;
  });
  return { expected, selected };
}

function stockAuditScanDescription(scan, expected, stock) {
  const code = normalizeCode(scan.productCode || expected.find((item) => item.stockId === scan.stockId)?.productCode || "");
  if (!code) return "ပစ္စည်းအမည် မတွေ့ပါ";
  const snapshot = expected.filter((item) => normalizeCode(item.productCode) === code);
  const matches = snapshot.length ? snapshot : stock.filter((item) => normalizeCode(item.productCode) === code);
  if (matches.length > 1) return "Code တူများနေသည်";
  const item = matches[0];
  const liveMatches = stock.filter((row) => normalizeCode(row.productCode) === code);
  const color = String(item?.paperColor ?? (liveMatches.length === 1 ? liveMatches[0].paperColor : "") ?? "").trim();
  const description = item?.description || "ပစ္စည်းအမည် မတွေ့ပါ";
  return color && color !== "-" ? description + " · အရောင်: " + color : description;
}

function searchUnscannedAuditItems(audit, scans, stock, search) {
  const query = String(search || "").trim().toLowerCase();
  if (!audit || !query) return [];
  const captured = new Set(scans.filter((scan) => scan.auditId === audit.id).map((scan) =>
    normalizeCode(scan.productCode || audit.expected.find((item) => item.stockId === scan.stockId)?.productCode || "")));
  const expectedCodes = new Set(audit.expected.map((item) => normalizeCode(item.productCode)));
  const candidates = [...audit.expected.map((item) => ({ ...item, inSnapshot: true })),
    ...stock.filter((item) => !expectedCodes.has(normalizeCode(item.productCode))).map((item) => ({ ...item, inSnapshot: false }))];
  return candidates.filter((item) => !captured.has(normalizeCode(item.productCode))
    && (item.productCode + " " + stockAuditScanDescription({ productCode: item.productCode }, audit.expected, stock)).toLowerCase().includes(query));
}

function sortAuditRows(rows, mode, describe) {
  const [field, direction] = mode.split("-");
  const sign = direction === "desc" ? -1 : 1;
  const collator = new Intl.Collator("my", { numeric: true, sensitivity: "base" });
  return rows.map((row) => ({ row, value: describe(row) })).sort((a, b) => {
    const left = a.value[field], right = b.value[field];
    const missingLeft = left === undefined || left === null || left === "";
    const missingRight = right === undefined || right === null || right === "";
    if (missingLeft !== missingRight) return missingLeft ? 1 : -1;
    const comparison = missingLeft ? 0 : field === "qty" ? Number(left) - Number(right) : collator.compare(String(left), String(right));
    return comparison * sign || collator.compare(a.value.code || "", b.value.code || "");
  }).map(({ row }) => row);
}

function stockAuditRecordedAt(audit) {
  return audit?.completedAt || audit?.startedAt || "";
}

function renderStockAudit() {
  const sessions = [...state.stockAudits].sort((a, b) => String(stockAuditRecordedAt(b)).localeCompare(String(stockAuditRecordedAt(a))));
  if (!sessions.some((audit) => audit.id === selectedStockAuditId)) {
    selectedStockAuditId = (sessions.find((audit) => !audit.completedAt) || sessions[0])?.id || "";
  }
  if (selectedStockAuditId) {
    try { localStorage.setItem(STOCK_AUDIT_SELECTION_KEY, selectedStockAuditId); } catch {}
  }
  document.querySelector("#auditSession").innerHTML = sessions.length ? sessions.map((audit) => `<option value="${escapeHtml(audit.id)}" ${audit.id === selectedStockAuditId ? "selected" : ""}>${escapeHtml(new Date(stockAuditRecordedAt(audit)).toLocaleString())} · ${escapeHtml(inventoryLocationLabel(audit.location))} · ${audit.completedAt ? "ပြီးဆုံး" : "စစ်ဆဲ"}</option>`).join("") : '<option value="">မှတ်တမ်းမရှိသေးပါ</option>';
  const audit = currentStockAudit();
  document.querySelector("#auditSplitPending").hidden = !pendingAuditSplitEnabled || currentStaff()?.role !== "admin";
  document.querySelector("#auditSplitPending").disabled = !pendingAuditSplitEnabled || currentStaff()?.role !== "admin" || !audit?.completedAt || audit.location !== "shop";
  document.querySelector("#auditSchedule").textContent = `ယနေ့ စာရင်းစစ်ရက်: ${new Date().toLocaleDateString()}`;
  const closed = !audit || Boolean(audit.completedAt) || !hasPermission("inventory");
  document.querySelector("#auditEdit").hidden = currentStaff()?.role !== "admin";
  document.querySelector("#auditEdit").disabled = currentStaff()?.role !== "admin" || !audit;
  document.querySelector("#auditDelete").hidden = currentStaff()?.role !== "admin";
  document.querySelector("#auditDelete").disabled = currentStaff()?.role !== "admin" || !audit;
  document.querySelector("#auditPdf").hidden = currentStaff()?.role !== "admin";
  document.querySelector("#auditPdf").disabled = currentStaff()?.role !== "admin" || !audit?.completedAt;
  for (const id of ["auditBarcode", "auditScanButton", "auditFinish"]) document.getElementById(id).disabled = closed;
  document.querySelector("#auditQty").disabled = closed;
  const captured = state.stockAuditScans.filter((scan) => scan.auditId === audit?.id);
  if (addScannedLiveStockToAudit(audit, captured, state.stock)) saveState({ stockAudit: true });
  const report = audit ? reconcileStockAudit(audit, captured) : { matched: [], exceptions: [] };
  const scans = new Map(report.matched.map((scan) => [scan.stockId, scan]));
  const expected = audit?.expected || [];
  const checked = expected.filter((item) => scans.has(item.stockId)).length;
  const pending = Math.max(0, expected.length - checked);
  const progress = expected.length ? Math.round((checked / expected.length) * 100) : 0;
  document.querySelector("#auditPendingCount").textContent = String(pending);
  document.querySelector("#auditCheckedCount").textContent = String(checked);
  document.querySelector("#auditExceptionCount").textContent = String(report.exceptions.length);
  document.querySelector("#auditTotalCount").textContent = String(expected.length);
  document.querySelector("#auditProgressBar").style.width = `${progress}%`;
  const filter = document.querySelector("#auditFilter").value;
  document.querySelectorAll("[data-audit-filter]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.auditFilter === filter);
    button.setAttribute("aria-pressed", button.dataset.auditFilter === filter ? "true" : "false");
  });
  const sortMode = document.querySelector("#auditSort").value;
  const search = document.querySelector("#auditSearch").value.trim().toLowerCase();
  const describeScan = (scan) => ({
    code: scan.productCode || expected.find((item) => item.stockId === scan.stockId)?.productCode || "",
    name: stockAuditScanDescription(scan, expected, state.stock),
    qty: scan.countedQuantity,
    time: scan.scannedAt,
  });
  document.querySelector("#auditFilter").disabled = !audit;
  const exceptionBox = document.querySelector("#auditExceptions");
  exceptionBox.classList.toggle("is-warning", report.exceptions.length > 0);
  exceptionBox.textContent = report.exceptions.length
    ? `⚠ ပြန်စစ်ရန် ${report.exceptions.length} ခုရှိသည် — အပေါ်က “ပြန်စစ်ရန်” ကတ်ကိုနှိပ်ပြီး ကြည့်ပါ။`
    : audit ? "✓ ပြန်စစ်ရန် Scan မရှိပါ။" : "";
  document.querySelector("#auditTotals").textContent = !audit
    ? "စစ်ဆေးမှု စမည် ကိုနှိပ်ပြီး စတင်ပါ။"
    : pending === 0 && report.exceptions.length === 0
      ? `✓ အားလုံး Scan ပြီးပါပြီ · ${checked}/${expected.length} (100%)${audit.completedAt ? " · စစ်ဆေးမှု အပြီးသတ်ပြီး" : " · အပြီးသတ်နိုင်ပါပြီ"}`
      : `စစ်ပြီး ${checked}/${expected.length} (${progress}%) · မစစ်ရသေး ${pending}${report.exceptions.length ? ` · ပြန်စစ်ရန် ${report.exceptions.length}` : ""}`;
  document.querySelector("#auditFinish").classList.toggle("secondary", pending > 0 || report.exceptions.length > 0);

  const stockById = new Map(state.stock.map((item) => [item.id, item]));
  const visibleExpected = filter === "exceptions" ? [] : expected.filter((item) => filter === "all" || (filter === "checked" ? scans.has(item.stockId) : !scans.has(item.stockId)));
  const rows = sortAuditRows(visibleExpected
    .filter((item) => `${item.productCode} ${stockAuditScanDescription({productCode:item.productCode}, expected, state.stock)}`.toLowerCase().includes(search))
    , sortMode, (item) => ({ code: item.productCode, name: item.description, qty: scans.get(item.stockId)?.countedQuantity, time: scans.get(item.stockId)?.scannedAt }));
  const expectedHtml = rows.map((item) => {
    const scan = scans.get(item.stockId);
    const live = stockById.get(item.stockId);
    const liveText = !live ? "လက်ရှိ stock တွင်မရှိတော့" : `${live.status} · ${inventoryLocationLabel(live.inventoryLocation)}${live.itemType === "sku" ? ` · Qty ${Number(live.quantityAvailable || 0)}` : ""}`;
    const editActions = scan && canEditAuditScans(audit, currentStaff()?.role)
      ? `<button type="button" class="button secondary" data-edit-audit-scan="${escapeHtml(scan.id)}">Edit</button>${currentStaff()?.role === "admin" ? ` <button type="button" class="button secondary audit-delete-button" data-remove-audit-scan="${escapeHtml(scan.id)}">Delete</button>` : ""}`
      : "";
    const action = !scan && !audit.completedAt
      ? `<button type="button" class="button secondary" data-use-audit-code="${escapeHtml(item.productCode)}">ဒီ Code ကို စစ်မည်</button>`
      : editActions || escapeHtml(liveText);
    return `<tr class="${scan ? "audit-row-checked" : "audit-row-pending"}"><td><strong>${escapeHtml(item.productCode)}</strong></td><td>${escapeHtml(stockAuditScanDescription({productCode:item.productCode}, expected, state.stock))}</td><td>${escapeHtml(item.quantity)}</td><td><span class="audit-status ${scan ? "audit-status-checked" : "audit-status-pending"}">${scan ? "✓ Scan ပြီး" : "○ မစစ်ရသေး"}</span>${scan && item.itemType === "sku" ? `<br><small>${escapeHtml(auditQuantityStatus({ ...item, itemType: item.itemType || live?.itemType }, scan))}</small>` : ""}</td><td>${scan ? `${escapeHtml(new Date(scan.scannedAt).toLocaleString())}<br>${escapeHtml(scan.staffName)}` : "—"}</td><td>${action}</td></tr>`;
  }).join("");
  const visibleExceptions = (filter === "exceptions" || filter === "all")
    ? sortAuditRows(report.exceptions, sortMode, describeScan).filter((scan) => {
      const item = describeScan(scan);
      return (item.code + " " + item.name).toLowerCase().includes(search);
    }) : [];
  const exceptionHtml = visibleExceptions.map((scan) => `<tr class="audit-row-exception"><td><strong>${escapeHtml(scan.productCode || "")}</strong></td><td>${escapeHtml(stockAuditScanDescription(scan, expected, state.stock))}</td><td>—</td><td><span class="audit-status audit-status-exception">! ပြန်စစ်ရန်</span><br><small>${escapeHtml(scan.reason)}</small></td><td>${escapeHtml(new Date(scan.scannedAt).toLocaleString())}<br>${escapeHtml(scan.staffName)}</td><td>${canEditAuditScans(audit, currentStaff()?.role) ? `<button type="button" class="button secondary" data-edit-audit-scan="${escapeHtml(scan.id)}">Edit</button>${currentStaff()?.role === "admin" ? ` <button type="button" class="button secondary audit-delete-button" data-remove-audit-scan="${escapeHtml(scan.id)}">Delete</button>` : ""}` : "စာရင်းနှင့် မကိုက်ပါ"}</td></tr>`).join("");
  const emptyMessage = !audit ? "စစ်ဆေးမှု မစတင်ရသေးပါ။" : search ? "ရှာထားသော Code / ပစ္စည်း မတွေ့ပါ။" : filter === "pending" ? "✓ မစစ်ရသေးသော ပစ္စည်းမရှိပါ။" : filter === "checked" ? "Scan ပြီးသော ပစ္စည်းမရှိသေးပါ။" : filter === "exceptions" ? "✓ ပြန်စစ်ရန် မရှိပါ။" : "ဤစာရင်းတွင် ပစ္စည်းမရှိပါ။";
  document.querySelector("#auditRows").innerHTML = expectedHtml + exceptionHtml || `<tr><td colspan="6">${emptyMessage}</td></tr>`;
}

function stockAuditReportHtml(audit, scans, stock = []) {
  const report = reconcileStockAudit(audit, scans);
  const matched = new Map(report.matched.map((scan) => [scan.stockId, scan]));
  const missing = audit.expected.filter((item) => !matched.has(item.stockId));
  const dateText = (value) => value ? new Date(value).toLocaleString("en-GB") : "-";
  const table = (headers, rows) => `<table><thead><tr>${headers.map((cell) => `<th>${escapeHtml(cell)}</th>`).join("")}</tr></thead><tbody>${rows.length ? rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell ?? "-")}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${headers.length}">မရှိပါ / None</td></tr>`}</tbody></table>`;
  return `<!doctype html><html lang="my"><head><meta charset="utf-8"><title>B3 Stock Audit ${escapeHtml(new Date(stockAuditRecordedAt(audit)).toLocaleDateString("en-CA"))}</title><style>
    @page { size: A4; margin: 16mm 13mm; }
    * { box-sizing: border-box; }
    body { font-family: "Myanmar Text", "Noto Sans Myanmar", Arial, sans-serif; font-size: 10pt; line-height: 1.65; color: #222; margin: 0; }
    h1 { font-size: 21pt; margin: 0; color: #503747; } h2 { font-size: 13pt; margin: 20px 0 8px; break-after: avoid; }
    .brand { letter-spacing: 2px; color: #715363; font-size: 10pt; } .meta { margin: 12px 0; }
    .summary { border: 1px solid #c9bbc4; background: #f6f0f4; padding: 12px; font-weight: bold; }
    table { width: 100%; border-collapse: collapse; font-size: 9pt; table-layout: fixed; }
    th, td { border: 1px solid #ccc; padding: 7px; text-align: left; vertical-align: top; overflow-wrap: anywhere; }
    th { background: #f1ebef; } thead { display: table-header-group; } tr { break-inside: avoid; }
    .note { color: #555; font-size: 9pt; } .controls { margin-bottom: 16px; } button { padding: 10px 18px; cursor: pointer; }
    @media print { .controls { display: none; } }
  </style></head><body>
    <div class="controls"><button onclick="window.print()">Print / Save as PDF</button><p>Destination တွင် Save as PDF ကိုရွေးပါ။</p></div>
    <div class="brand">B3 FLORAL EBS</div><h1>Stock စာရင်းစစ် Report</h1>
    <div class="meta">နေရာ: ${escapeHtml(inventoryLocationLabel(audit.location))}<br>
    စာရင်းစစ်ရက်: ${escapeHtml(dateText(stockAuditRecordedAt(audit)))}<br>
    စတင်ချိန်: ${escapeHtml(dateText(audit.startedAt))} · စတင်သူ: ${escapeHtml(audit.startedBy || "-")}<br>
    ပြီးဆုံးချိန်: ${escapeHtml(dateText(audit.completedAt))} · အတည်ပြုသူ: ${escapeHtml(audit.completedBy || "-")}<br>
    မှတ်တမ်း: ${escapeHtml(audit.id)}</div>
    <div class="summary">ရှိရမည့် Code: ${audit.expected.length} · Code တွေ့ရှိ: ${matched.size} · မတွေ့သေး: ${missing.length} · ပြန်စစ်ရန် Scan: ${report.exceptions.length}</div>
    <p class="note">စစ်ပွဲစချိန်ရှိ စာရင်းနှင့် သိမ်းထားသော scan များကို အခြေခံထားပါသည်။ SKU များအတွက် စစ်တွေ့ Qty နှင့် ကွာခြားချက်ကို ဖော်ပြထားပါသည်။ Qty မထည့်ထားသော မှတ်တမ်းဟောင်းများကို Qty မစစ်ရသေးဟု ပြပါသည်။ မတွေ့သေးခြင်းသည် stock ပျောက်ဆုံးကြောင်း အတည်ပြုခြင်း မဟုတ်ပါ။</p>
    <h2>၁။ မတွေ့သေးသောပစ္စည်း (${missing.length})</h2>
    ${table(["Code", "ပစ္စည်းအမည်", "စတင်ချိန် Qty"], missing.map((item) => [item.productCode, stockAuditScanDescription({productCode:item.productCode}, audit.expected, stock), item.quantity]))}
    <h2>၂။ ပြန်စစ်ရန် Scan (${report.exceptions.length})</h2>
    ${table(["Code", "အကြောင်းရင်း", "Scan ချိန် / ဝန်ထမ်း"], report.exceptions.map((scan) => [scan.productCode, scan.reason, `${dateText(scan.scannedAt)} / ${scan.staffName || "-"}`]))}
    <h2>၃။ Scan တွေ့ရှိသောပစ္စည်း (${matched.size})</h2>
    ${table(["Code", "ပစ္စည်းအမည်", "ရှိရမည့် Qty", "စစ်တွေ့ / ကွာခြားချက်", "Scan ချိန် / ဝန်ထမ်း"], audit.expected.filter((item) => matched.has(item.stockId)).map((item) => { const scan = matched.get(item.stockId); return [item.productCode, stockAuditScanDescription({productCode:item.productCode}, audit.expected, stock), item.quantity, auditQuantityStatus({ ...item, itemType: item.itemType || stock.find((row) => row.id === item.stockId)?.itemType }, scan), `${dateText(scan.scannedAt)} / ${scan.staffName || "-"}`]; }))}
    <p class="note">ပြီးဆုံးမှတ်တမ်း / Completed audit · B3 Floral EBS</p>
  </body></html>`;
}

function printStockAuditReport() {
  if (currentStaff()?.role !== "admin") return;
  const audit = currentStockAudit();
  if (!audit?.completedAt) return;
  const win = window.open("", "_blank");
  if (!win) {
    document.querySelector("#auditFeedback").textContent = "PDF report ဖွင့်ရန် browser popup ကို allow လုပ်ပါ။";
    return;
  }
  win.document.write(stockAuditReportHtml(audit, state.stockAuditScans, state.stock));
  win.document.close();
  win.document.fonts.ready.then(() => { win.focus(); win.print(); });
}

function inventoryMoneyBouquetQuery(keyword) {
  const match = normalizedSalesProductText(keyword).match(/^(\d[\d,]*)\s*(?:[x×]|\s)\s*(\d+)(?:\s+(.*))?$/);
  if (!match) return null;
  const denomination = Number(match[1].replaceAll(",", ""));
  const noteCount = Number(match[2]);
  if (!MONEY_BOUQUET_DENOMINATIONS.includes(denomination) || !Number.isSafeInteger(noteCount) || noteCount < 1) return null;
  return { denomination, noteCount, remaining: match[3] || "" };
}

function inventoryMoneyBouquetGroups(stock, location) {
  const available = new Map();
  for (const item of stock) {
    if (item.itemType === "sku" || item.status !== "available") continue;
    if (location !== "all" && (item.inventoryLocation === "pending" ? "pending" : "shop") !== location) continue;
    const denomination = Number(item.moneyBouquet?.denomination);
    const noteCount = Number(item.moneyBouquet?.noteCount);
    if (!MONEY_BOUQUET_DENOMINATIONS.includes(denomination) || !Number.isSafeInteger(noteCount) || noteCount < 1) continue;
    if (!available.has(denomination)) available.set(denomination, new Map());
    const groups = available.get(denomination);
    groups.set(noteCount, (groups.get(noteCount) || 0) + 1);
  }
  return available;
}

function renderInventoryMoneyGroups(location) {
  const groups = inventoryMoneyBouquetGroups(state.stock, location);
  document.querySelector("#inventoryMoneyGroupList").innerHTML = groups.size
    ? MONEY_BOUQUET_DENOMINATIONS.filter((value) => groups.has(value)).map((value) => `
        <section class="inventory-money-group">
          <h3>${value.toLocaleString("en-US")} ကျပ်တန်</h3>
          <div>
            ${[...groups.get(value)].sort(([a], [b]) => a - b).map(([count, total]) => `
              <button class="button secondary" type="button" data-inventory-money-group="${value} ${count}">
                <span>${count} ရွက်</span><strong>${total} စည်း</strong>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")
    : '<div class="empty compact-empty">ဒီ Inventory မှာ အုပ်စုဖွဲ့ပြလို့ရတဲ့ ငွေသားပန်းစည်း လက်ကျန်မရှိပါ</div>';
}

function renderInventory() {
  const mobile = globalThis.matchMedia?.("(max-width: 700px)").matches ?? false;
  const pageSize = mobile ? 20 : INVENTORY_PAGE_SIZE;
  const cards = document.querySelector("#inventoryCards");
  const inventoryTimestampText = (item) => {
    const value = item?.productionStartedAt || item?.createdAt || "";
    if (!value) return "Time မမှတ်ထားပါ";
    const timestamp = new Date(value);
    if (Number.isNaN(timestamp.getTime())) return String(value);
    return timestamp.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };
  if (els.inventoryCategoryFilter.options.length === 0) {
    populateSelect(
      els.inventoryCategoryFilter,
      state.categories.map((category) => ({ value: category.name, label: category.name })),
      "All Categories"
    );
    renderInventorySubcategoryFilter();
  }
  const keyword = els.inventorySearch.value.trim().toLowerCase();
  const moneyQuery = inventoryMoneyBouquetQuery(keyword);
  const remainingSearch = moneyQuery ? moneyQuery.remaining : keyword;
  const searchTerms = remainingSearch ? remainingSearch.split(/\s+/) : [];
  const filter = els.inventoryFilter.value;
  const locationFilter = els.inventoryLocationFilter.value;
  if (document.querySelector("#inventoryMoneyGroups").open) renderInventoryMoneyGroups(locationFilter);
  const categoryFilter = els.inventoryCategoryFilter.value;
  const subCategoryFilter = els.inventorySubCategoryFilter.value;
  const moneyCategory = isMoneyBouquetCategory(categoryFilter) && !isCashInventoryItem({ category: categoryFilter });
  els.inventoryTypeFilter.hidden = moneyCategory;
  els.inventoryNoteCountFilter.hidden = !moneyCategory;
  if (!moneyCategory) els.inventoryNoteCountFilter.value = "";
  const typeFilter = moneyCategory ? "all" : els.inventoryTypeFilter.value;
  const denominationFilter = moneyCategory ? subCategoryFilter : "";
  const noteCountFilter = els.inventoryNoteCountFilter.value;
  const filterCount = [filter !== "all", typeFilter !== "all", categoryFilter, subCategoryFilter, noteCountFilter].filter(Boolean).length;
  const filterBadge = document.querySelector("#inventoryFilterCount");
  filterBadge.hidden = !filterCount;
  filterBadge.textContent = filterCount ? String(filterCount) : "";
  const queryKey = JSON.stringify([keyword, filter, typeFilter, locationFilter, categoryFilter, subCategoryFilter, noteCountFilter, mobile]);
  if (queryKey !== inventoryQueryKey) {
    inventoryQueryKey = queryKey;
    inventoryPage = 1;
  }
  const salesById = new Map(state.sales.map((sale) => [sale.id, sale]));
  const firstSaleByStock = new Map();
  state.sales.forEach((sale) => (sale.items || []).forEach((item) => {
    if (!firstSaleByStock.has(item.stockId)) firstSaleByStock.set(item.stockId, sale);
  }));
  const inventorySale = (item) => (item.saleId && salesById.get(item.saleId)) || firstSaleByStock.get(item.id);

  const rows = state.stock
    .filter((item) => filter === "all" || item.status === filter)
    .filter((item) => typeFilter === "all" || (typeFilter === "sku" ? item.itemType === "sku" : item.itemType !== "sku"))
    .filter((item) => locationFilter === "all" || (item.inventoryLocation === "pending" ? "pending" : "shop") === locationFilter)
    .filter((item) => !categoryFilter || item.category === categoryFilter)
    .filter((item) => !subCategoryFilter || (moneyCategory
      ? Number(item.moneyBouquet?.denomination) === Number(denominationFilter)
      : item.subCategory === subCategoryFilter))
    .filter((item) => !noteCountFilter || Number(item.moneyBouquet?.noteCount) === Number(noteCountFilter))
    .filter((item) => !moneyQuery || (
      Number(item.moneyBouquet?.denomination) === moneyQuery.denomination &&
      Number(item.moneyBouquet?.noteCount) === moneyQuery.noteCount
    ))
    .filter((item) => {
      if (!searchTerms.length) return true;
      const voucher = inventorySale(item);
      const text = `${item.productCode} ${item.description} ${item.category} ${item.subCategory} ${stockSubcategoryLabel(item.subCategory || "")} ${item.paperColor} ${item.florist} ${item.itemType} ${item.productionDate} ${item.productionStartedAt || ""} ${item.createdAt || ""} ${inventoryTimestampText(item)} ${inventoryLocationLabel(item.inventoryLocation)} ${voucher?.salePerson || "-"} ${voucher?.voucherNumber || ""}`.toLowerCase();
      return searchTerms.every((term) => text.includes(term));
    })
    .sort((a, b) => {
      if (keyword) {
        const exactA = String(a.productCode || "").toLowerCase() === keyword;
        const exactB = String(b.productCode || "").toLowerCase() === keyword;
        if (exactA !== exactB) return exactA ? -1 : 1;
      }
      const aKey = a.createdAt || a.productionDate || "";
      const bKey = b.createdAt || b.productionDate || "";
      const dateCompare = String(bKey).localeCompare(String(aKey));
      if (dateCompare) return dateCompare;
      return String(b.productCode || "").localeCompare(String(a.productCode || ""));
    });

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const availableTotal = document.querySelector("#inventoryAvailableTotal");
  availableTotal.hidden = filter !== "available";
  if (filter === "available") {
    const quantity = rows.reduce((sum, item) => {
      if (isCashInventoryItem(item)) return sum;
      return sum + (item.itemType === "sku" ? Math.max(0, Number(item.quantityAvailable) || 0) : 1);
    }, 0);
    availableTotal.textContent = `လက်ကျန် စုစုပေါင်း ${quantity.toLocaleString("en-US")} ခု`;
  }
  document.querySelector("#inventoryPages").hidden = filter === "available" && pageCount === 1;
  inventoryPage = Math.max(1, Math.min(inventoryPage, pageCount));
  const pageStart = (inventoryPage - 1) * pageSize;
  document.querySelector("#inventoryPageInfo").textContent = rows.length
    ? `${pageStart + 1}–${Math.min(pageStart + pageSize, rows.length)} / ${rows.length} · Page ${inventoryPage} / ${pageCount}`
    : "0 records";
  document.querySelector("#inventoryPreviousPage").disabled = inventoryPage <= 1;
  document.querySelector("#inventoryNextPage").disabled = inventoryPage >= pageCount;
  const pageTarget = mobile ? cards : els.inventoryTable;
  const otherTarget = mobile ? els.inventoryTable : cards;
  otherTarget.innerHTML = "";
  if (!rows.length) {
    const empty = `<div class="empty">${keyword || filterCount ? "ရှာထားတဲ့ Stock မတွေ့ပါ" : "Stock record မရှိသေးပါ"}</div>`;
    pageTarget.innerHTML = mobile ? empty : `<tr><td colspan="15">${empty}</td></tr>`;
    return;
  }

  pageTarget.innerHTML = rows
    .slice(pageStart, pageStart + pageSize)
    .map(
      (item) => {
        const isSku = item.itemType === "sku";
        const isCashDenomination = isCashInventoryItem(item);
        const skuVoucherSales = isSku && !isCashDenomination ? inventorySkuVoucherSales(item) : [];
        const skuVoucherQuantity = skuVoucherSales.reduce((sum, entry) => sum + entry.quantity, 0);
        const skuSalePeople = [...new Set(skuVoucherSales.map((entry) => entry.sale.salePerson).filter(Boolean))];
        const qtyText = isCashDenomination ? "Non-stock" : isSku ? `${Number(item.quantityAvailable || 0)} / ${Number(item.quantityTotal || 0)}` : "1";
        const cashCost = stockUnitCost(item);
        const costText = isSku
          ? isCashDenomination
            ? `${money(cashCost)}<br><span class="muted">Bouquet cash only</span>`
            : `${item.latestPurchaseUnitCost == null ? "" : "ပျမ်းမျှ "}${money(cashCost)}<br><span class="muted">${item.latestPurchaseUnitCost == null
              ? `လက်ကျန်တန်ဖိုး ${money(cashCost * Number(item.quantityAvailable || 0))}`
              : `နောက်ဆုံးဝယ်ဈေး ${money(Math.round(item.latestPurchaseUnitCost))}`}</span>`
          : money(cashCost);
        const statusText = isCashDenomination ? "non-stock" : isSku ? (Number(item.quantityAvailable || 0) > 0 ? "available" : "sold") : item.status;
        const voucher = !isSku && item.status === "sold" ? inventorySale(item) : null;
        const voucherCell = isSku
          ? skuVoucherSales.length && hasPermission("sale")
            ? `<button class="text-button" type="button" data-inventory-sku-sales="${escapeHtml(item.id)}">${skuVoucherSales.length} Voucher · ${skuVoucherQuantity} ခု</button>`
            : escapeHtml(skuVoucherSales.length ? `${skuVoucherSales.length} Voucher · ${skuVoucherQuantity} ခု` : "-")
          : voucher && hasPermission("vouchers")
            ? `<button class="text-button" type="button" data-inventory-voucher="${voucher.id}">${escapeHtml(voucher.voucherNumber)}</button>`
            : escapeHtml(voucher?.voucherNumber || "-");
        const photo = item.photo?.key
              ? `<button class="inventory-photo-button" type="button" data-action="photo" data-id="${escapeHtml(item.id)}" title="${escapeHtml(item.productCode)} ပုံကြည့်ရန်"><img src="${escapeHtml(stockPhotoUrl(item.photo))}" alt="${escapeHtml(item.productCode)} ပန်းစည်းပုံ" loading="lazy" /></button>`
              : `<span class="inventory-photo-empty" title="Photo မရှိပါ" aria-label="Photo မရှိပါ">—</span>`;
        const actions = `<div class="row-actions">
              ${
                hasPermission("stock")
                  ? `<button class="icon-button" type="button" data-action="edit" data-id="${escapeHtml(item.id)}" title="Edit stock">E</button>`
                  : ""
              }
              <button class="icon-button" type="button" data-action="print" data-id="${escapeHtml(item.id)}" title="Print sticker">P</button>
              ${
                !isSku && item.inventoryLocation !== "pending" && ["available", "reserved"].includes(item.status) && hasPermission("stock")
                  ? `<button class="text-button inventory-reserve-button ${item.status === "reserved" ? "is-release" : ""}" type="button" data-action="reserve" data-id="${escapeHtml(item.id)}">${item.status === "reserved" ? "Available ပြန်ထား" : "Reserve"}</button>`
                  : ""
              }
              ${
                item.status === "available" && hasPermission("stock")
                  ? `<button class="text-button inventory-move-button" type="button" data-action="move-inventory" data-id="${escapeHtml(item.id)}">${item.inventoryLocation === "pending" ? "ဆိုင်သို့ပို့" : "မရောက်သေးသို့ရွှေ့"}</button>`
                  : ""
              }
              ${
                item.status === "available" && hasPermission("stock")
                  ? `<button class="icon-button danger" type="button" data-action="delete" data-id="${escapeHtml(item.id)}" title="Delete stock">${lucideMarkup("trash-2")}</button>`
                  : ""
              }
            </div>`;
        const status = `<span class="stock-badge ${statusText === "sold" ? "sold" : statusText === "reserved" ? "reserved" : ""}">${escapeHtml(statusText)}</span>`;
        const bouquet = !isSku ? item.moneyBouquet : null;
        const categoryDetails = bouquet
          ? `${Number(bouquet.denomination).toLocaleString("en-US")} ကျပ်တန် · ${escapeHtml(bouquet.noteCount)} ရွက်`
          : escapeHtml(stockSubcategoryLabel(item.subCategory || item.paperColor));
        if (mobile) {
          return `<article class="inventory-card">
            <div class="inventory-card-main">
              ${photo}
              <div class="inventory-card-content">
                <div class="inventory-card-heading"><strong>${escapeHtml(item.productCode)}</strong>${status}</div>
                <p>${escapeHtml(item.description || "—")}</p>
                <div class="inventory-card-meta"><span>${escapeHtml(item.category || "")}${isSku ? ` · Qty ${escapeHtml(qtyText)}` : ""}</span><strong>${money(item.salePrice)}</strong></div>
              </div>
            </div>
            <details>
              <summary>အသေးစိတ်</summary>
              <dl class="inventory-card-details">
                <div><dt>ထုတ်လုပ် / ဝယ်ယူချိန်</dt><dd>${escapeHtml(item.productionDate || "")} · ${escapeHtml(inventoryTimestampText(item))}</dd></div>
                ${bouquet
                  ? `<div><dt>ငွေစက္ကူတန်ဖိုး</dt><dd>${money(bouquet.denomination)}</dd></div>
                     <div><dt>အရွက်ရေ</dt><dd>${escapeHtml(bouquet.noteCount)} ရွက်</dd></div>
                     <div><dt>စက္ကူအရောင်</dt><dd>${escapeHtml(item.paperColor || "—")}</dd></div>`
                  : `<div><dt>အမျိုးအစားခွဲ / စက္ကူ</dt><dd>${categoryDetails || "—"}</dd></div>`}
                <div><dt>ကုန်ကျငွေ</dt><dd>${costText}</dd></div>
                ${!isSku && item.florist ? `<div><dt>Florist</dt><dd>${escapeHtml(item.florist)}</dd></div>` : ""}
                ${statusText === "reserved" ? `<div><dt>Reserve လုပ်သူ</dt><dd>${escapeHtml(item.reservedBy || "Staff")}</dd></div>` : ""}
                ${voucher || skuVoucherSales.length ? `<div><dt>Voucher / ရောင်းသူ</dt><dd>${voucherCell} ${escapeHtml(isSku ? skuSalePeople.join(", ") : voucher?.salePerson || "")}</dd></div>` : ""}
              </dl>
              ${actions}
            </details>
          </article>`;
        }
        return `
        <tr>
          <td class="inventory-photo-cell">${photo}</td>
          <td><strong>${escapeHtml(item.productCode)}</strong></td>
          <td><span class="stock-badge ${isSku ? "sku" : ""}">${isSku ? "SKU" : "Floral"}</span></td>
          <td class="inventory-production-time">
            <strong>${escapeHtml(item.productionDate)}</strong>
            <span>${escapeHtml(inventoryTimestampText(item))}</span>
          </td>
          <td>${escapeHtml(item.description)}</td>
          <td>${escapeHtml(item.category)}<br><span class="muted">${categoryDetails}</span></td>
          <td>${escapeHtml(qtyText)}</td>
          <td>${costText}</td>
          <td>${money(item.salePrice)}</td>
          <td>${escapeHtml(isSku ? "Purchase" : item.florist)}</td>
          <td>${escapeHtml(isSku ? skuSalePeople.join(", ") || "-" : item.status === "sold" ? voucher?.salePerson || "-" : "-")}</td>
          <td>${voucherCell}</td>
          <td><span class="stock-badge inventory-location ${item.inventoryLocation === "pending" ? "pending" : "shop"}">${escapeHtml(inventoryLocationLabel(item.inventoryLocation))}</span></td>
          <td><span class="stock-badge ${statusText === "sold" ? "sold" : statusText === "reserved" ? "reserved" : ""}">${escapeHtml(statusText)}</span>${statusText === "reserved" ? `<br><span class="muted">${escapeHtml(item.reservedBy || "Staff")}</span>` : ""}</td>
          <td>${actions}</td>
        </tr>
      `;
      }
    )
    .join("");
}

function inventorySkuVoucherSales(stockItem, sales = state.sales) {
  const stockId = String(stockItem?.id || "");
  const productCode = normalizeCode(stockItem?.productCode);
  return (sales || [])
    .map((sale) => {
      const matchingItems = (sale.items || []).filter((item) => {
        if (item.stockId) return String(item.stockId) === stockId;
        return productCode && normalizeCode(item.productCode) === productCode;
      });
      const quantity = matchingItems.reduce(
        (sum, item) => sum + Math.max(1, Number(item.quantity || 1)),
        0
      );
      return quantity > 0 ? { sale, quantity } : null;
    })
    .filter(Boolean)
    .sort((left, right) =>
      String(right.sale.saleDate || "").localeCompare(String(left.sale.saleDate || "")) ||
      String(right.sale.voucherNumber || "").localeCompare(String(left.sale.voucherNumber || ""), undefined, { numeric: true })
    );
}

function openInventorySkuSalesModal(stockId) {
  const stockItem = state.stock.find((item) => item.id === stockId);
  if (!stockItem || !isQuantityTrackedSku(stockItem)) return;
  const voucherSales = inventorySkuVoucherSales(stockItem);
  const soldQuantity = voucherSales.reduce((sum, entry) => sum + entry.quantity, 0);
  els.inventorySkuSalesTitle.textContent = `${stockItem.productCode} ရောင်းထားသော Voucher များ`;
  els.inventorySkuSalesBody.innerHTML = `
    <div class="payment-history-summary">
      <strong>${escapeHtml(stockItem.productCode)}</strong>
      <span>${escapeHtml(stockItem.description || "Description မရှိပါ")}</span>
      <small>အဝယ်စုစုပေါင်း ${Number(stockItem.quantityTotal || 0)} ခု · Voucher မှရောင်း ${soldQuantity} ခု · လက်ကျန် ${Number(stockItem.quantityAvailable || 0)} ခု</small>
    </div>
    <div class="payment-history-list">
      ${voucherSales.length
        ? voucherSales
            .map(
              ({ sale, quantity }) => `
                <button class="mini-row payment-voucher-row" type="button" data-edit-inventory-voucher="${escapeHtml(sale.id)}">
                  <span><b>${escapeHtml(sale.voucherNumber || "Voucher")}</b><br>${escapeHtml(sale.saleDate || "-")} · ${escapeHtml(sale.salePerson || "-")}<br><small>နှိပ်ပြီး Voucher ပြင်ရန်</small></span>
                  <strong>${quantity} ခု</strong>
                </button>`
            )
            .join("")
        : `<div class="empty">ဒီ SKU ကိုရောင်းထားသော Voucher မှတ်တမ်းမတွေ့ပါ</div>`}
    </div>`;
  openModal(els.inventorySkuSalesModal);
}
function dailyTransferPaymentChannel(paymentType) {
  const normalized = String(paymentType || "").trim().toLowerCase().replace(/[\s_-]+/g, "");
  return {
    cash: "cash",
    kpay: "kpay",
    kbzpay: "kpay",
    ayapay: "aya_pay",
    aya: "aya_pay",
    wave: "wave",
    wavepay: "wave",
    banking: "banking",
    bank: "banking",
    banktransfer: "banking",
  }[normalized] || "";
}

function dailyTransferBreakdown(transferDate, includeEmpty = false) {
  const rowsByChannel = new Map([
    ["cash", { businessChannel: "cash", label: "Cash", received: 0, expense: 0 }],
    ["kpay", { businessChannel: "kpay", label: "KPay", received: 0, expense: 0 }],
    ["aya_pay", { businessChannel: "aya_pay", label: "AYA Pay", received: 0, expense: 0 }],
    ["wave", { businessChannel: "wave", label: "Wave", received: 0, expense: 0 }],
    ["banking", { businessChannel: "banking", label: "Banking", received: 0, expense: 0 }],
  ]);
  allPayments((payment) => payment.paymentDate === transferDate)
    .forEach((payment) => {
      const channel = dailyTransferPaymentChannel(payment.paymentType);
      if (rowsByChannel.has(channel)) rowsByChannel.get(channel).received += Number(payment.amount || 0);
    });
  (state.expenses || [])
    .filter((expense) => expense.expenseDate === transferDate)
    .forEach((expense) => {
      const channel = dailyTransferPaymentChannel(expensePaidBy(expense));
      if (rowsByChannel.has(channel)) rowsByChannel.get(channel).expense += Number(expense.amount || 0);
    });
  return [...rowsByChannel.values()]
    .map((row) => ({ ...row, adjustment: 0, adjustmentNote: "", net: row.received - row.expense }))
    .filter((row) => includeEmpty || row.received !== 0 || row.expense !== 0);
}

function dailyTransferForDate(transferDate) {
  return (state.adminDailyTransfers || []).find((transfer) => transfer.transferDate === transferDate);
}

function dailyTransferFingerprint(rows) {
  return JSON.stringify((rows || [])
    .filter((row) => Number(row.received || 0) !== 0 || Number(row.expense || 0) !== 0)
    .map((row) => [
      row.businessChannel,
      Number(row.received || 0),
      Number(row.expense || 0),
    ]));
}

function dailyTransferEditableRows(transferDate) {
  const completed = dailyTransferForDate(transferDate);
  const completedByChannel = new Map((completed?.rows || []).map((row) => [row.businessChannel, row]));
  return dailyTransferBreakdown(transferDate, true).map((row) => {
    const saved = completedByChannel.get(row.businessChannel) || {};
    const adjustment = Number(saved.adjustment || 0);
    return {
      ...row,
      adjustment,
      adjustmentNote: saved.adjustmentNote || "",
      net: row.received - row.expense + adjustment,
    };
  });
}

function dailyTransferRowsFromEditor(transferDate) {
  return dailyTransferBreakdown(transferDate, true).map((row) => {
    const adjustmentInput = els.dailyTransferPreview.querySelector(`[data-daily-transfer-adjustment="${row.businessChannel}"]`);
    const noteInput = els.dailyTransferPreview.querySelector(`[data-daily-transfer-note="${row.businessChannel}"]`);
    const adjustment = Number(adjustmentInput?.value || 0);
    return {
      ...row,
      adjustment,
      adjustmentNote: noteInput?.value.trim() || "",
      net: row.received - row.expense + adjustment,
    };
  });
}

function updateDailyTransferPreviewTotals() {
  if (!els.dailyTransferPreview) return;
  let totalAdjustment = 0;
  let totalNet = 0;
  els.dailyTransferPreview.querySelectorAll("[data-daily-transfer-row]").forEach((rowElement) => {
    const channel = rowElement.dataset.dailyTransferRow;
    const received = Number(rowElement.dataset.received || 0);
    const expense = Number(rowElement.dataset.expense || 0);
    const adjustment = Number(els.dailyTransferPreview.querySelector(`[data-daily-transfer-adjustment="${channel}"]`)?.value || 0);
    const net = received - expense + adjustment;
    totalAdjustment += adjustment;
    totalNet += net;
    const netCell = rowElement.querySelector("[data-daily-transfer-net]");
    if (netCell) {
      netCell.textContent = money(net);
      netCell.classList.toggle("is-negative", net < 0);
    }
  });
  const adjustmentTotal = els.dailyTransferPreview.querySelector("[data-daily-transfer-adjustment-total]");
  const netTotal = els.dailyTransferPreview.querySelector("[data-daily-transfer-net-total]");
  if (adjustmentTotal) adjustmentTotal.textContent = money(totalAdjustment);
  if (netTotal) netTotal.textContent = money(totalNet);
  const transferDate = els.summaryDate.value || today;
  const rows = dailyTransferRowsFromEditor(transferDate);
  const hasActivity = rows.some((row) => row.received !== 0 || row.expense !== 0 || row.adjustment !== 0);
  els.dailyTransferButton.disabled = !hasActivity || transferDate < ADMIN_CASH_START_DATE || transferDate > today;
}

function renderDailyTransferPanel() {
  if (!els.dailyTransferPanel) return;
  const transferDate = els.summaryDate.value || today;
  const isAdminDayView = currentStaff()?.role === "admin" && reportMode === "day";
  els.dailyTransferPanel.hidden = !isAdminDayView;
  if (!isAdminDayView) return;

  const rows = dailyTransferEditableRows(transferDate);
  const completed = dailyTransferForDate(transferDate);
  const sourceChanged = completed && dailyTransferFingerprint(completed.rows) !== dailyTransferFingerprint(rows);
  const totalReceived = rows.reduce((sum, row) => sum + row.received, 0);
  const totalExpense = rows.reduce((sum, row) => sum + row.expense, 0);
  const totalAdjustment = rows.reduce((sum, row) => sum + row.adjustment, 0);
  const totalNet = totalReceived - totalExpense + totalAdjustment;
  els.dailyTransferPreview.innerHTML = `<div class="table-wrap"><table class="compact-record-table daily-transfer-table">
        <thead><tr><th>Account</th><th>Received</th><th>Expense အရင်နုတ်</th><th>Adjustment (+/−)</th><th>မှတ်ချက်</th><th>Net Transfer</th></tr></thead>
        <tbody>${rows.map((row) => `<tr data-daily-transfer-row="${row.businessChannel}" data-received="${row.received}" data-expense="${row.expense}">
          <td><strong>${escapeHtml(row.label)}</strong></td>
          <td>${money(row.received)}</td>
          <td>${money(row.expense)}</td>
          <td><input class="daily-transfer-adjustment-input" type="number" step="1" value="${row.adjustment || ""}" placeholder="+ / −" data-daily-transfer-adjustment="${row.businessChannel}" aria-label="${escapeHtml(row.label)} adjustment" /></td>
          <td><input class="daily-transfer-note-input" value="${escapeHtml(row.adjustmentNote)}" placeholder="လျော့ငွေ / အမည်မသိအဝင်" data-daily-transfer-note="${row.businessChannel}" aria-label="${escapeHtml(row.label)} adjustment note" /></td>
          <td><strong class="${row.net < 0 ? "is-negative" : ""}" data-daily-transfer-net>${money(row.net)}</strong></td>
        </tr>`).join("")}</tbody>
        <tfoot><tr><th>Total</th><th>${money(totalReceived)}</th><th>${money(totalExpense)}</th><th data-daily-transfer-adjustment-total>${money(totalAdjustment)}</th><th></th><th data-daily-transfer-net-total>${money(totalNet)}</th></tr></tfoot>
      </table></div>`;

  const beforeStart = transferDate < ADMIN_CASH_START_DATE;
  const futureDate = transferDate > today;
  const hasActivity = rows.some((row) => row.received !== 0 || row.expense !== 0 || row.adjustment !== 0);
  els.dailyTransferButton.disabled = !hasActivity || beforeStart || futureDate;
  els.dailyTransferButton.textContent = completed ? "Reconciliation ပြင်ပြီး Update လုပ်မယ်" : "Daily Transfer လုပ်မယ်";
  if (sourceChanged) {
    els.dailyTransferStatus.textContent = "Transfer ပြီးနောက် စာရင်းပြောင်းထားသည်";
    els.dailyTransferStatus.dataset.state = "error";
  } else if (completed) {
    els.dailyTransferStatus.textContent = `${completed.updatedBy || completed.createdBy || "Admin"} · Transfer ပြီး / Edit ရ`;
    els.dailyTransferStatus.dataset.state = "ok";
  } else if (beforeStart) {
    els.dailyTransferStatus.textContent = `${ADMIN_CASH_START_DATE} မှစတင်ပါ`;
    els.dailyTransferStatus.dataset.state = "error";
  } else if (futureDate) {
    els.dailyTransferStatus.textContent = "အနာဂတ်ရက်ကို Transfer မလုပ်နိုင်ပါ";
    els.dailyTransferStatus.dataset.state = "error";
  } else {
    els.dailyTransferStatus.textContent = "စာရင်းကိုက်လျှင် Transfer နှိပ်ပါ";
    els.dailyTransferStatus.dataset.state = "";
  }
  els.dailyTransferPreview.querySelectorAll("[data-daily-transfer-adjustment], [data-daily-transfer-note]").forEach((input) => {
    input.addEventListener("input", () => {
      updateDailyTransferPreviewTotals();
      els.dailyTransferStatus.textContent = completed ? "ပြင်ဆင်ထားသည် · Update နှိပ်ပါ" : "Adjustment ထည့်ထားသည်";
      els.dailyTransferStatus.dataset.state = "";
    });
  });
}

function transferDailySummary() {
  if (currentStaff()?.role !== "admin" || reportMode !== "day") return;
  const transferDate = els.summaryDate.value || today;
  if (transferDate < ADMIN_CASH_START_DATE || transferDate > today) return;
  const existing = dailyTransferForDate(transferDate);
  const rows = dailyTransferRowsFromEditor(transferDate)
    .filter((row) => row.received !== 0 || row.expense !== 0 || row.adjustment !== 0);
  if (!rows.length) return;
  const totalReceived = rows.reduce((sum, row) => sum + row.received, 0);
  const totalExpense = rows.reduce((sum, row) => sum + row.expense, 0);
  const totalAdjustment = rows.reduce((sum, row) => sum + row.adjustment, 0);
  const totalNet = totalReceived - totalExpense + totalAdjustment;
  const actionLabel = existing ? "Reconciliation ကိုပြင်ပြီး Cash Management စာရင်း Update လုပ်မည်" : "စာရင်းကို Cash Management သို့ Transfer လုပ်မည်";
  const ok = confirm(`${transferDate} ${actionLabel}။\nReceived ${money(totalReceived)} - Expense ${money(totalExpense)} + Adjustment ${money(totalAdjustment)} = Net ${money(totalNet)}\nသေချာပါသလား?`);
  if (!ok) return;

  const transferId = `daily-transfer-${transferDate}`;
  const now = new Date().toISOString();
  const createdAt = existing?.createdAt || now;
  const createdBy = currentStaff()?.name || "Admin";
  const ledgerRows = [];
  rows.forEach((row) => {
    if (row.expense > 0) {
      ledgerRows.push({
        id: `${transferId}-${row.businessChannel}-expense`,
        saleDate: transferDate,
        settlementType: "expense_shortfall",
        businessChannel: row.businessChannel,
        amount: row.expense,
        note: `Daily Transfer ${transferDate} · Expense အရင်နုတ်`,
        dailyTransferId: transferId,
        createdAt,
        updatedAt: now,
        createdBy,
      });
    }
    if (row.received > 0) {
      ledgerRows.push({
        id: `${transferId}-${row.businessChannel}-received`,
        saleDate: transferDate,
        settlementType: "deposit",
        businessChannel: row.businessChannel,
        amount: row.received,
        note: `Daily Transfer ${transferDate} · Received ပေါင်း`,
        dailyTransferId: transferId,
        createdAt,
        updatedAt: now,
        createdBy,
      });
    }
    if (row.adjustment !== 0) {
      ledgerRows.push({
        id: `${transferId}-${row.businessChannel}-adjustment`,
        saleDate: transferDate,
        settlementType: row.adjustment < 0 ? "expense_shortfall" : "deposit",
        businessChannel: row.businessChannel,
        amount: Math.abs(row.adjustment),
        note: `Daily Reconciliation Adjustment · ${row.adjustmentNote || (row.adjustment < 0 ? "လျော့ငွေ" : "အမည်မသိအဝင်")}`,
        dailyTransferId: transferId,
        createdAt,
        updatedAt: now,
        createdBy,
      });
    }
  });
  state.adminDailyCashSales = state.adminDailyCashSales.filter((item) => item.dailyTransferId !== transferId);
  state.adminDailyCashSales.unshift(...ledgerRows);
  state.adminDailyTransfers = state.adminDailyTransfers.filter((item) => item.id !== transferId);
  state.adminDailyTransfers.unshift({
    id: transferId,
    transferDate,
    rows,
    totalReceived,
    totalExpense,
    totalAdjustment,
    totalNet,
    createdAt,
    createdBy: existing?.createdBy || createdBy,
    updatedAt: now,
    updatedBy: createdBy,
  });
  saveState();
  renderAll();
}

function renderSummary() {
  const sales = state.sales.filter((sale) => isInPeriod(saleCostDate(sale)));
  const expenses = state.expenses.filter((expense) => isInPeriod(expense.expenseDate));
  const payments = periodPayments();
  const cashReceived = paymentTotal(payments);
  const cogs = soldItemCostForSales(sales);
  const expenseTotal = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);

  els.summarySale.textContent = money(cashReceived);
  els.summaryCost.textContent = money(cogs);
  els.summaryExpense.textContent = money(expenseTotal);
  els.summaryProfit.textContent = money(cashReceived - cogs - expenseTotal);

  const chocolate = chocolateSalesSummary(sales);
  els.summaryChocolateSales.textContent = money(chocolate.sales);
  els.summaryChocolateCost.textContent = money(chocolate.cost);
  els.summaryChocolateProfit.textContent = money(chocolate.profit);
  els.summaryChocolateProfit.closest("article")?.classList.toggle("is-negative", chocolate.profit < 0);

  renderPaymentSummary(payments);
  renderExpenseCategorySummary(expenses);
  renderExpensePaymentSummary(expenses);
  renderReportInsights();
  renderDailyTransferPanel();
}

function shiftSummaryDate(dayOffset) {
  const value = els.summaryDate.value || today;
  const parts = value.split("-").map(Number);
  if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return;
  const nextDate = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  nextDate.setUTCDate(nextDate.getUTCDate() + Number(dayOffset || 0));
  els.summaryDate.value = nextDate.toISOString().slice(0, 10);
  renderSummary();
}

function financeRowsAfterOpening(rows, account, dateKey) {
  if (!account.openingDate) return rows;
  return rows.filter((row) => String(row[dateKey] || "") >= account.openingDate);
}

function payablePaid(payable) {
  return (payable.payments || []).reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
}

function payableBalance(payable) {
  return Math.max(0, Number(payable.totalAmount || 0) - payablePaid(payable));
}

function allPayablePayments() {
  return state.financePayables.flatMap((payable) =>
    (payable.payments || []).map((payment) => ({
      ...payment,
      payableId: payable.id,
      supplier: payable.supplier,
      description: payable.description,
    }))
  );
}

function financeAccountSnapshot(account) {
  const payments = financeRowsAfterOpening(
    allPayments().filter((payment) => payment.paymentType === account.name),
    account,
    "paymentDate"
  );
  const expenses = financeRowsAfterOpening(
    state.expenses.filter((expense) => expensePaidBy(expense) === account.name),
    account,
    "expenseDate"
  );
  const received = paymentTotal(payments);
  const outgoing = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const opening = Number(account.openingBalance || 0);
  return { opening, received, outgoing, balance: opening + received - outgoing };
}

function currentInventoryValue(stockItems = state.stock) {
  const totals = { bouquetCash: 0, skuCost: 0 };
  for (const item of stockItems) {
    if (isCashInventoryItem(item) || normalizeCode(item.productCode || "").startsWith("MM")) continue;
    if (item.itemType === "sku") {
      totals.skuCost += Number(item.quantityAvailable || 0) * skuInventoryUnitCost(item);
    } else if (item.status !== "sold") {
      totals.bouquetCash += stockUnitCost(item);
    }
  }
  totals.skuCost = Math.round(totals.skuCost);
  return totals;
}

function financePeriodLabel(monthValue) {
  if (!/^\d{4}-\d{2}$/.test(monthValue || "")) return "All records";
  const [year, month] = monthValue.split("-").map(Number);
  return new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(new Date(year, month - 1, 1));
}

function renderFinanceOpeningForm(accountName = els.financeOpeningAccount?.value) {
  if (!els.financeOpeningForm) return;
  const account = state.financeAccounts.find((item) => item.name === accountName) || state.financeAccounts[0];
  if (!account) return;
  els.financeOpeningAccount.value = account.name;
  els.financeOpeningForm.openingDate.value = account.openingDate || "";
  els.financeOpeningForm.openingBalance.value = Number(account.openingBalance || 0);
}

function renderFinancePayables() {
  if (!els.financePayableRows) return;
  const rows = state.sales
    .filter((sale) => voucherCostPayable(sale) > 0)
    .slice()
    .sort((a, b) => String(fulfillmentDueDate(a)).localeCompare(String(fulfillmentDueDate(b))));
  els.financePayableStatus.textContent = `${rows.length} open`;

  els.financePayableRows.innerHTML = rows.length
    ? rows
        .map((sale) => {
          const dueDate = fulfillmentDueDate(sale);
          const isOverdue = isFulfillmentOverdue(sale);
          return `
            <tr class="${isOverdue ? "payable-overdue" : ""}">
              <td>${voucherPopupButton(sale)}<br><span class="muted">${escapeHtml(sale.salePerson || "-")} · ${escapeHtml(sale.saleDate || "-")}</span></td>
              <td>${escapeHtml(dueDate || "-")}</td>
              <td>${money(sale.totalPrice)}</td>
              <td><strong>${money(voucherCostPayable(sale))}</strong></td>
              <td><span class="stock-badge sold">${isOverdue ? "Overdue" : "Open"}</span></td>
            </tr>`;
        })
        .join("")
    : `<tr><td colspan="5"><div class="empty">ပစ္စည်းမပေးရသေးတဲ့ Voucher Cost မရှိပါ</div></td></tr>`;
}

function renderAccountantFinanceDetails() {
  if (!els.financeAccountantReceivableRows || !els.financeAccountantPayableRows) return;

  const receivableRows = state.sales
    .filter((sale) => saleBalance(sale) > 0)
    .slice()
    .sort((a, b) => String(fulfillmentDueDate(a)).localeCompare(String(fulfillmentDueDate(b))));
  els.financeAccountantReceivableRows.innerHTML = receivableRows.length
    ? receivableRows
        .map(
          (sale) => `
            <tr>
               <td>${voucherPopupButton(sale)}<br><span class="muted">${escapeHtml(sale.saleDate || "-")} · ${escapeHtml(sale.salePerson || "-")}</span></td>
              <td>${escapeHtml(sale.customerName || "-")}${sale.customerPhone ? `<br><span class="muted">${escapeHtml(sale.customerPhone)}</span>` : ""}</td>
              <td>${escapeHtml(fulfillmentDueDate(sale) || "-")}</td>
              <td>${money(sale.totalPrice)}</td>
              <td>${money(salePaid(sale))}</td>
              <td><strong class="receivable-balance">${money(saleBalance(sale))}</strong></td>
            </tr>`
        )
        .join("")
    : `<tr><td colspan="6"><div class="empty">Receivable Voucher မရှိပါ</div></td></tr>`;

  const payableRows = state.sales
    .filter((sale) => voucherCostPayable(sale) > 0)
    .slice()
    .sort((a, b) => String(fulfillmentDueDate(a)).localeCompare(String(fulfillmentDueDate(b))));
  els.financeAccountantPayableRows.innerHTML = payableRows.length
    ? payableRows
        .map(
          (sale) => `
            <tr>
               <td>${voucherPopupButton(sale)}<br><span class="muted">${escapeHtml(sale.saleDate || "-")} · ${escapeHtml(sale.salePerson || "-")}</span></td>
              <td>${escapeHtml(sale.customerName || "-")}</td>
              <td>${escapeHtml(fulfillmentDueDate(sale) || "-")}</td>
              <td>${money(sale.totalPrice)}</td>
              <td><strong>${money(voucherCostPayable(sale))}</strong></td>
            </tr>`
        )
        .join("")
    : `<tr><td colspan="5"><div class="empty">Payable Voucher မရှိပါ</div></td></tr>`;
}

function addFinancePayable(form) {
  const totalAmount = Number(form.totalAmount.value || 0);
  if (totalAmount <= 0) return;
  state.financePayables.unshift({
    id: uid("payable"),
    orderDate: form.orderDate.value || today,
    dueDate: form.dueDate.value || "",
    supplier: form.supplier.value.trim(),
    description: form.description.value.trim(),
    totalAmount,
    payments: [],
    createdAt: new Date().toISOString(),
  });
  saveState();
  form.reset();
  form.orderDate.value = today;
  renderFinance();
}

function addFinancePayablePayment(form) {
  const payable = state.financePayables.find((item) => item.id === form.payableId.value);
  const amount = Number(form.amount.value || 0);
  if (!payable || amount <= 0) return;
  const balance = payableBalance(payable);
  if (amount > balance) {
    alert(`ပေးရန်ကျန် ${money(balance)} ထက် မကျော်ရပါ`);
    return;
  }
  payable.payments.push({
    id: uid("payable-payment"),
    paymentDate: form.paymentDate.value || today,
    account: form.account.value || "Cash",
    amount,
  });
  saveState();
  form.amount.value = "";
  form.paymentDate.value = today;
  renderFinance();
}

function deleteFinancePayable(id) {
  const payable = state.financePayables.find((item) => item.id === id);
  if (!payable) return;
  const ok = confirm(`${payable.supplier} · ${payable.description} payable record ကိုဖျက်မည်။ သေချာပါသလား?`);
  if (!ok) return;
  state.financePayables = state.financePayables.filter((item) => item.id !== id);
  saveState();
  renderFinance();
}

function renderFinance() {
  if (!els.financeMonth || !els.financeAccountRows) return;
  const month = els.financeMonth.value || currentMonth;
  const sales = state.sales.filter((sale) => saleCostDate(sale).slice(0, 7) === month);
  const expenses = state.expenses.filter((expense) => String(expense.expenseDate || "").slice(0, 7) === month);
  const payments = allPayments().filter((payment) => String(payment.paymentDate || "").slice(0, 7) === month);
  const cashReceived = paymentTotal(payments);
  const cogs = soldItemCostForSales(sales);
  const expenseTotal = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  const grossProfit = cashReceived - cogs;
  const netProfit = grossProfit - expenseTotal;
  const receivable = state.sales.reduce((sum, sale) => sum + saleBalance(sale), 0);
  const payable = state.sales.reduce((sum, sale) => sum + voucherCostPayable(sale), 0);
  const netPosition = receivable - payable;
  const accountRows = state.financeAccounts.map((account) => ({ account, ...financeAccountSnapshot(account) }));
  const accountTotal = accountRows.reduce((sum, row) => sum + row.balance, 0);

  els.financeAccountsTotal.textContent = money(accountTotal);
  els.financeRevenue.textContent = money(cashReceived);
  els.financeGrossProfit.textContent = money(grossProfit);
  els.financeNetProfit.textContent = money(netProfit);
  els.financeReceivable.textContent = money(receivable);
  els.financePayable.textContent = money(payable);
  els.financeNetPosition.textContent = money(netPosition);
  const { bouquetCash, skuCost } = currentInventoryValue();
  els.financeInventoryValue.textContent = money(bouquetCash + skuCost);
  els.financeInventoryBouquetCash.textContent = money(bouquetCash);
  els.financeInventorySkuCost.textContent = money(skuCost);
  els.pnlRevenue.textContent = money(cashReceived);
  els.pnlCogs.textContent = money(cogs);
  els.pnlGrossProfit.textContent = money(grossProfit);
  els.pnlExpense.textContent = money(expenseTotal);
  els.pnlNetProfit.textContent = money(netProfit);
  els.financePnlPeriod.textContent = financePeriodLabel(month);

  document.querySelector(".finance-metric--balance")?.classList.toggle("is-negative", accountTotal < 0);
  document.querySelector(".finance-metric--profit")?.classList.toggle("is-negative", netProfit < 0);
  document.querySelector(".finance-metric--position")?.classList.toggle("is-negative", netPosition < 0);
  els.pnlNetProfit.closest(".pnl-total")?.classList.toggle("is-negative", netProfit < 0);

  els.financeAccountRows.innerHTML = accountRows
    .map(
      ({ account, opening, received, outgoing, balance }) => `
        <tr class="${balance < 0 ? "is-negative" : ""}">
          <td><span class="finance-account-name"><strong>${escapeHtml(account.name)}</strong><small>${account.openingDate ? `From ${escapeHtml(account.openingDate)}` : "All records"}</small></span></td>
          <td>${money(opening)}</td>
          <td>${money(received)}</td>
          <td>${money(outgoing)}</td>
          <td>${money(balance)}</td>
        </tr>`
    )
    .join("");

  const expenseGrouped = groupSum(expenses, (expense) => expenseCategoryName(expense.category), (expense) => expense.amount);
  const expenseEntries = Object.entries(expenseGrouped).sort((a, b) => Number(b[1]) - Number(a[1]));
  els.financeExpenseBreakdown.innerHTML = expenseEntries.length
    ? expenseEntries
        .map(([category, amount]) => `<div class="mini-row"><span>${escapeHtml(category)}</span><strong>${money(amount)}</strong></div>`)
        .join("")
    : `<div class="empty">ဒီလအတွက် expense record မရှိသေးပါ</div>`;

  if (!els.financeOpeningAccount.options.length) {
    populateSelect(
      els.financeOpeningAccount,
      state.financeAccounts.map((account) => ({ value: account.name, label: account.name }))
    );
    renderFinanceOpeningForm(state.financeAccounts[0]?.name);
  }
  renderAccountantFinanceDetails();
  renderFinancePayables();
}

function saveFinanceOpeningBalance(form) {
  const account = state.financeAccounts.find((item) => item.name === form.account.value);
  if (!account) return;
  account.openingDate = form.openingDate.value || "";
  account.openingBalance = Number(form.openingBalance.value || 0);
  saveState();
  renderFinance();
}

function soldCostItemGroup(item, stockLookup = buildStockCostLookup(state.stock)) {
  if (!item) return "bouquet";
  const code = normalizeCode(item.productCode || "");
  const stockItem =
    (item.stockId && stockLookup.firstById.get(item.stockId)) || (code && stockLookup.firstByCode.get(code));
  if (code.startsWith("MM") || isCashInventoryItem(stockItem)) return "bouquet-cash";
  if (item.type === "sku_stock" || stockItem?.itemType === "sku") return "sku";
  if (isChocolateSaleItem(item, stockItem ? [stockItem] : [])) return "sku";
  if (Number(stockItem?.cashValue || 0) > 0 || isMoneyBouquetCategory(stockItem?.category) ||
      (!stockItem && Number(item.pendingBouquetCash || 0) > 0)) return "bouquet-cash";
  return "bouquet";
}

function isChocolateSaleItem(item, stockItems = state.stock) {
  const code = normalizeCode(item?.productCode || "");
  const stockItem =
    (item?.stockId && stockItems.find((stock) => stock.id === item.stockId)) ||
    stockItems.find((stock) => normalizeCode(stock.productCode) === code);
  // A linked inventory item's category is authoritative. Floral bouquets can
  // legitimately mention chocolate in their description (for example a
  // chocolate bouquet), but they must not be reported as retail chocolate
  // sales. Description matching is only a fallback for unlinked/manual items.
  if (stockItem) return isChocolateCategory(stockItem) || normalizeCode(stockItem.productCode).startsWith("CT");

  const productText = String(item?.description || "").toLowerCase();
  return (
    code.startsWith("CT") ||
    ["chocolate", "ချောကလက်", "ချောကလပ်", "ချောကလတ်", "kitkat", "kit kat"].some((keyword) =>
      productText.includes(keyword)
    )
  );
}

function chocolateSalesSummary(sales, stockItems = state.stock) {
  const stockLookup = buildStockCostLookup(stockItems);
  const totals = { sales: 0, cost: 0, profit: 0, quantity: 0 };
  (sales || []).forEach((sale) => {
    const items = sale.items || [];
    const subtotal = Number(sale.subtotal ?? items.reduce((sum, item) => sum + Number(item.price || 0), 0));
    const netTotal = Math.max(0, Number(sale.totalPrice ?? subtotal));
    const discountFactor = subtotal > 0 ? Math.min(1, netTotal / subtotal) : 1;
    items.filter((item) => isChocolateSaleItem(item, stockItems)).forEach((item) => {
      const quantity = Math.max(1, Number(item.quantity || 1));
      const grossRevenue = Number(item.price ?? Number(item.unitPrice || 0) * quantity);
      const netRevenue = Math.round(Math.max(0, grossRevenue) * discountFactor);
      totals.sales += netRevenue;
      totals.cost += saleItemCost(item, stockItems, stockLookup);
      totals.quantity += quantity;
    });
  });
  totals.profit = totals.sales - totals.cost;
  return totals;
}

function soldCostGroupTable(group) {
  const subtotal = group.rows.reduce((sum, row) => sum + Number(row.cost || 0), 0);
  return `
    <section class="sold-cost-group sold-cost-group--${group.key}" aria-labelledby="soldCostGroup-${group.key}">
      <div class="sold-cost-group-heading">
        <div>
          <span class="sold-cost-group-icon" aria-hidden="true">${lucideMarkup(group.icon)}</span>
          <div>
            <h3 id="soldCostGroup-${group.key}">${escapeHtml(group.label)}</h3>
            <p>${group.rows.length} item</p>
          </div>
        </div>
        <strong>${money(subtotal)}</strong>
      </div>
      <div class="table-wrap">
        <table class="compact-record-table">
          <thead><tr><th>Voucher</th><th>Date</th><th>Product Code</th><th>Item</th><th>COGS</th></tr></thead>
          <tbody>${group.rows.map(({ sale, item, cost }) => `
            <tr>
              <td>${voucherPopupButton(sale)}</td>
              <td>${escapeHtml(saleCostDate(sale))}</td>
              <td><strong>${escapeHtml(item?.productCode || "-")}</strong></td>
              <td>${escapeHtml(item?.description || "Legacy voucher cost")}</td>
              <td><strong>${item?.costSource === "sku-unverified" && !cost ? "—" : money(cost)}</strong>
                ${item?.costSource === "sku-unverified" ? `<br>${saleItemCostLabel(item)}` : ""}</td>
            </tr>`).join("")}</tbody>
          <tfoot><tr><th colspan="4">${escapeHtml(group.label)} Subtotal</th><th>${money(subtotal)}</th></tr></tfoot>
        </table>
      </div>
    </section>`;
}

function openSoldCostDetails() {
  const stockLookup = buildStockCostLookup(state.stock);
  const sales = state.sales
    .filter((sale) => isInPeriod(saleCostDate(sale)))
    .sort((a, b) => byDateDesc(a, b, "saleDate"));
  const rows = sales.flatMap((sale) => {
    const itemRows = (sale.items || [])
      .map((item) => ({ sale, item, cost: saleItemCost(item, state.stock, stockLookup) }))
      .filter((row) => row.cost > 0 || row.item.costSource === "sku-unverified");
    if (itemRows.length) return itemRows;
    const legacyCost = saleProductionCost(sale);
    return legacyCost > 0 ? [{ sale, item: null, cost: legacyCost }] : [];
  });
  rows.sort((a, b) =>
    String(a.sale.voucherNumber || "").localeCompare(String(b.sale.voucherNumber || ""), undefined, { numeric: true, sensitivity: "base" }) ||
    String(a.sale.voucherNumber || "").localeCompare(String(b.sale.voucherNumber || "")) ||
    String(a.item?.productCode || "").localeCompare(String(b.item?.productCode || ""), undefined, { numeric: true, sensitivity: "base" })
  );
  const total = rows.reduce((sum, row) => sum + Number(row.cost || 0), 0);
  const rowsByGroup = { bouquet: [], "bouquet-cash": [], sku: [] };
  rows.forEach((row) => rowsByGroup[soldCostItemGroup(row.item, stockLookup)].push(row));
  const groups = [
    {
      key: "bouquet",
      label: "ပန်းစည်း",
      icon: "flower-2",
      rows: rowsByGroup.bouquet,
    },
    {
      key: "bouquet-cash",
      label: "ပန်းစည်းထဲထည့်ငွေ",
      icon: "banknote",
      rows: rowsByGroup["bouquet-cash"],
    },
    {
      key: "sku",
      label: "SKU ပစ္စည်းများ",
      icon: "package",
      rows: rowsByGroup.sku,
    },
  ].filter((group) => group.rows.length);
  els.soldCostBody.innerHTML = rows.length
    ? `<div class="sold-cost-groups">
        ${groups.map(soldCostGroupTable).join("")}
        <div class="sold-cost-grand-total"><span>Total Cost of Goods Sold</span><strong>${money(total)}</strong></div>
      </div>`
    : `<div class="empty">ရွေးထားသောကာလအတွက် Cost of Goods Sold မရှိသေးပါ</div>`;
  openModal(els.soldCostModal);
}

function periodStockItems() {
  return state.stock.filter((item) => isInPeriod(item.productionDate));
}

function topEntry(grouped, fallback = "-") {
  const entries = Object.entries(grouped).sort((a, b) => Number(b[1].total || b[1].count || b[1]) - Number(a[1].total || a[1].count || a[1]));
  return entries[0] || [fallback, { total: 0, count: 0 }];
}

function renderReportInsights() {
  if (!els.reportInsightGrid) return;
  els.reportInsightGrid.innerHTML = "";
}

function renderPaymentSummary(payments) {
  const grouped = payments.reduce((map, payment) => {
    map[payment.paymentType] = (map[payment.paymentType] || 0) + Number(payment.amount || 0);
    return map;
  }, {});

  const entries = Object.entries(grouped).sort((a, b) => b[1] - a[1]);
  els.paymentSummary.innerHTML = entries.length
    ? entries
        .map(
          ([type, total]) =>
            `<button class="mini-row payment-type-row" type="button" data-payment-type="${escapeHtml(type)}"><span>${escapeHtml(type)}</span><strong>${money(total)}</strong></button>`
        )
        .join("")
    : `<div class="empty">ဒီ period အတွက် payment record မရှိသေးပါ</div>`;
  renderPaymentDetailList(payments, entries[0]?.[0] || "");
}

function renderExpensePaymentSummary(expenses) {
  if (!els.reportExpensePaymentSummary) return;
  const entries = Object.entries(expenseTotalsByPayment(expenses)).sort((a, b) => Number(b[1]) - Number(a[1]));
  els.reportExpensePaymentSummary.innerHTML = entries.length
    ? entries
        .map(([type, total]) => `<div class="mini-row"><span>${escapeHtml(type)}</span><strong>${money(total)}</strong></div>`)
        .join("")
    : `<div class="empty">ဒီ period အတွက် expense outgoing မရှိသေးပါ</div>`;
}

function renderExpenseCategorySummary(expenses) {
  if (!els.reportExpenseCategorySummary) return;
  const entries = Object.entries(expenseTotalsByCategory(expenses)).sort((a, b) => Number(b[1]) - Number(a[1]));
  els.reportExpenseCategorySummary.innerHTML = entries.length
    ? entries
        .map(([category, total]) => `<div class="mini-row"><span>${escapeHtml(category)}</span><strong>${money(total)}</strong></div>`)
        .join("")
    : `<div class="empty">ဒီ period အတွက် expense category မရှိသေးပါ</div>`;
}

function renderPaymentDetailList(payments, paymentType = "", visibleCount = 50) {
  if (!paymentType) {
    els.paymentDetailList.innerHTML = "";
    return;
  }

  const rows = payments
    .filter((payment) => payment.paymentType === paymentType)
    .sort((a, b) => byDateDesc(a, b, "paymentDate"));
  els.paymentDetailList.innerHTML = rows.length
    ? [
        `<h3>${escapeHtml(paymentType)} Voucher Breakdown</h3>`,
        ...rows.slice(0, visibleCount).map(
          (payment) =>
            `<button class="mini-row payment-voucher-row" type="button" data-summary-voucher="${payment.saleId}">
              <span>${escapeHtml(payment.paymentDate)} • ${escapeHtml(payment.voucherNumber)}<br>${escapeHtml(payment.salePerson || "-")}</span>
              <strong>${money(payment.amount)}</strong>
            </button>`
        ),
        ...(rows.length > visibleCount ? [`<button class="button secondary" type="button" data-more-report-payments="${escapeHtml(paymentType)}" data-payment-count="${visibleCount + 50}">နောက်ထပ်ကြည့်ရန် · ${visibleCount}/${rows.length}</button>`] : []),
      ].join("")
    : "";
}

function openPaymentHistoryModal(saleId, editPayments = false) {
  const sale = pageDataEnabled && !hasPageWorkspace()
    ? voucherPageResult?.sales.find((item) => item.id === saleId)
    : state.sales.find((item) => item.id === saleId);
  if (!sale) return;
  els.paymentHistoryTitle.textContent = `${sale.voucherNumber || "Voucher"} အကျဉ်းချုပ်`;

  const paymentRows = (sale.payments || [])
    .slice()
    .sort((a, b) => String(a.paymentDate || "").localeCompare(String(b.paymentDate || "")))
    .map(
      (payment) =>
        editPayments
          ? `
            <div class="payment-edit-row" data-payment-row="${payment.id}">
              ${paymentKindBadge(payment, sale)}
              <input type="date" value="${escapeHtml(payment.paymentDate)}" data-payment-field="paymentDate" aria-label="Payment date" />
              <select data-payment-field="paymentType" aria-label="Payment type">
                ${paymentTypes
                  .map((type) => `<option ${payment.paymentType === type ? "selected" : ""}>${type}</option>`)
                  .join("")}
              </select>
              <input type="number" min="1" step="1" value="${Number(payment.amount || 0)}" data-payment-field="amount" aria-label="Payment amount" />
              <div class="payment-edit-actions">
                <button class="button secondary" type="button" data-modal-save-payment="${payment.id}" data-sale-id="${sale.id}">Payment သိမ်းမယ်</button>
                <button class="icon-button danger" type="button" data-modal-delete-payment="${payment.id}" data-sale-id="${sale.id}" title="Delete payment">${lucideMarkup("trash-2")}</button>
              </div>
            </div>
          `
          : `
            <div class="payment-history-row">
              <span>${paymentKindBadge(payment, sale)}<br>${escapeHtml(payment.paymentDate)}<br><small>${escapeHtml(payment.paymentType)}</small></span>
              <strong>${money(payment.amount)}</strong>
            </div>
          `
    )
    .join("");

  const itemRows = voucherItemGroups(sale.items, state.productionOrders, sale.id)
    .map(({ item }) => {
      const order = productionOrderForSaleItem(item, sale.voucherNumber, sale.id);
      const description = `${escapeHtml(saleItemCodeText(item))} - ${escapeHtml(item.description)} (${escapeHtml(item.quantity || 1)})`;
      return order ? `${description}<br>${productionOrderBadge(order)}` : description;
    })
    .join("<br>");

  els.paymentHistoryBody.innerHTML = `
    <div class="payment-history-summary">
      <strong>${escapeHtml(sale.voucherNumber)}</strong>
      <span>${escapeHtml(sale.saleDate)} • ${escapeHtml(sale.salePerson || "-")}</span>
      ${sale.customerName ? `<span>Customer: ${escapeHtml(sale.customerName)}${sale.customerPhone ? ` • ${escapeHtml(sale.customerPhone)}` : ""}</span>` : ""}
      ${sale.customerAddress ? `<span>Contact / Address: ${escapeHtml(sale.customerAddress)}</span>` : ""}
      <span>Pickup / Delivery: ${escapeHtml(fulfillmentDueDate(sale) || "-")} • ${escapeHtml(fulfillmentMethodLabel(sale.fulfillmentMethod))} • ${escapeHtml(fulfillmentStatusLabel(sale.fulfillmentStatus))}</span>
      <small>${itemRows || "-"}</small>
      ${Number(sale.discountAmount || 0) > 0 ? `<small>Discount: ${money(sale.discountAmount)}${sale.discountReason ? ` • ${escapeHtml(sale.discountReason)}` : ""}</small>` : ""}
      ${sale.note ? `<small>Note: ${escapeHtml(sale.note)}</small>` : ""}
      ${staffSessionEnabled && hasPermission("expense") ? '<small data-voucher-delivery-expense hidden></small>' : ""}
      ${
        hasPermission("sale")
          ? `<div class="payment-popup-actions">
              <button class="button secondary" type="button" data-modal-edit-voucher="${sale.id}">Voucher ပြင်မယ်</button>
              <button class="button ghost" type="button" data-modal-edit-payments="${sale.id}">
                ${editPayments ? "Payment စာရင်းသာ ကြည့်မယ်" : "Payment ပြင်မယ်"}
              </button>
            </div>`
          : ""
      }
    </div>
    <div class="payment-history-totals">
      ${Number(sale.discountAmount || 0) > 0 ? `<div><span>Subtotal</span><strong>${money(sale.subtotal)}</strong></div><div><span>Discount</span><strong>− ${money(sale.discountAmount)}</strong></div>` : ""}
      <div><span>Total</span><strong>${money(sale.totalPrice)}</strong></div>
      <div><span>Paid</span><strong>${money(salePaid(sale))}</strong></div>
      <div><span>Balance</span><strong>${money(saleBalance(sale))}</strong></div>
    </div>
    <div class="payment-history-list">
      ${paymentRows || `<div class="empty">Payment မရှိသေးပါ</div>`}
    </div>
  `;
  const delivery = els.paymentHistoryBody.querySelector("[data-voucher-delivery-expense]");
  if (delivery) {
    const showExpense = (expense) => {
      if (!expense) return;
      delivery.textContent = `Customer Deli ခ ${money(expense.deliveryCharge)} · Rider ပေးငွေ ${money(expense.amount)} · ကွာဟချက် ${money(expense.amount - expense.deliveryCharge)}${expense.deliveryReason ? ` · ${expense.deliveryReason}` : ""}`;
      delivery.hidden = false;
    };
    if (pageDataEnabled && !hasPageWorkspace()) {
      void fetch(`/api/delivery-expense?saleId=${encodeURIComponent(sale.id)}`, { cache: "no-store" })
        .then((response) => response.ok ? response.json() : null)
        .then((result) => showExpense(result?.expense))
        .catch(() => {});
    } else {
      showExpense(state.expenses.find((expense) => expense.deliverySaleId === sale.id));
    }
  }
  openModal(els.paymentHistoryModal);
}

function renderPerformanceSummary(sales) {
  const salesByStaff = sales.reduce((map, sale) => {
    if (!map[sale.salePerson]) map[sale.salePerson] = { count: 0, total: 0 };
    map[sale.salePerson].count += 1;
    map[sale.salePerson].total += Number(sale.totalPrice || 0);
    return map;
  }, {});

  const productionByStaff = state.stock.filter((item) => isInPeriod(item.productionDate)).reduce((map, item) => {
    if (!map[item.florist]) map[item.florist] = { count: 0, cost: 0 };
    map[item.florist].count += 1;
    map[item.florist].cost += stockUnitCost(item);
    return map;
  }, {});

  const saleRows = Object.entries(salesByStaff).map(
    ([staff, data]) => `<div class="mini-row"><span>Sale - ${escapeHtml(staff)} (${data.count})</span><strong>${money(data.total)}</strong></div>`
  );
  const productionRows = Object.entries(productionByStaff).map(
    ([staff, data]) => `<div class="mini-row"><span>Florist - ${escapeHtml(staff)}</span><strong>${data.count} pcs</strong></div>`
  );

  els.performanceSummary.innerHTML =
    saleRows.length || productionRows.length
      ? [...saleRows, ...productionRows].join("")
      : `<div class="empty">ဒီ period အတွက် staff performance မရှိသေးပါ</div>`;
}

function staffAccessFormHtml(staff) {
  if (!staffUsernameLogin) return "";
  const username = staffAccessModule.staffUsername(staff);
  const selected = new Set(staff.pageAccess || defaultStaffPages(staff.role));
  return `<details class="staff-page-access">
    <summary>Username / Page Access</summary>
    <form data-staff-access="${escapeHtml(staff.id)}" autocomplete="off">
      <label>Username <input name="username" value="${escapeHtml(username)}" maxlength="64" autocapitalize="none" required /></label>
      ${staff.role === "admin" ? "<p>Admin · Page အားလုံး</p>" : `<fieldset class="staff-page-options">
        <legend>ဝင်ခွင့်ရှိမည့် Page များ</legend>
        ${Object.entries(staffAccessModule.staffAssignablePages).map(([page, label]) => `
          <label><input type="checkbox" name="page" value="${page}"${selected.has(page) ? " checked" : ""} /> ${escapeHtml(label)}</label>`).join("")}
      </fieldset>`}
      <button type="submit" class="button secondary">Access သိမ်းမယ်</button>
    </form>
  </details>`;
}

function renderSettings() {
  els.staffList.innerHTML = activeStaff()
    .map(
      (staff) => `
        <div class="mini-row">
          <span>${escapeHtml(staff.name)}<br>${escapeHtml(roleLabels[staff.role])}
            ${staffUsernameLogin ? `<br><small>${escapeHtml(staffAccessModule.staffUsername(staff))}</small>` : ""}
          </span>
          <div class="staff-role-controls">
            <select data-staff-role="${staff.id}" ${staff.locked && staff.id === "staff-admin" ? "disabled" : ""}>
              ${Object.entries(roleLabels)
                .map(([role, label]) => `<option value="${role}" ${staff.role === role ? "selected" : ""}>${label}</option>`)
                .join("")}
            </select>
            ${roleHasPermission(staff.role, "sale") ? `
              <select data-staff-sale-person-mode="${escapeHtml(staff.id)}" aria-label="Sale Person setting for ${escapeHtml(staff.name)}">
                <option value="login" ${staffSalePersonMode(staff) === "login" ? "selected" : ""}>Login Name အလိုအလျောက်</option>
                <option value="choose" ${staffSalePersonMode(staff) === "choose" ? "selected" : ""}>Shop Sale — ရောင်းသူရွေးရန်</option>
              </select>
            ` : ""}
          </div>
          <input type="password" data-staff-password="${staff.id}" placeholder="${staff.password || staff.passwordHash || staff.passwordConfigured ? "Password set" : "No password"}" />
          <button class="button secondary tiny-button" type="button" data-save-staff-password="${staff.id}">Save Password</button>
          ${
            staff.locked || staff.id === state.currentStaffId
              ? ""
              : `<button class="icon-button danger" type="button" data-remove-staff="${staff.id}">${lucideMarkup("trash-2")}</button>`
          }
          ${staffAccessFormHtml(staff)}
        </div>
      `
    )
    .join("");

  els.salePersonList.innerHTML = activeSalePersons().length
    ? activeSalePersons()
        .map(
          (person) => `
            <div class="mini-row">
              <span>${escapeHtml(person.name)}</span>
              <button class="icon-button danger" type="button" data-remove-sale-person="${person.id}">${lucideMarkup("trash-2")}</button>
            </div>
          `
        )
        .join("")
    : `<div class="empty">Sale person မရှိသေးပါ</div>`;

  els.categoryList.innerHTML = state.categories
    .map((category) => {
      const subRows = category.subcategories
        .map(
          (subCategory) =>
            `<span class="tag-chip">${escapeHtml(subCategory)} <button type="button" data-remove-subcategory="${category.id}|${escapeHtml(subCategory)}">${lucideMarkup("x")}</button></span>`
        )
        .join("");
      return `
        <div class="mini-row category-row">
          <span><strong>${escapeHtml(category.name)} (${escapeHtml(category.prefix || "-")})</strong><br>${subRows || "<span class='muted'>No sub category</span>"}</span>
          <button class="icon-button danger" type="button" data-remove-category="${category.id}">${lucideMarkup("trash-2")}</button>
        </div>
      `;
    })
    .join("");

  if (els.expenseCategoryList) {
    els.expenseCategoryList.innerHTML = state.expenseCategories.length
      ? state.expenseCategories
          .map(
            (category) => `
              <div class="mini-row">
                <span>${escapeHtml(category)}</span>
                ${category === "Delivery" ? "" : `<div class="row-actions">
                  <button class="icon-button" type="button" data-edit-expense-category="${escapeHtml(category)}" title="Edit expense category" aria-label="Edit ${escapeHtml(category)}">${lucideMarkup("pencil")}</button>
                  <button class="icon-button danger" type="button" data-remove-expense-category="${escapeHtml(category)}" title="Hide from new expenses" aria-label="Hide ${escapeHtml(category)} from new expenses">${lucideMarkup("eye-off")}</button>
                </div>`}
              </div>`
          )
          .join("")
      : `<div class="empty">Expense category မရှိသေးပါ</div>`;
  }
}

function renderHistory() {
  const salesRows = [...state.sales]
    .sort((a, b) => byDateDesc(a, b, "saleDate"))
    .slice(0, 6)
    .map((sale) => {
      const itemCount = sale.items?.length || 0;
      return `<div class="mini-row"><span>${escapeHtml(sale.saleDate)} • ${voucherPopupButton(sale)} (${itemCount} items)<br>${escapeHtml(sale.salePerson)} • Paid ${money(salePaid(sale))} • ${paymentBreakdownText(sale)} • Balance ${money(saleBalance(sale))}</span><strong>${money(sale.totalPrice)}</strong></div>`;
    });

  const expenseRows = [...state.expenses]
    .sort((a, b) => byDateDesc(a, b, "expenseDate"))
    .slice(0, 6)
    .map(
      (expense) =>
        `<div class="mini-row"><span>${escapeHtml(expense.expenseDate)} • ${escapeHtml(expenseCategoryName(expense.category))} • ${escapeHtml(expensePaidBy(expense))}<br>${escapeHtml(expense.description || "-")}</span><strong>${money(expense.amount)}</strong></div>`
    );

  els.salesHistory.innerHTML = salesRows.length ? salesRows.join("") : `<div class="empty">Sale record မရှိသေးပါ</div>`;
  els.expenseHistory.innerHTML = expenseRows.length ? expenseRows.join("") : `<div class="empty">Expense record မရှိသေးပါ</div>`;
}

function inDateRange(date, startDate, endDate) {
  if (!date) return false;
  if (startDate && date < startDate) return false;
  if (endDate && date > endDate) return false;
  return true;
}

function rowsInDateRange(rows, dateKey, startDate, endDate) {
  return rows.filter((row) => inDateRange(row[dateKey], startDate, endDate));
}

function groupSum(rows, keyFn, amountFn) {
  return rows.reduce((map, row) => {
    const key = keyFn(row) || "-";
    map[key] = (map[key] || 0) + Number(amountFn(row) || 0);
    return map;
  }, {});
}

function rowsFromGroupedTotal(grouped, headers = ["Name", "Total"]) {
  return Object.entries(grouped)
    .sort((a, b) => b[1] - a[1])
    .map(([name, total]) => [name, total]);
}

function monthStart(dateValue) {
  return `${dateValue.slice(0, 7)}-01`;
}

function monthEnd(dateValue) {
  const [year, month] = dateValue.slice(0, 7).split("-").map(Number);
  return new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);
}

function previousDate(dateValue) {
  const date = new Date(`${dateValue}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

function isChocolateCategory(item) {
  const category = String(item?.category || "").trim().toLowerCase();
  return category.includes("chocolate") || category.includes("ချောကလက်");
}

function stockValueAt(dateValue, business = state) {
  const stock = business.stock
    .filter((item) => !isCashInventoryItem(item));
  const skuBalances = new Map();
  let total = 0;
  for (const item of stock) {
    if (item.itemType !== "sku") {
      if (item.productionDate <= dateValue && (!item.soldAt || item.soldAt > dateValue)) total += stockUnitCost(item);
      continue;
    }
    const firstDate = item.skuFirstStockDate || item.productionDate || normalizeDateValue(item.createdAt);
    if (firstDate && firstDate > dateValue) continue;
    const quantity = Number(item.quantityAvailable ?? item.quantityTotal ?? 0);
    const balance = { quantity, value: quantity * skuInventoryUnitCost(item) };
    for (const change of item.skuStockChanges || []) {
      if (change.date <= dateValue) continue;
      balance.quantity -= Number(change.quantity || 0);
      balance.value -= Number(change.value || 0);
    }
    skuBalances.set(item.id, balance);
  }
  // Roll current balances back by dated receipts and sales after the report date.
  for (const purchase of business.purchases || []) {
    if (purchase.date <= dateValue) continue;
    for (const line of purchase.items || []) {
      const balance = skuBalances.get(line.stockId);
      if (!balance) continue;
      balance.quantity -= Number(line.quantity || 0);
      balance.value -= Number(line.total ?? Number(line.unitPrice || 0) * Number(line.quantity || 0));
    }
  }
  for (const sale of business.sales || []) {
    if (sale.saleDate <= dateValue) continue;
    for (const line of sale.items || []) {
      const balance = skuBalances.get(line.stockId);
      if (!balance || line.type !== "sku_stock") continue;
      const quantity = Number(line.quantity ?? 1);
      const unitCost = Number(line.skuInventoryUnitCostAtSale ?? line.skuCostAtSale ?? line.unitCost ??
        Number(line.cost || 0) / Math.max(1, quantity));
      balance.quantity += quantity;
      balance.value += unitCost * quantity;
    }
  }
  for (const balance of skuBalances.values()) {
    if (balance.quantity > 0) total += Math.max(0, balance.value);
  }
  return Math.round(total);
}

function stockPurchaseValueInRange(startDate, endDate) {
  return state.purchases
    .filter((purchase) => inDateRange(purchase.date, startDate, endDate))
    .reduce((sum, purchase) => sum + Number(purchase.total || 0), 0);
}

function financialStatementRange(startDate, endDate) {
  const start = startDate || monthStart(today);
  const end = endDate || monthEnd(start);
  return { startDate: start, endDate: end };
}

function csvValue(value) {
  const text = String(value ?? "");
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function exportCellText(value) {
  const text = String(value ?? "");
  return text.startsWith("__SECTION__:") ? text.replace("__SECTION__:", "") : text;
}

function sectionRow(label, width = 3) {
  return [`__SECTION__:${label}`, ...Array(Math.max(0, width - 1)).fill("")];
}

const importFieldSets = {
  stock: [
    ["productCode", "Product Code"],
    ["itemType", "Item Type"],
    ["productionDate", "Production Date"],
    ["description", "Description"],
    ["category", "Category"],
    ["subCategory", "Sub Category"],
    ["paperColor", "Paper Color"],
    ["quantity", "Quantity"],
    ["cashValue", "Bouquet Cash Amount"],
    ["salePrice", "Sale Price"],
    ["florist", "Florist"],
  ],
  sku: [
    ["productCode", "SKU / Product Code"],
    ["productionDate", "Purchase Date"],
    ["description", "Description"],
    ["category", "Category"],
    ["subCategory", "Sub Category"],
    ["quantity", "Quantity"],
    ["unitCost", "Purchase Price / Unit Cost"],
    ["salePrice", "Sale Price"],
  ],
  sales: [
    ["voucherNumber", "Voucher Number"],
    ["saleDate", "Sale Date"],
    ["salePerson", "Sale Person"],
    ["customerName", "Customer Name"],
    ["customerPhone", "Customer Phone"],
    ["customerAddress", "Customer Address"],
    ["productCode", "Product Code"],
    ["description", "Description"],
    ["quantity", "Quantity"],
    ["totalPrice", "Total Price"],
    ["receivedAmount", "Received Amount"],
    ["paymentDate", "Payment Date"],
    ["paymentType", "Payment Type"],
    ["fulfillmentDate", "Pickup / Delivery Date"],
    ["fulfillmentMethod", "Pickup / Delivery Method"],
    ["fulfillmentStatus", "Fulfillment Status"],
    ["note", "Note"],
  ],
  expenses: [
    ["expenseDate", "Expense Date"],
    ["category", "Category"],
    ["description", "Description"],
    ["paidBy", "Payment Method"],
    ["amount", "Amount"],
  ],
};

const importAliases = {
  productCode: ["product code", "code", "productcode", "ကုဒ်", "ပစ္စည်းကုဒ်"],
  itemType: ["type", "item type", "stock type", "အမျိုးအစား"],
  productionDate: ["production date", "purchase date", "date", "ရက်စွဲ", "ထုတ်လုပ်ရက်", "ဝယ်ယူရက်"],
  saleDate: ["sale date", "date", "voucher date", "ရောင်းရက်", "ရက်စွဲ"],
  expenseDate: ["expense date", "date", "ရက်စွဲ"],
  description: ["description", "item", "name", "အမျိုးအမည်", "ပစ္စည်း", "ဖော်ပြချက်"],
  category: ["category", "အမျိုးအစား"],
  subCategory: ["sub category", "subcategory", "sub", "အမျိုးအစားခွဲ"],
  paperColor: ["paper color", "color", "paper", "စက္ကူအရောင်", "အရောင်"],
  cashValue: ["bouquet cash amount", "cash value", "bouquet cash", "ပန်းစည်းထဲထည့်သည့် ငွေသား", "ပန်းစည်းငွေသား"],
  unitCost: ["purchase price", "purchase cost", "unit cost", "cost price", "ဝယ်ရင်းစျေး", "ဝယ်ရင်းဈေး", "ဝယ်စျေး", "ဝယ်ဈေး"],
  salePrice: ["sale price", "price", "amount", "စျေး", "ရောင်းစျေး"],
  florist: ["florist", "producer", "ထုတ်လုပ်သူ", "ပန်းစည်းသူ"],
  voucherNumber: ["voucher", "voucher number", "voucher no", "ဘောက်ချာ", "ဘောက်ချာနံပါတ်"],
  salePerson: ["sale person", "cashier", "staff", "အရောင်းဝန်ထမ်း"],
  customerName: ["customer name", "customer", "client name", "ဝယ်သူအမည်", "customer အမည်"],
  customerPhone: ["customer phone", "phone", "mobile", "viber", "ဖုန်း"],
  customerAddress: ["customer address", "address", "contact note", "လိပ်စာ"],
  quantity: ["quantity", "qty", "အရေအတွက်"],
  totalPrice: ["total", "total price", "amount", "ကျသင့်ငွေ"],
  receivedAmount: ["received", "received amount", "paid", "စရံ", "လက်ခံရငွေ"],
  paymentDate: ["payment date", "paid date", "ငွေရက်"],
  paymentType: ["payment type", "payment", "ငွေပေးချေမှု"],
  paidBy: ["payment method", "payment type", "paid by", "paidby", "from", "account", "ငွေပေးချေမှု", "ပေးချေမှု"],
  fulfillmentDate: ["delivery date", "pickup date", "due date", "ပေးရမည့်ရက်"],
  fulfillmentMethod: ["delivery", "pickup", "method", "ပေးပို့ပုံစံ"],
  fulfillmentStatus: ["status", "delivered", "အခြေအနေ"],
  note: ["note", "remark", "မှတ်ချက်"],
  amount: ["amount", "total", "ကျသင့်ငွေ", "ပမာဏ"],
};

function normalizeImportKey(value) {
  return String(value || "").toLowerCase().replace(/[\s_\-./()]+/g, " ").trim();
}

function detectImportField(header, type) {
  const normalized = normalizeImportKey(header);
  return (importFieldSets[type] || []).find(([field]) =>
    (importAliases[field] || [field]).some((alias) => normalized === normalizeImportKey(alias))
  )?.[0] || "";
}

function parseDelimitedText(text) {
  const clean = String(text || "").replace(/^\ufeff/, "").trim();
  if (!clean) return { headers: [], rows: [] };
  const firstLine = clean.split(/\r?\n/)[0] || "";
  const delimiter = firstLine.includes("\t") ? "\t" : ",";
  const parsedRows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < clean.length; index += 1) {
    const char = clean[index];
    const next = clean[index + 1];
    if (char === '"') {
      if (quoted && next === '"') {
        cell += '"';
        index += 1;
      } else quoted = !quoted;
      continue;
    }
    if (!quoted && char === delimiter) {
      row.push(cell.trim());
      cell = "";
      continue;
    }
    if (!quoted && (char === "\n" || char === "\r")) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(cell.trim());
      if (row.some((value) => value !== "")) parsedRows.push(row);
      row = [];
      cell = "";
      continue;
    }
    cell += char;
  }
  row.push(cell.trim());
  if (row.some((value) => value !== "")) parsedRows.push(row);
  const headers = parsedRows.shift() || [];
  return {
    headers,
    rows: parsedRows.map((values) =>
      headers.reduce((record, header, index) => {
        record[header] = values[index] || "";
        return record;
      }, {})
    ),
  };
}

function downloadCsv(filename, headers, rows) {
  const csv = [headers, ...rows].map((row) => row.map((cell) => csvValue(exportCellText(cell))).join(",")).join("\n");
  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function xmlValue(value) {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function excelWorksheetName(value, index) {
  const clean = String(value || `Sheet ${index + 1}`).replace(/[\\/?*\[\]:]/g, " ").trim();
  return (clean || `Sheet ${index + 1}`).slice(0, 31);
}

function excelCell(value, style = "") {
  const cellValue = String(value ?? "").startsWith("__SECTION__:") ? exportCellText(value) : value;
  const isNumber = typeof cellValue === "number" && Number.isFinite(cellValue);
  const styleAttribute = style ? ` ss:StyleID="${style}"` : "";
  return `<Cell${styleAttribute}><Data ss:Type="${isNumber ? "Number" : "String"}">${xmlValue(cellValue)}</Data></Cell>`;
}

function downloadExcelWorkbook(filename, sheets) {
  const worksheets = sheets.map((sheet, sheetIndex) => {
    const headers = sheet.headers || [];
    const rows = sheet.rows || [];
    const columnWidths = headers.map((header, columnIndex) => {
      const widest = rows.reduce((width, row) => Math.max(width, String(exportCellText(row[columnIndex]) ?? "").length), String(header).length);
      return Math.min(220, Math.max(70, widest * 7 + 16));
    });
    const body = rows.map((row) => {
      if (String(row[0] || "").startsWith("__SECTION__:")) {
        return `<Row><Cell ss:StyleID="Section" ss:MergeAcross="${Math.max(0, headers.length - 1)}"><Data ss:Type="String">${xmlValue(exportCellText(row[0]))}</Data></Cell></Row>`;
      }
      return `<Row>${headers.map((_, index) => excelCell(row[index] ?? "")).join("")}</Row>`;
    }).join("");
    return `
      <Worksheet ss:Name="${xmlValue(excelWorksheetName(sheet.name || sheet.title, sheetIndex))}">
        <Table>
          ${columnWidths.map((width) => `<Column ss:AutoFitWidth="0" ss:Width="${width}"/>`).join("")}
          <Row>${headers.map((header) => excelCell(header, "Header")).join("")}</Row>
          ${body}
        </Table>
        <WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel">
          <FreezePanes/><FrozenNoSplit/><SplitHorizontal>1</SplitHorizontal><TopRowBottomPane>1</TopRowBottomPane>
        </WorksheetOptions>
      </Worksheet>`;
  }).join("");
  const workbook = `<?xml version="1.0"?>
    <?mso-application progid="Excel.Sheet"?>
    <Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
      xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:x="urn:schemas-microsoft-com:office:excel"
      xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
      <Styles>
        <Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Top"/><Font ss:FontName="Arial" ss:Size="10"/></Style>
        <Style ss:ID="Header"><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#28543B" ss:Pattern="Solid"/><Alignment ss:Vertical="Center" ss:WrapText="1"/></Style>
        <Style ss:ID="Section"><Font ss:Bold="1"/><Interior ss:Color="#DDEBDD" ss:Pattern="Solid"/></Style>
      </Styles>
      ${worksheets}
    </Workbook>`;
  const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function printExport(title, headers, rows, options = {}) {
  const tableRows = rows
    .map((row) => {
      if (String(row[0] || "").startsWith("__SECTION__:")) {
        return `<tr class="section-row"><td colspan="${headers.length}">${escapeHtml(exportCellText(row[0]))}</td></tr>`;
      }
      return `<tr>${row.map((cell) => `<td class="${typeof cell === 'number' ? 'number' : ''}">${escapeHtml(typeof cell === 'number' ? cell.toLocaleString('en-US', {maximumFractionDigits: 2}) : exportCellText(cell))}</td>`).join("")}</tr>`;
    })
    .join("");
  const win = window.open("", "_blank");
  if (!win) {
    alert("PDF window ဖွင့်ရန် browser popup ကို allow လုပ်ပါ");
    return false;
  }
  win.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>${escapeHtml(title)}</title>
        <style>
          @page { size: A4 ${headers.length > 7 ? 'landscape' : 'portrait'}; margin: 14mm 12mm; }
          body { font-family: 'Segoe UI', 'Myanmar Text', Arial, sans-serif; padding: 0; color: #243247; line-height: 1.6; }
          h1 { font-size: 20px; margin: 0 0 14px; }
          table { width: 100%; border-collapse: collapse; font-size: 12px; }
          th, td { border: 1px solid #b9c7ba; padding: 7px; text-align: left; vertical-align: top; }
          th { background: #edf4ec; }
          td.number { text-align: right; font-variant-numeric: tabular-nums; }
          thead { display: table-header-group; }
          tr { break-inside: avoid; }
          td { overflow-wrap: anywhere; }
          tbody tr:nth-child(even) { background: #f8fafc; }
          .report-brand { color: #ac236c; font-size: 12px; font-weight: 700; letter-spacing: 2px; border-bottom: 3px solid #ac236c; padding-bottom: 12px; margin-bottom: 16px; }
          .report-meta { color: #526174; font-size: 11px; margin-bottom: 18px; }
          footer { margin-top: 20px; border-top: 1px solid #dce2e9; padding-top: 8px; font-size: 9px; color: #64748b; }
          @media print { body { print-color-adjust: exact; -webkit-print-color-adjust: exact; } }
          .section-row td { background: #d9d9d9; font-weight: 700; text-align: left; }
        </style>
      </head>
      <body>
        <div class="report-brand">B3 FLORAL / BUSINESS REPORT</div>
        <h1>${escapeHtml(title)}</h1>
        <div class="report-meta">Period: ${escapeHtml(options.startDate || 'All dates')} — ${escapeHtml(options.endDate || 'Present')}<br>
        Prepared by: ${escapeHtml(currentStaff()?.name || 'B3 Floral')} · Generated: ${escapeHtml(new Date().toLocaleString('en-GB'))}<br>
        ${options.salePerson && options.salePerson !== 'all' && ['sales', 'payments', 'accounting_sales'].includes(options.exportType) ? `Sale person: ${escapeHtml(options.salePerson)} · ` : ''}
        ${options.exportType === 'stock' ? `Stock status: ${escapeHtml(options.stockStatus)} · ` : ''}
        ${rows.filter(row => !String(row[0] || '').startsWith('__SECTION__:')).length} report rows · Currency: MMK</div>
        <table>
          <thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead>
          <tbody>${tableRows || `<tr><td colspan="${headers.length}">No records</td></tr>`}</tbody>
        </table>
        <footer>B3 Floral EBS · Internal business report · Report rows may include totals; review totals separately from detail rows.</footer>
      </body>
    </html>
  `);
  win.document.close();
  win.document.fonts.ready.then(() => { win.focus(); win.print(); });
  return true;
}

const accountingPaymentSheets = [
  { paymentType: "Cash", name: "Cash" },
  { paymentType: "KBZPay", name: "KBZ Pay" },
  { paymentType: "AYA Pay", name: "AYA Pay" },
  { paymentType: "WavePay", name: "Wave Pay" },
  { paymentType: "Bank Transfer", name: "Banking" },
];

function accountingSaleDescription(sale) {
  return (sale.items || [])
    .map((item) => {
      const code = normalizeCode(item.productCode || "");
      const description = String(item.description || "").trim();
      const label = [code, description].filter(Boolean).join(" - ") || "Item";
      return `${label} x${Math.max(1, Number(item.quantity || 1))}`;
    })
    .join(" | ");
}

function accountingSalesExport(startDate, endDate, salePerson = "all") {
  const paymentDetailHeaders = ["Vr No.", "Date", "Description / Items", "Total Sale", "Received", "Balance"];
  const voucherSummaryHeaders = ["Vr No.", "Total Sale", "Total Received", "Payment Type(s)", "Balance", "Has Balance"];
  const paymentSummaryHeaders = ["Payment Type", "Voucher Count", "Payment Count", "Total Received"];
  const rowsByPaymentType = new Map(accountingPaymentSheets.map(({ paymentType }) => [paymentType, []]));
  const paymentTypeNames = new Map(accountingPaymentSheets.map(({ paymentType, name }) => [paymentType, name]));
  const matchesSalePerson = (sale) => salePerson === "all" || sale.salePerson === salePerson;
  const voucherSummaryRows = [];

  state.sales
    .filter(matchesSalePerson)
    .forEach((sale) => {
      let balance = Number(sale.totalPrice || 0);
      const payments = (sale.payments || [])
        .map((payment, index) => ({ payment, index }))
        .sort((a, b) =>
          `${a.payment.paymentDate || sale.saleDate || ""}|${String(a.index).padStart(6, "0")}`
            .localeCompare(`${b.payment.paymentDate || sale.saleDate || ""}|${String(b.index).padStart(6, "0")}`)
        );

      payments.forEach(({ payment }) => {
        const received = Number(payment.amount || 0);
        const paymentDate = payment.paymentDate || sale.saleDate || "";
        balance = Math.max(0, balance - received);
        const sheetRows = rowsByPaymentType.get(payment.paymentType);
        if (!sheetRows || !inDateRange(paymentDate, startDate, endDate)) return;
        sheetRows.push([
          sale.voucherNumber || "",
          paymentDate,
          accountingSaleDescription(sale),
          Number(sale.totalPrice || 0),
          received,
          balance,
        ]);
      });

      const periodPayments = payments
        .map(({ payment }) => payment)
        .filter((payment) => rowsByPaymentType.has(payment.paymentType))
        .filter((payment) => inDateRange(payment.paymentDate || sale.saleDate || "", startDate, endDate));
      if (!periodPayments.length) return;
      const receivedByType = periodPayments.reduce((totals, payment) => {
        totals[payment.paymentType] = (totals[payment.paymentType] || 0) + Number(payment.amount || 0);
        return totals;
      }, {});
      const paidThroughEnd = payments
        .map(({ payment }) => payment)
        .filter((payment) => !endDate || (payment.paymentDate || sale.saleDate || "") <= endDate)
        .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
      const summaryBalance = Math.max(0, Number(sale.totalPrice || 0) - paidThroughEnd);
      voucherSummaryRows.push([
        sale.voucherNumber || "",
        Number(sale.totalPrice || 0),
        periodPayments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0),
        Object.entries(receivedByType)
          .map(([paymentType, amount]) => `${paymentTypeNames.get(paymentType) || paymentType}: ${amount.toLocaleString("en-US")}`)
          .join(" | "),
        summaryBalance,
        summaryBalance > 0 ? "Yes" : "No",
      ]);
    });

  voucherSummaryRows.sort((a, b) => String(a[0]).localeCompare(String(b[0]), undefined, { numeric: true }));
  const paymentSummaryRows = accountingPaymentSheets.map(({ paymentType, name }) => {
    const rows = rowsByPaymentType.get(paymentType);
    return [name, new Set(rows.map((row) => row[0])).size, rows.length, rows.reduce((sum, row) => sum + Number(row[4] || 0), 0)];
  });
  const paymentDetailSheets = accountingPaymentSheets.map(({ paymentType, name }) => ({
    name,
    headers: paymentDetailHeaders,
    rows: rowsByPaymentType.get(paymentType)
      .sort((a, b) => `${a[1]}|${a[0]}`.localeCompare(`${b[1]}|${b[0]}`)),
  }));
  const sheets = [
    { name: "Voucher Summary", headers: voucherSummaryHeaders, rows: voucherSummaryRows },
    { name: "Payment Summary", headers: paymentSummaryHeaders, rows: paymentSummaryRows },
    ...paymentDetailSheets,
  ];

  return {
    title: "Payment Ledgers by Payment Type",
    headers: voucherSummaryHeaders,
    rows: voucherSummaryRows,
    sheets,
  };
}

function normalizedSalesProductText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[“”′″]/g, '"')
    .replace(/[၀-၉]/g, (digit) => String("၀၁၂၃၄၅၆၇၈၉".indexOf(digit)))
    .replace(/\s+/g, " ")
    .trim();
}

function cakeSizeFromProductText(text) {
  const sizeFirst = text.match(/(\d{1,2})[\s-]*(?:["']+|လက်မ|inch(?:es)?|in)?[\s-]*(?:cake|ကိတ်)/i)?.[1];
  if (sizeFirst) return sizeFirst;
  return text.match(/(?:cake|ကိတ်)[\s-]*(\d{1,2})[\s-]*(?:["']+|လက်မ|inch(?:es)?|in)?/i)?.[1] || "";
}

function bestSellingProductGroup(item, stockLookup) {
  const code = normalizeCode(item.productCode);
  const stockItem =
    (item.stockId && stockLookup.firstById.get(item.stockId)) ||
    stockLookup.firstByCode.get(code);
  const baseDescription = stockItem?.bouquetAddOns?.length ? stockDescriptionWithoutAddOns(stockItem) : "";
  const text = normalizedSalesProductText(baseDescription || item.description || stockItem?.description || code);
  const category = stockItem?.category || "";

  if (!text || code.startsWith("MM") || isCashInventoryItem(stockItem)) return "";
  if (stockItem?.giftProduct?.kind === "gift") {
    return `Gift Set — ${stockItem.giftProduct.otherName || stockSubcategoryLabel(stockItem.giftProduct.type)}`;
  }
  if (stockItem?.moneyBouquet && isMoneyBouquetCategory(category)) {
    const { denomination, noteCount, shape } = stockItem.moneyBouquet;
    const details = moneyBouquetDetails(denomination, noteCount, shape);
    if (details) return `ငွေသားပန်းစည်း ${details.description}`;
  }
  if (
    ["deli", "delivery", "ကျန်ငွေ", "ပိုငွေ", "ပိုလွှဲ", "ဆွဲထုတ်", "လဲခ", "ဂိတ်တင်ခ", "ထည့်ခ"].some(
      (keyword) => text.includes(keyword)
    )
  ) return "";

  const cakeSize = cakeSizeFromProductText(text);
  if (cakeSize) return `${cakeSize}\" Cake`;
  if (text.includes("ချောကလက်") || text.includes("ချောကလပ်") || text.includes("ချောကလတ်") || text.includes("kitkat") || text.includes("kit kat")) return "ချောကလက်";
  if (text.includes("ဘောလုံး") || text.includes("ေဘာလံုး") || text.includes("ပူဖောင်း")) return "ဘောလုံး / ပူဖောင်း";
  if (text.includes("paper") || text.includes("စက္ကူ")) return "Wrapping Paper";
  if (text.includes("ဖဲကြိုး")) return "ဖဲကြိုး";
  if (text.includes("ပုလဲ")) return "ပုလဲ / ပုလဲကြိုး";

  if (stockItem?.itemType === "sku" || item.type === "sku_stock") {
    return `SKU — ${String(item.description || stockItem?.description || code).trim() || code}`;
  }

  if (category === "ငွေသားပန်းစည်း" || /^M\d+/i.test(code)) {
    const moneyPattern = text.match(/(1000|5000|10000)\s*[x×/]\s*(\d+)/i);
    return moneyPattern ? `ငွေသားပန်းစည်း ${moneyPattern[1]} × ${moneyPattern[2]}` : "ငွေသားပန်းစည်း (Other)";
  }

  const floralFamilies = [
    ["ရေမွှေး", "ရေမွှေးနှင်းဆီ"],
    ["ရေမွေး", "ရေမွှေးနှင်းဆီ"],
    ["နှင်းဆီစစ်", "နှင်းဆီစစ်"],
    ["နယ်သာလန်", "နယ်သာလန်ပန်း"],
    ["ကျူးလစ်", "ကျူးလစ်"],
    ["ဒေစီ", "ဒေစီ"],
    ["နေကြာ", "နေကြာ"],
    ["နှင်းဆီ", "နှင်းဆီ"],
    ["ပန်းတု", "ပန်းတု"],
  ];
  const floralFamily = floralFamilies.find(([keyword]) => text.includes(keyword));
  if (floralFamily) return floralFamily[1];

  const dollFamilies = [
    ["ဖော့ရုပ်", "ဖော့ရုပ်ပန်းစည်း"],
    ["ဝက်ဝံ", "ဝက်ဝံပန်းစည်း"],
    ["ယုန်", "ယုန်အရုပ်"],
    ["ဝက်", "ဝက်အရုပ်"],
    ["နို့ဘူးကိုင်", "နို့ဘူးကိုင်အရုပ်"],
    ["miniရုပ်", "Mini အရုပ်"],
    ["mini ရုပ်", "Mini အရုပ်"],
    ["ကားကပ်", "ကားကပ်အရုပ်"],
  ];
  const dollFamily = dollFamilies.find(([keyword]) => text.includes(keyword));
  if (dollFamily) return dollFamily[1];

  if (category === "ပန်းပန်းစည်း") return "ပန်းပန်းစည်း (Other)";
  if (category === "အရုပ်ပန်းစည်း") return "အရုပ်ပန်းစည်း (Other)";
  return String(item.description || stockItem?.description || code).trim() || "အခြားပစ္စည်း";
}

function bestSellingProductsExport(startDate, endDate) {
  const stockLookup = buildStockCostLookup(state.stock);
  const grouped = new Map();
  state.sales
    .filter((sale) => inDateRange(sale.saleDate, startDate, endDate))
    .forEach((sale) => {
      (sale.items || []).forEach((item) => {
        const group = bestSellingProductGroup(item, stockLookup);
        if (!group) return;
        const quantity = Math.max(1, Number(item.quantity || 1));
        const amount = Number(item.price ?? Number(item.unitPrice || 0) * quantity);
        if (!grouped.has(group)) {
          grouped.set(group, { quantity: 0, amount: 0, vouchers: new Set(), descriptions: new Set(), codes: new Set() });
        }
        const data = grouped.get(group);
        data.quantity += quantity;
        data.amount += amount;
        data.vouchers.add(sale.id || sale.voucherNumber);
        if (item.description) data.descriptions.add(String(item.description).trim());
        if (item.productCode) data.codes.add(normalizeCode(item.productCode));
      });
    });

  const entries = [...grouped.entries()].sort((a, b) => b[1].quantity - a[1].quantity || b[1].amount - a[1].amount);
  return {
    title: `Best Selling Products (${startDate || "all"} to ${endDate || "all"})`,
    headers: ["Rank", "Product Group", "Quantity Sold", "Voucher Count", "Sales Amount", "Average / Unit", "Sample Descriptions", "Sample Codes"],
    rows: entries.map(([group, data], index) => [
      index + 1,
      group,
      data.quantity,
      data.vouchers.size,
      data.amount,
      data.quantity ? data.amount / data.quantity : 0,
      [...data.descriptions].slice(0, 5).join(" | "),
      [...data.codes].slice(0, 8).join(", "),
    ]),
  };
}

function exportRows({ exportType, startDate, endDate, stockStatus, salePerson = "all" }) {
  if (exportType === "accounting_sales") return accountingSalesExport(startDate, endDate, salePerson);
  if (exportType === "best_selling_products") return bestSellingProductsExport(startDate, endDate);

  if (exportType === "sales") {
    return {
      title: "Sale Voucher Export",
      headers: ["Date", "Voucher", "Sale Person", "Customer Name", "Customer Phone", "Customer Address", "Description", "Fulfillment Date", "Method", "Status", "Subtotal", "Discount", "Discount Reason", "Net Total", "Paid", "Balance"],
      rows: state.sales
        .filter((sale) => (salePerson === "all" || sale.salePerson === salePerson) && inDateRange(sale.saleDate, startDate, endDate))
        .map((sale) => [
          sale.saleDate,
          sale.voucherNumber,
          sale.salePerson,
          sale.customerName || "",
          sale.customerPhone || "",
          sale.customerAddress || "",
          (sale.items || []).map((item) => `${item.productCode || "Manual"} ${item.description} x${item.quantity || 1}`).join(" | "),
          sale.fulfillmentDate || sale.saleDate || "",
          fulfillmentMethodLabel(sale.fulfillmentMethod),
          fulfillmentStatusLabel(sale.fulfillmentStatus),
          sale.subtotal,
          sale.discountAmount || 0,
          sale.discountReason || "",
          sale.totalPrice,
          salePaid(sale),
          saleBalance(sale),
        ]),
    };
  }

  if (exportType === "payments") {
    return {
      title: "Payment Received Export",
      headers: ["Payment Date", "Voucher", "Sale Person", "Payment Type", "Amount"],
      rows: allPayments()
        .filter((payment) => (salePerson === "all" || payment.salePerson === salePerson) && inDateRange(payment.paymentDate, startDate, endDate))
        .map((payment) => [payment.paymentDate, payment.voucherNumber, payment.salePerson, payment.paymentType, payment.amount]),
    };
  }

  if (exportType === "stock") {
    return {
      title: "Stock Export",
      headers: [
        "Code",
        "Date",
        "Description",
        "Category",
        "Sub Category",
        "Paper Color",
        "Bouquet Cash Cost",
        "Sale Price",
        "Florist",
        "Status",
        "Sold By",
        "Voucher",
        "Inventory Location",
        "Note Denomination",
        "Note Count",
        "Bouquet Shape",
      ],
      rows: state.stock
        .filter((item) => inDateRange(item.productionDate, startDate, endDate))
        .filter((item) => stockStatus === "all" || item.status === stockStatus)
        .map((item) => {
          const isSku = item.itemType === "sku";
          const voucher = !isSku && item.status === "sold" ? voucherForStock(item.id) : null;
          return [
            item.productCode,
            item.productionDate,
            item.description,
            item.category,
            item.subCategory || "",
            item.paperColor,
            stockUnitCost(item),
            item.salePrice,
            item.florist,
            item.status,
            !isSku && item.status === "sold" ? soldByForStock(item.id) : "",
            voucher?.voucherNumber || "",
            inventoryLocationLabel(item.inventoryLocation),
            item.moneyBouquet?.denomination ?? "",
            item.moneyBouquet?.noteCount ?? "",
            bouquetShapeLabel(item.moneyBouquet?.shape ?? item.flowerBouquet?.shape),
          ];
        }),
    };
  }

  if (exportType === "inventory_available") {
    return {
      title: "Available Inventory Export",
      headers: [
        "Code",
        "Type",
        "Production Date",
        "Production Time",
        "Description",
        "Category",
        "Sub Category",
        "Paper Color",
        "Qty Available",
        "Qty Total",
        "Bouquet Cash Cost",
        "Sale Price",
        "Florist",
        "Created By",
        "Inventory Location",
        "Status",
      ],
      rows: state.stock
        .filter((item) => inDateRange(item.productionDate, startDate, endDate))
        .filter((item) => (item.itemType === "sku" ? Number(item.quantityAvailable || 0) > 0 : item.status === "available"))
        .map((item) => [
          item.productCode,
          item.itemType === "sku" ? "SKU" : "Floral",
          item.productionDate,
          item.productionStartedAt || item.createdAt || "",
          item.description,
          item.category,
          item.subCategory || "",
          item.paperColor || "",
          item.itemType === "sku" ? Number(item.quantityAvailable || 0) : 1,
          item.itemType === "sku" ? Number(item.quantityTotal || item.quantityAvailable || 0) : 1,
          stockUnitCost(item),
          Number(item.salePrice || 0),
          item.florist || "",
          item.createdBy || "",
          inventoryLocationLabel(item.inventoryLocation),
          item.itemType === "sku" ? "available" : item.status,
        ]),
    };
  }

  if (exportType === "summary_payments") {
    const payments = allPayments().filter((payment) => inDateRange(payment.paymentDate, startDate, endDate));
    return {
      title: "Payment Type Summary",
      headers: ["Payment Type", "Total Amount"],
      rows: rowsFromGroupedTotal(groupSum(payments, (payment) => payment.paymentType, (payment) => payment.amount)),
    };
  }

  if (exportType === "summary_profit") {
    const statementRange = financialStatementRange(startDate, endDate);
    startDate = statementRange.startDate;
    endDate = statementRange.endDate;
    const payments = allPayments((payment) => inDateRange(payment.paymentDate, startDate, endDate));
    const cashReceived = paymentTotal(payments);
    const cogs = soldItemCostForSales(state.sales.filter((sale) => inDateRange(saleCostDate(sale), startDate, endDate)));
    const openingStock = stockValueAt(previousDate(startDate));
    const purchaseAmount = stockPurchaseValueInRange(startDate, endDate);
    const closingStock = stockValueAt(endDate);
    const expenses = state.expenses.filter((expense) => inDateRange(expense.expenseDate, startDate, endDate));
    const expenseGrouped = groupSum(expenses, (expense) => expense.description, (expense) => expense.amount);
    const expenseTotal = Object.values(expenseGrouped).reduce((sum, amount) => sum + Number(amount || 0), 0);
    const grossProfit = cashReceived - cogs;
    const netProfit = grossProfit - expenseTotal;
    return {
      title: `Cash Basis Profit and Loss Summary (${startDate} to ${endDate})`,
      headers: ["Account", "Debit", "Credit"],
      rows: [
        sectionRow("Sales"),
        ["Total Sales Amount", 0, cashReceived],
        ["Sales Return", 0, 0],
        ["Net Sales", 0, cashReceived],
        sectionRow("Cost of goods sold"),
        ["Opening Stock", openingStock, 0],
        ["Total Purchase Amount", purchaseAmount, 0],
        ["Purchase Return", 0, 0],
        ["Closing Stock", 0, closingStock],
        ["Cost of goods sold", cogs, 0],
        ["Gross Profit", grossProfit < 0 ? Math.abs(grossProfit) : 0, grossProfit > 0 ? grossProfit : 0],
        sectionRow("Income"),
        ["Other Income", 0, 0],
        ["Total Income", 0, 0],
        sectionRow("Expense"),
        ...Object.entries(expenseGrouped).map(([description, amount]) => [description, amount, 0]),
        ["Total Expense", expenseTotal, 0],
        ["Net Profit", netProfit < 0 ? Math.abs(netProfit) : 0, netProfit > 0 ? netProfit : 0],
      ],
    };
  }

  if (exportType === "summary_staff") {
    const statementRange = financialStatementRange(startDate, endDate);
    startDate = statementRange.startDate;
    endDate = statementRange.endDate;
    const sales = state.sales.filter((sale) => inDateRange(sale.saleDate, startDate, endDate));
    const stockLookup = buildStockCostLookup(state.stock);
    const grouped = sales.reduce((map, sale) => {
      if (!map[sale.salePerson]) map[sale.salePerson] = { count: 0, bouquetCount: 0, total: 0, paid: 0 };
      map[sale.salePerson].count += 1;
      map[sale.salePerson].bouquetCount += saleProductCodeBouquetCount(sale, stockLookup);
      map[sale.salePerson].total += Number(sale.totalPrice || 0);
      map[sale.salePerson].paid += salePaid(sale);
      return map;
    }, {});
    return {
      title: `Staff Performance Summary (${startDate} to ${endDate})`,
      headers: ["Sale Person", "Voucher Count", "Product Code Bouquet Count", "Voucher Total", "Paid Amount"],
      rows: Object.entries(grouped).map(([staff, data]) => [staff, data.count, data.bouquetCount, data.total, data.paid]),
    };
  }

  if (exportType === "summary_florist") {
    const statementRange = financialStatementRange(startDate, endDate);
    startDate = statementRange.startDate;
    endDate = statementRange.endDate;
    const stockRows = state.stock.filter(
      (item) => item.itemType !== "sku" && inDateRange(item.productionDate, startDate, endDate)
    );
    const configuredFlorists = Object.fromEntries(
      stockFloristNames.map((florist) => [florist, { count: 0, cost: 0, sold: 0, available: 0 }])
    );
    const grouped = stockRows.reduce((map, item) => {
      const florist = item.florist || "Unassigned";
      if (!map[florist]) map[florist] = { count: 0, cost: 0, sold: 0, available: 0 };
      map[florist].count += 1;
      map[florist].cost += stockUnitCost(item);
      map[florist][item.status === "sold" ? "sold" : "available"] += 1;
      return map;
    }, configuredFlorists);
    return {
      title: `Florist Performance Summary (${startDate} to ${endDate})`,
      headers: ["Florist", "Produced Count", "Sold Count", "Available Count", "Bouquet Cash Cost"],
      rows: Object.entries(grouped).map(([florist, data]) => [florist, data.count, data.sold, data.available, data.cost]),
    };
  }

  if (exportType === "summary_receivable") {
    return {
      title: "Receivable Summary",
      headers: ["Voucher Date", "Due Date", "Voucher", "Sale Person", "Total", "Paid", "Balance"],
      rows: state.sales
        .filter((sale) => saleBalance(sale) > 0)
        .filter((sale) => inDateRange(sale.saleDate, startDate, endDate))
        .map((sale) => [sale.saleDate, fulfillmentDueDate(sale), sale.voucherNumber, sale.salePerson, sale.totalPrice, salePaid(sale), saleBalance(sale)]),
    };
  }

  if (exportType === "summary_expenses") {
    const expenses = state.expenses.filter((expense) => inDateRange(expense.expenseDate, startDate, endDate));
    const grouped = expenses.reduce((map, expense) => {
      const category = expenseCategoryName(expense.category);
      const key = `${category}||${expense.description || "-"}||${expensePaidBy(expense)}`;
      if (!map[key]) map[key] = { category, description: expense.description || "-", paidBy: expensePaidBy(expense), amount: 0 };
      map[key].amount += Number(expense.amount || 0);
      return map;
    }, {});
    return {
      title: "Expense Summary",
      headers: ["Category", "Description", "Payment Method", "Total Amount"],
      rows: Object.values(grouped).map((row) => [row.category, row.description, row.paidBy, row.amount]),
    };
  }

  return {
    title: "Expense Export",
    headers: ["Date", "Category", "Description", "Payment Method", "Amount"],
    rows: state.expenses
      .filter((expense) => inDateRange(expense.expenseDate, startDate, endDate))
      .map((expense) => [expense.expenseDate, expenseCategoryName(expense.category), expense.description, expensePaidBy(expense), expense.amount]),
  };
}

function openExportModal() {
  document.querySelector('#exportPreview').hidden = true;
  els.exportForm.startDate.value = today;
  els.exportForm.endDate.value = today;
  els.exportType.value = "accounting_sales";
  els.exportForm.format.value = "excel";
  const salePersons = [...new Set([
    ...(state.salePersons || []).map((person) => typeof person === "string" ? person : person.name),
    ...state.sales.map((sale) => sale.salePerson),
  ].filter(Boolean))].sort((a, b) => a.localeCompare(b));
  els.exportSalePerson.innerHTML = `<option value="all">All Sale Persons</option>${salePersons
    .map((person) => `<option value="${escapeHtml(person)}">${escapeHtml(person)}</option>`)
    .join("")}`;
  renderExportOptions();
  openModal(els.exportModal);
}

function openReportExportModal() {
  openExportModal();
  if (reportMode === "month") {
    const reportMonthDate = `${els.summaryMonth.value || currentMonth}-01`;
    els.exportForm.startDate.value = monthStart(reportMonthDate);
    els.exportForm.endDate.value = monthEnd(reportMonthDate);
  } else {
    const reportDate = els.summaryDate.value || today;
    els.exportForm.startDate.value = reportDate;
    els.exportForm.endDate.value = reportDate;
  }
}

function renderExportOptions() {
  els.stockExportStatusWrap.hidden = els.exportType.value !== "stock";
  els.exportSalePersonWrap.hidden = !["accounting_sales", "sales", "payments"].includes(els.exportType.value);
  if (
    ["summary_profit", "summary_staff", "summary_florist"].includes(els.exportType.value) &&
    !els.exportForm.startDate.value &&
    !els.exportForm.endDate.value
  ) {
    els.exportForm.startDate.value = monthStart(today);
    els.exportForm.endDate.value = monthEnd(today);
  }
}

function openImportModal() {
  els.importType.value = "stock";
  els.importPaste.value = "";
  els.importInput.value = "";
  importRows = [];
  importHeaders = [];
  els.importStatus.textContent = "CSV/TSV or paste table";
  els.applyImportButton.disabled = true;
  renderImportMapping();
  openModal(els.importModal);
}

async function parseImportSource() {
  const file = els.importInput.files?.[0];
  const text = file ? await file.text() : els.importPaste.value;
  if (!text.trim()) {
    els.importStatus.textContent = "Import data ထည့်ပါ";
    return;
  }
  if (els.importType.value === "json") {
    importRows = [{ __json: text }];
    importHeaders = ["Backup JSON"];
    els.importStatus.textContent = "Backup JSON ready";
    els.applyImportButton.disabled = false;
    renderImportMapping();
    return;
  }
  const parsed = parseDelimitedText(text);
  importHeaders = parsed.headers;
  importRows = parsed.rows;
  els.importStatus.textContent = `${importRows.length} rows found`;
  els.applyImportButton.disabled = importRows.length === 0;
  renderImportMapping();
}

function renderImportMapping() {
  const type = els.importType.value;
  if (!importHeaders.length || type === "json") {
    els.importMapping.innerHTML =
      type === "json" ? `<div class="empty">Backup JSON ကိုတိုက်ရိုက် import လုပ်ပါမယ်</div>` : `<div class="empty">File/Paste data ကို preview အရင်လုပ်ပါ</div>`;
    els.importPreviewHead.innerHTML = "";
    els.importPreviewBody.innerHTML = "";
    return;
  }
  const fields = importFieldSets[type] || [];
  els.importMapping.innerHTML = importHeaders
    .map((header) => {
      const detected = detectImportField(header, type);
      return `
        <label>
          <span class="label-title">${escapeHtml(header)}</span>
          <select data-import-header="${escapeHtml(header)}">
            <option value="">မသွင်းပါ</option>
            ${fields.map(([value, label]) => `<option value="${value}" ${detected === value ? "selected" : ""}>${label}</option>`).join("")}
          </select>
        </label>
      `;
    })
    .join("");
  els.importPreviewHead.innerHTML = `<tr>${importHeaders.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr>`;
  els.importPreviewBody.innerHTML = importRows
    .slice(0, 5)
    .map((row) => `<tr>${importHeaders.map((header) => `<td>${escapeHtml(row[header] || "")}</td>`).join("")}</tr>`)
    .join("");
}

function currentImportMapping() {
  return [...els.importMapping.querySelectorAll("[data-import-header]")].reduce((map, select) => {
    if (select.value) map[select.dataset.importHeader] = select.value;
    return map;
  }, {});
}

function mappedImportRows() {
  const mapping = currentImportMapping();
  return importRows.map((row) =>
    Object.entries(mapping).reduce((record, [header, field]) => {
      record[field] = row[header] || "";
      return record;
    }, {})
  );
}

function ensureImportCategory(name) {
  const categoryName = name || "Imported";
  if (!state.categories.some((category) => category.name === categoryName)) {
    state.categories.push({ id: uid("cat"), name: categoryName, prefix: categoryName[0]?.toUpperCase() || "I", subcategories: [] });
  }
  return categoryName;
}

function normalizeImportItemType(value) {
  const text = normalizeImportKey(value);
  if (text.includes("sku")) return "sku";
  if (["sku", "sku item", "sku purchase", "purchase", "quantity item", "qty item"].includes(text)) return "sku";
  if (["floral", "flower", "production", "stock", "production item"].includes(text)) return "floral";
  return "";
}

function importStockRows(rows, forcedItemType = "") {
  let added = 0;
  rows.forEach((row) => {
    const productCode = normalizeCode(row.productCode || "");
    if (!productCode) return;
    const itemType = forcedItemType || normalizeImportItemType(row.itemType) || "floral";
    const isSku = itemType === "sku";
    const quantity = isSku ? Math.max(1, Number(row.quantity || 1)) : 1;
    const importedCashValue = Number(row.cashValue || 0);
    const hasImportedUnitCost = String(row.unitCost ?? "").trim() !== "";
    const importedUnitCost = Math.max(0, Number(row.unitCost || 0));
    const existingItem = state.stock.find((item) => item.productCode === productCode);
    if (existingItem) {
      if (!isSku || existingItem.itemType !== "sku") return;
      const previousQuantity = Number(existingItem.quantityAvailable || 0);
      const previousValue = previousQuantity * skuInventoryUnitCost(existingItem);
      existingItem.skuFirstStockDate ||= existingItem.productionDate;
      existingItem.itemType = "sku";
      existingItem.productionDate = normalizeDateValue(row.productionDate, today);
      existingItem.description = row.description || existingItem.description || productCode;
      existingItem.category = ensureImportCategory(row.category || existingItem.category);
      existingItem.subCategory = row.subCategory || existingItem.subCategory || "";
      existingItem.paperColor = "-";
      existingItem.cashValue = 0;
      if (hasImportedUnitCost) {
        existingItem.unitCost = importedUnitCost;
        existingItem.productionCost = importedUnitCost;
        existingItem.skuAverageUnitCost = importedUnitCost;
      }
      existingItem.salePrice = Number(row.salePrice || existingItem.salePrice || 0);
      existingItem.florist = "";
      const isCashDenomination = isCashInventoryItem(existingItem);
      existingItem.quantityTotal = isCashDenomination ? 0 : Number(existingItem.quantityTotal || 0) + quantity;
      existingItem.quantityAvailable = isCashDenomination ? 0 : Number(existingItem.quantityAvailable || 0) + quantity;
      if (!isCashDenomination) {
        (existingItem.skuStockChanges ||= []).push({
          date: existingItem.productionDate,
          quantity,
          value: existingItem.quantityAvailable * skuInventoryUnitCost(existingItem) - previousValue,
        });
      }
      existingItem.status = isCashDenomination || existingItem.quantityAvailable > 0 ? "available" : "sold";
      existingItem.trackQuantity = !isCashDenomination;
      existingItem.updatedAt = new Date().toISOString();
      added += 1;
      return;
    }
    const category = ensureImportCategory(row.category);
    const isCashDenomination = String(category || "").trim() === "ငွေသား";
    const cashValue = !isSku && isMoneyBouquetCategory(category) ? importedCashValue : 0;
    state.stock.unshift({
      id: uid("stock"),
      productCode,
      itemType,
      productionDate: normalizeDateValue(row.productionDate, today),
      description: row.description || productCode,
      category,
      subCategory: row.subCategory || "",
      paperColor: isSku ? "-" : row.paperColor || "-",
      productionCost: isSku ? importedUnitCost : cashValue,
      unitCost: isSku ? importedUnitCost : cashValue,
      cashValue,
      salePrice: Number(row.salePrice || 0),
      florist: isSku ? "" : row.florist || stockFloristNames[0] || "Imported",
      quantityTotal: isCashDenomination ? 0 : quantity,
      quantityAvailable: isCashDenomination ? 0 : quantity,
      status: isSku ? (isCashDenomination || quantity > 0 ? "available" : "sold") : "available",
      trackQuantity: isSku ? !isCashDenomination : undefined,
      createdAt: new Date().toISOString(),
    });
    added += 1;
  });
  return added;
}

function importSaleRows(rows) {
  let added = 0;
  rows.forEach((row) => {
    const voucherNumber = String(row.voucherNumber || "").trim();
    if (!voucherNumber || state.sales.some((sale) => sale.voucherNumber.toLowerCase() === voucherNumber.toLowerCase())) return;
    const amount = Number(row.totalPrice || row.receivedAmount || 0);
    const received = Number(row.receivedAmount || 0);
    const quantity = Math.max(1, Number(row.quantity || 1));
    const productCode = normalizeCode(row.productCode || "");
    const stockItem = productCode ? state.stock.find((item) => item.productCode === productCode) : null;
    const unitCost = stockItem ? saleStockUnitCost(stockItem) : 0;
    const itemCost = unitCost * quantity;
    const sale = {
      id: uid("sale"),
      saleDate: row.saleDate || today,
      voucherNumber,
      salePerson: row.salePerson || activeSalePersons()[0]?.name || "Imported",
      customerName: row.customerName || "",
      customerPhone: row.customerPhone || "",
      customerAddress: row.customerAddress || "",
      fulfillmentDate: row.fulfillmentDate || row.saleDate || today,
      fulfillmentMethod: row.fulfillmentMethod || defaultFulfillmentMethod,
      fulfillmentStatus: row.fulfillmentStatus || defaultFulfillmentStatus,
      paymentType: row.paymentType || "Cash",
      totalPrice: amount,
      productionCost: itemCost,
      note: row.note || "",
      items: [{ id: uid("item"), type: stockItem ? "stock" : "manual", stockId: stockItem?.id || "", productCode, description: row.description || productCode || "Imported item", quantity, price: amount, unitPrice: amount / quantity, unitCost, cost: itemCost, costSource: stockItem ? "stock" : itemCost ? "estimated" : "missing", requiresCode: Boolean(stockItem || productCode || inferSaleItemRequiresCode({ description: row.description })) }],
      payments: received ? [{ id: uid("payment"), paymentDate: row.paymentDate || row.saleDate || today, paymentType: row.paymentType || "Cash", amount: received, note: "Imported payment", kind: "initial" }] : [],
      createdAt: new Date().toISOString(),
    };
    state.sales.unshift(sale);
    applySaleStock(sale);
    added += 1;
  });
  return added;
}

function importExpenseRows(rows) {
  let added = 0;
  rows.forEach((row) => {
    const amount = Number(row.amount || 0);
    if (!amount && !row.description) return;
    const category = row.category || "Uncategorized";
    state.expenses.unshift({
      id: uid("expense"),
      expenseDate: row.expenseDate || today,
      category,
      description: row.description || "Imported expense",
      paidBy: row.paidBy || "Cash",
      amount,
      createdAt: new Date().toISOString(),
    });
    added += 1;
  });
  return added;
}

function applyImport() {
  if (els.importType.value === "json") {
    const importedState = normalizeState(JSON.parse(importRows[0]?.__json || "{}"));
    state.stock = importedState.stock;
    state.sales = importedState.sales;
    state.expenses = importedState.expenses;
    state.productionOrders = importedState.productionOrders;
    state.saleDrafts = importedState.saleDrafts;
    state.staff = importedState.staff;
    state.salePersons = importedState.salePersons;
    state.categories = importedState.categories;
    for (const entry of importedState.customBouquetShapes) {
      const name = normalizeBouquetShapeName(entry?.name);
      if (name) rememberBouquetShape(`custom:${name}`);
    }
    for (const item of importedState.stock) rememberBouquetShape(item.moneyBouquet?.shape ?? item.flowerBouquet?.shape);
    selectedStockId = "";
  } else {
    const rows = mappedImportRows();
    const importType = els.importType.value;
    const added =
      importType === "stock" || importType === "sku"
        ? importStockRows(rows, importType === "sku" ? "sku" : "")
        : importType === "sales"
          ? importSaleRows(rows)
          : importExpenseRows(rows);
    els.importStatus.textContent = `${added} rows imported`;
  }
  saveState();
  closeModal(els.importModal);
  renderAll();
}

function runExport(form) {
  const options = {
    exportType: form.exportType.value,
    format: form.format.value,
    startDate: form.startDate.value,
    endDate: form.endDate.value,
    stockStatus: form.stockStatus.value,
    salePerson: form.salePerson.value,
  };
  if (options.startDate && options.endDate && options.startDate > options.endDate) {
    alert("Start Date က End Date ထက်နောက်ကျနေပါတယ်။ Date range ကိုပြန်စစ်ပါ။");
    return;
  }
  const data = exportRows(options);
  const range = [options.startDate || "all", options.endDate || "all"].join("_to_");
  const filenameBase = `b3-${options.exportType}-${range}`;
  if (options.format === "pdf") { if (!printExport(data.title, data.headers, data.rows, options)) return; }
  else if (options.format === "excel") downloadExcelWorkbook(`${filenameBase}.xls`, data.sheets || [{ name: data.title, headers: data.headers, rows: data.rows }]);
  else downloadCsv(`${filenameBase}.csv`, data.headers, data.rows);
  closeModal(els.exportModal);
}

function renderActiveView() {
  const view = currentStaff() ? activeRenderView : "";
  const sectionView = ["stock-inventory", "shop-inventory"].includes(view) ? "inventory" : view;
  // Release read-only generated rows when leaving a view. Never clear entry
  // forms, the current sale workspace, modal editors, or their input values.
  const viewContent = {
    inventory: ["inventoryTable", "inventoryCards"],
    vouchers: ["voucherHistoryList"],
    receivables: ["receivablesTable"],
    thadingyut: ["thadingyutPendingTable", "thadingyutCompletedTable"],
    fulfillment: ["fulfillmentTable"],
    codecheck: ["codeCheckTable"],
    expense: ["expenseTable", "expensePaymentSummary"],
    purchase: ["purchaseHistory", "purchaseSavedItems", "purchasePaymentHistory"],
    finance: ["financeAccountRows", "financePayableRows", "financeAccountantReceivableRows", "financeAccountantPayableRows", "financeExpenseBreakdown"],
    cashfloat: ["cashFloatLedger"],
    production: ["productionOrderList"],
    reports: ["paymentSummary", "paymentDetailList", "reportExpensePaymentSummary", "reportExpenseCategorySummary"],
    dashboard: ["salesHistory", "expenseHistory", "adminProductionCashUsage", "adminProductionDailyTotals"],
  };
  Object.entries(viewContent).forEach(([owner, ids]) => {
    if (owner === sectionView) return;
    ids.forEach((id) => {
      const node = document.getElementById(id);
      if (node?.childNodes.length) node.replaceChildren();
    });
  });
  if (pageDataEnabled && view && !pageReadsWithoutWorkspace(view) && !hasPageWorkspace()) {
    if (!pageWorkspaceLoad) void loadPageWorkspace();
    return;
  }
  switch (sectionView) {
    case "home": renderHome(); break;
    case "dashboard":
      renderMetrics();
      if (!els.dashboardHistoryPanel?.hidden) renderHistory();
      break;
    case "stock": renderStockCashValueField(); break;
    case "sticker": renderSticker(); break;
    case "sale": updateSaleStepNav(); renderSaleItems(); renderVoucherPaymentDetails(); renderSaleDrafts(); break;
    case "inventory": renderInventory(); break;
    case "stock-audit": renderStockAudit(); break;
    case "reports": renderSummary(); break;
    case "finance": renderFinance(); break;
    case "cashfloat": renderCashFloat(); break;
    case "settings": renderSettings(); break;
    case "expense": renderDeliveryExpenseFields(); renderExpenseTable(); break;
    case "purchase": renderPurchase(); break;
    case "vouchers": renderVoucherHistory(); break;
    case "receivables": renderReceivables(); break;
    case "thadingyut": renderThadingyutOrders(); break;
    case "fulfillment": renderFulfillmentTable(); break;
    case "codecheck": renderCodeCheckTable(); break;
    case "production": renderProductionOrders(); break;
  }
}

function renderAll() {
  renderLogin();
  renderPermissions();
  showView(requestedView(), { render: false });
  renderDropdowns();
  renderActiveView();
  renderNavBadges();
}

async function activateCloudStaff(staff) {
  if (pageDataEnabled) {
    voucherPageRequest?.controller.abort();
    voucherPageRequest = null;
    voucherPageResult = null;
    voucherPageKey = "";
    homePageSummary = null;
  }
  let pending;
  if (!sharedSyncDirty) {
    try {
      const { readPendingStaffSync } = await import("./assets/staff-pending-sync.mjs");
      pending = await readPendingStaffSync(staff.id);
    } catch {
      // Staff sign-in still works in browsers that block local recovery storage.
    }
  }
  cloudStaff = staff;
  state.currentStaffId = staff.id;
  sharedSyncInitialSettled = false;
  if (pending && !sharedSyncDirty) {
    pendingStockAudit = pending.stockAudit || {};
    sharedSyncDeleteIntents = pending.deleteIntents || {};
    applySharedState(pending.local);
    setSyncBase(pending.base, pending.cursor);
    persistPendingStockAudit();
    persistSyncDeleteIntents();
    setSyncDirty(true);
    restoredStaffSync = { staffId: staff.id, revision: pending.revision };
  }
  scopeExpenseCache(staff);
  els.loginPassword.value = "";
  els.loginStatus.textContent = "";
  setCloudSyncGuard(!pageDataEnabled || sharedSyncDirty);
  renderAll();
  if (durableVoucherQueue) void flushPendingVouchers();
  if (liveDeviceQueues && hasPermission("expense")) void flushLiveExpenseQueue();
  if (pageDataEnabled && (sharedSyncDirty || !pageReadsWithoutWorkspace())) await loadPageWorkspace();
  else await pullSharedStateAndReschedule({ initial: true });
}

async function initializeCloudStaff() {
  saveDeviceSession(null);
  els.loginPassword.required = true;
  els.loginPassword.placeholder = "Staff password";
  els.loginSubmit.disabled = true;
  try {
    if (staffUsernameLogin) {
      const field = document.querySelector("#loginUsername");
      document.querySelector("#loginStaffField").hidden = true;
      els.loginStaff.disabled = true;
      document.querySelector("#loginUsernameField").hidden = false;
      field.disabled = false;
      field.required = true;
      document.querySelector("#staffLoginHint").textContent = "ကိုယ့် Username နဲ့ Password ကို ရိုက်ပြီး ဝင်ပါ။";
      document.querySelector("#staffCreateUsernameField").hidden = false;
      els.staffForm.username.disabled = false;
      els.staffForm.username.required = true;
      els.staffForm.password.required = true;
      staffAccessModule = await import("./assets/staff-access.mjs");
      const session = await fetch("/api/auth/session", { cache: "no-store" });
      if (session.ok) await activateCloudStaff((await session.json()).staff);
      else if (session.status === 401) renderLogin();
      else throw new Error("Staff login unavailable");
      return;
    }
    const [directory, session] = await Promise.all([
      fetch("/api/auth/staff", { cache: "no-store" }),
      fetch("/api/auth/session", { cache: "no-store" }),
    ]);
    if (!directory.ok || (!session.ok && session.status !== 401)) throw new Error("Staff login unavailable");
    staffLoginDirectory = (await directory.json()).staff;
    if (session.ok) await activateCloudStaff((await session.json()).staff);
    else renderLogin();
  } catch {
    els.loginStatus.textContent = "Staff စာရင်း မရသေးပါ။ စာမျက်နှာကို ပြန်ဖွင့်ပါ။";
  } finally {
    els.loginSubmit.disabled = false;
  }
}

async function signInCloudStaff() {
  els.loginSubmit.disabled = true;
  const userInput = staffUsernameLogin ? document.querySelector("#loginUsername") : els.loginStaff;
  userInput.disabled = true;
  els.loginPassword.readOnly = true;
  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [staffUsernameLogin ? "username" : "id"]: userInput.value.trim(), password: els.loginPassword.value }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Staff login failed");
    activeHomeGroup = "";
    await activateCloudStaff(result.staff);
  } catch (error) {
    els.loginStatus.textContent = error.message;
  } finally {
    els.loginPassword.value = "";
    els.loginSubmit.disabled = false;
    userInput.disabled = false;
    els.loginPassword.readOnly = false;
  }
}

document.querySelector("#retryPendingVouchers").addEventListener("click", () => void flushPendingVouchers());

els.loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (els.loginSubmit.disabled) return;
  els.loginStatus.textContent = "";
  if (staffSessionEnabled) return signInCloudStaff();
  if (location.protocol.startsWith("http") && !sharedSyncInitialSettled) {
    els.loginStatus.textContent = "Cloud စာရင်းရယူနေပါသည် — ခဏစောင့်ပြီး ထပ်ဝင်ပါ";
    return;
  }
  const selectedStaffId = els.loginStaff.value;
  const staff = activeStaff().find((item) => item.id === selectedStaffId);
  if (!staff) {
    els.loginStatus.textContent = "Staff account ရွေးပါ";
    els.loginStaff.focus();
    return;
  }
  const enteredPassword = els.loginPassword.value;
  els.loginSubmit.disabled = true;
  els.loginStaff.disabled = true;
  els.loginPassword.readOnly = true;
  els.loginStatus.textContent = "Password စစ်နေပါတယ်…";
  try {
    const verified = await verifyStaffPassword(staff, enteredPassword);
    const current = activeStaff().find((item) => item.id === selectedStaffId);
    if (!current || current.password !== staff.password || current.passwordHash !== staff.passwordHash ||
      current.passwordSalt !== staff.passwordSalt || current.passwordIterations !== staff.passwordIterations) {
      els.loginStatus.textContent = "Staff အချက်အလက် ပြောင်းသွားပါတယ်။ တစ်ခါထပ်ဝင်ပါ";
      return;
    }
    if (!verified) {
      els.loginStatus.textContent = `${current.name} account ရဲ့ password မကိုက်ပါ`;
      return;
    }
    const migrateLegacyPassword = Boolean(current.password);
    if (migrateLegacyPassword) await setStaffPassword(current, enteredPassword);
    state.currentStaffId = selectedStaffId;
    saveDeviceSession(current);
    els.loginPassword.value = "";
    els.loginStatus.textContent = "";
    activeHomeGroup = "";
    history.replaceState(null, "", "#home");
    if (migrateLegacyPassword) saveState();
    else saveLocalState();
    renderAll();
  } catch {
    els.loginStatus.textContent = "Password စစ်တဲ့အဆင့်မှာ အဆင်မပြေပါ။ ပြန်နှိပ်ကြည့်ပါ။ ဆက်မရရင် Refresh လုပ်ပါ";
  } finally {
    els.loginSubmit.disabled = false;
    els.loginStaff.disabled = false;
    els.loginPassword.readOnly = false;
  }
});

async function logoutCloudStaff() {
  const staffId = currentStaff()?.id;
  if (!staffId || els.logoutButton.disabled) return;
  els.logoutButton.disabled = true;
  setCloudSyncGuard(true, "Log Out လုပ်နေသည်…");
  let syncTimeout;
  let signedOut = false;
  let savedForLater = false;
  let failureMessage = "Cloud ချိတ်ဆက်မှု စစ်ပြီး Log Out ထပ်နှိပ်ပါ။";
  try {
    if (sharedSyncDirty || sharedSyncSavePromise) {
      await Promise.race([
        flushSharedStateSave(),
        new Promise((resolve) => { syncTimeout = setTimeout(resolve, 3000); }),
      ]);
    }
    sharedSyncPaused = true;
    clearTimeout(sharedSyncTimer);
    clearTimeout(sharedSyncPollTimer);
    if (sharedSyncDirty) {
      failureMessage = "Cloud မတက်ရသေးတဲ့ စာရင်းကို ဒီ browser မှာ သိမ်းမရသေးပါ။ Cloud Sync ပြန်ရတဲ့အခါ Log Out ထပ်နှိပ်ပါ။";
      const { savePendingStaffSync } = await import("./assets/staff-pending-sync.mjs");
      const revision = uid("pending-sync");
      await savePendingStaffSync(staffId, {
        revision,
        base: sharedSyncBase,
        cursor: sharedSyncUpdatedAt,
        local: sharedStatePayload(),
        deleteIntents: sharedSyncDeleteIntents,
        stockAudit: pendingStockAudit,
      });
      restoredStaffSync = { staffId, revision };
      savedForLater = true;
      failureMessage = "Cloud ချိတ်ဆက်မှု စစ်ပြီး Log Out ထပ်နှိပ်ပါ။";
    }
    for (let attempt = 0; attempt < 2 && !signedOut; attempt++) {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
        signal: AbortSignal.timeout(5000),
      }).catch(() => null);
      signedOut = response?.ok === true;
    }
    if (!signedOut) throw new Error("Logout failed");
    if (savedForLater || staffUsernameLogin) {
      saveLocalState(staffUsernameLogin ? "{}" : JSON.stringify(sharedSyncBase || {}));
      pendingStockAudit = {};
      sharedSyncDeleteIntents = {};
      persistPendingStockAudit();
      persistSyncDeleteIntents();
      setSyncBase(null, 0);
      setSyncDirty(false);
    }
    history.replaceState(null, "", "#home");
    location.reload();
  } catch {
    showActionNotice({ type: "error", eyebrow: "Log Out", title: "Log Out မပြီးသေးပါ", message: failureMessage });
  } finally {
    clearTimeout(syncTimeout);
    if (!signedOut) {
      sharedSyncPaused = false;
      els.logoutButton.disabled = false;
      setCloudSyncGuard(false);
      if (sharedSyncDirty) queueSharedStateSave();
      else scheduleSharedSyncPoll();
    }
  }
}

els.logoutButton.addEventListener("click", () => {
  if (staffSessionEnabled) return logoutCloudStaff();
  state.currentStaffId = "";
  els.salePerson.value = "";
  saveDeviceSession(null);
  saveLocalState();
  renderAll();
});

if (els.cloudSyncButton) {
  els.cloudSyncButton.addEventListener("click", async () => {
    els.cloudSyncButton.disabled = true;
    setCloudSyncStatus("connecting", "Cloud မှ စာရင်းယူနေသည်…");
    await pullSharedState();
    els.cloudSyncButton.disabled = false;
  });
}

if (els.cloudSyncRetryButton) {
  els.cloudSyncRetryButton.addEventListener("click", async () => {
    els.cloudSyncRetryButton.disabled = true;
    if (pageDataEnabled && !hasPageWorkspace()) await loadPageWorkspace();
    else await pullSharedState();
    els.cloudSyncRetryButton.disabled = false;
  });
}

if (els.cloudForcePullButton) {
  els.cloudForcePullButton.addEventListener("click", async () => {
    const ok = confirm("Cloud ထဲက နောက်ဆုံးစာရင်းကို ဒီ device ပေါ် ပြန်တင်မည်။ Cloud မတက်သေးသော local data ရှိလျှင် ပျောက်နိုင်သည်။ ဆက်လုပ်မလား?");
    if (!ok) return;
    els.cloudForcePullButton.disabled = true;
    setCloudSyncStatus("connecting", "Cloud Data ပြန်ယူနေသည်…");
    try {
      await window.b3ForcePullSharedData();
      setCloudSyncStatus("synced", syncedTimeLabel(sharedSyncUpdatedAt));
    } catch (error) {
      setCloudSyncStatus("error", `Cloud Data ပြန်ယူမရပါ${error?.message ? ` (${error.message})` : ""}`);
    } finally {
      els.cloudForcePullButton.disabled = false;
    }
  });
}

window.addEventListener("hashchange", () => {
  if (requestedView() !== activeRenderView) showView();
  document.body.classList.remove("is-menu-open");
  updateMenuToggle();
});

const desktopSidebarQuery = window.matchMedia("(min-width: 1161px)");

function updateMenuToggle() {
  if (!els.menuToggle) return;
  const icon = els.menuToggle.querySelector(".menu-toggle-icon");
  const label = els.menuToggle.querySelector(".menu-toggle-label");

  if (desktopSidebarQuery.matches) {
    const isCollapsed = document.body.classList.contains("is-sidebar-collapsed");
    const text = isCollapsed ? "Show menu" : "Hide menu";
    els.menuToggle.setAttribute("aria-expanded", String(!isCollapsed));
    els.menuToggle.setAttribute("aria-label", text);
    els.menuToggle.title = text;
    if (icon) icon.outerHTML = lucideMarkup(isCollapsed ? "panel-left-open" : "panel-left-close", "menu-toggle-icon");
    refreshLucideIcons();
    if (label) label.textContent = text;
    return;
  }

  const isOpen = document.body.classList.contains("is-menu-open");
  const text = isOpen ? "Close" : "Menu";
  els.menuToggle.setAttribute("aria-expanded", String(isOpen));
  els.menuToggle.setAttribute("aria-label", `${text} navigation`);
  els.menuToggle.title = "";
  if (icon) icon.outerHTML = lucideMarkup(isOpen ? "x" : "menu", "menu-toggle-icon");
  refreshLucideIcons();
  if (label) label.textContent = text;
}

function initializeSidebar() {
  const isCollapsed = localStorage.getItem(SIDEBAR_STORAGE_KEY) === "true";
  document.body.classList.toggle("is-sidebar-collapsed", isCollapsed);
  document.querySelectorAll(".side-nav a").forEach((link) => {
    const label = link.querySelector(".nav-label")?.textContent.trim();
    if (label) link.title = label;
  });
  updateMenuToggle();
}

els.menuToggle?.addEventListener("click", () => {
  if (desktopSidebarQuery.matches) {
    const isCollapsed = document.body.classList.toggle("is-sidebar-collapsed");
    localStorage.setItem(SIDEBAR_STORAGE_KEY, String(isCollapsed));
    updateMenuToggle();
    return;
  }
  const isOpen = document.body.classList.toggle("is-menu-open");
  updateMenuToggle();
});

desktopSidebarQuery.addEventListener("change", () => {
  document.body.classList.remove("is-menu-open");
  updateMenuToggle();
});

document.querySelectorAll(".side-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("is-menu-open");
    updateMenuToggle();
  });
});

function openHomeRoot() {
  activeHomeGroup = "";
  goToView("home");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function returnToHomeGroup() {
  const currentView = requestedView();
  if (currentView === "home") {
    if (activeHomeGroup) openHomeRoot();
    return;
  }
  if (history.state?.adminHomeShortcut === currentView ||
      (isPersonalSaleAccount() && ["sale", "vouchers", "expense"].includes(currentView))) {
    openHomeRoot();
    return;
  }
  activeHomeGroup = homeGroupForView(currentView);
  goToView("home");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

els.appBackButton?.addEventListener("click", returnToHomeGroup);
els.appHomeButton?.addEventListener("click", openHomeRoot);
els.sidebar?.querySelector(".brand")?.addEventListener("click", (event) => {
  event.preventDefault();
  openHomeRoot();
});
els.homeGroupBack?.addEventListener("click", openHomeRoot);
els.homeGroupGrid?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-home-group]");
  if (!button) return;
  activeHomeGroup = button.dataset.homeGroup;
  showView("home");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

async function handleQuickActionClick(event) {
  const button = event.target.closest("[data-quick-view]");
  if (!button) return;
  const view = button.dataset.quickView;
  goToView(view);
  if (event.currentTarget === els.adminDirectActions) {
    history.replaceState({ ...history.state, adminHomeShortcut: view }, "");
  }
  if (button.dataset.quickAction === "newSale" && await loadPageWorkspace()) startNewVoucher();
  if (button.dataset.quickAction === "adminCash" && await loadPageWorkspace()) {
    els.adminCashManager?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

els.quickActionGrid.addEventListener("click", handleQuickActionClick);
els.personalSaleActions.addEventListener("click", handleQuickActionClick);
els.saleAccountActions?.addEventListener("click", handleQuickActionClick);
els.adminDirectActions?.addEventListener("click", handleQuickActionClick);

[els.todayWorkQueue, els.attentionQueue].forEach((queue) => {
  queue.addEventListener("click", (event) => {
    const button = event.target.closest("[data-queue-view]");
    if (!button) return;
    openQueueTarget(button.dataset.queueView, button.dataset.queueSale, button.dataset.queueDraft);
  });
});

els.saleStepper.addEventListener("click", (event) => {
  const button = event.target.closest("[data-sale-step]");
  if (!button) return;
  setSaleStep(button.dataset.saleStep, { scroll: true });
});
els.saleStepBackButton?.addEventListener("click", () => moveSaleStep(-1));
els.saleStepNextButton?.addEventListener("click", () => moveSaleStep(1));

document.addEventListener("input", (event) => {
  if (event.target.classList?.contains("field-error")) event.target.classList.remove("field-error");
});

document.addEventListener("change", (event) => {
  if (event.target.classList?.contains("field-error")) event.target.classList.remove("field-error");
});

initializeMoneyBouquetFields(els.stockForm, renderStockCashValueField);
initializeMoneyBouquetFields(els.stockEditForm, renderEditStockCashValueField);
initializeBouquetAddOns(els.stockForm);
initializeBouquetAddOns(els.stockEditForm);

els.stockCategory.addEventListener("change", () => {
  renderSubcategories();
  if ((els.stockMode.value || "floral") === "floral" || productionBatchStock) forceAutoProductCode();
  renderStockCashValueField();
});
els.stockCategory.addEventListener("input", () => {
  renderSubcategories();
  if ((els.stockMode.value || "floral") === "floral" || productionBatchStock) forceAutoProductCode();
  renderStockCashValueField();
});
els.stockForm.productionDate.addEventListener("change", renderStockCashValueField);
els.stockForm.addEventListener("input", ({ target, currentTarget }) => {
  if (target === currentTarget.wholesaleCashPerUnit || target === currentTarget.quantity) {
    renderWholesaleCashTotal(currentTarget);
  }
});
els.stockModeSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-stock-entry-mode]");
  if (!button || productionBatchStock) return;
  if (linkingProductionOrderId && button.dataset.stockEntryMode !== "floral") {
    alert("Production order code ကို အရင်ပန်းစည်း Stock ပုံစံနဲ့ ထုတ်ပေးပါ");
    return;
  }
  els.stockMode.value = button.dataset.stockEntryMode;
  renderSubcategories();
  if (els.stockMode.value === "sku") {
    els.stockForm.productCode.value = "";
    els.stockForm.paperColor.value = "";
    els.stockForm.florist.value = "";
    stockPhotoDraft = null;
    els.stockPhotoInput.value = "";
    renderStockPhotoDraft();
  }
  renderStockEntryMode();
  showSkuRestockHint(null);
  els.stockForm.productCode.focus();
});

els.stockForm.productCode.addEventListener("input", autofillExistingSku);
els.stockForm.productCode.addEventListener("change", autofillExistingSku);

els.stockPhotoInput.addEventListener("change", (event) => handleStockPhotoFile(event.target.files?.[0]));
els.stockPhotoPreview.addEventListener("click", (event) => {
  if (event.target.closest("[data-remove-stock-photo]")) {
    stockPhotoDraft = null;
    els.stockPhotoInput.value = "";
    renderStockPhotoDraft();
    els.stockStatus.textContent = "Photo ဖယ်ပြီးပါပြီ";
    return;
  }
  if (event.target.closest("[data-preview-stock-photo]") && stockPhotoDraft?.dataUrl) {
    openStockPhoto({ productCode: els.stockForm.productCode.value, description: els.stockForm.description.value }, stockPhotoDraft.dataUrl);
  }
});

els.stockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addStock(event.currentTarget);
});
els.productionCodeEntryCancelButton?.addEventListener("click", () => cancelProductionCodeEntry());

els.saleForm.saleDate.addEventListener("change", () => {
  if (els.fulfillmentMethod.value === "walkin") {
    els.fulfillmentDate.value = els.saleForm.saleDate.value || today;
  }
  if (!els.productionOrderDate.value || els.productionOrderDate.value === today) {
    els.productionOrderDate.value = els.fulfillmentDate.value || els.saleForm.saleDate.value || today;
  }
});
els.fulfillmentDate.addEventListener("change", () => {
  els.productionOrderDate.value = els.fulfillmentDate.value || today;
});
els.fulfillmentMethod.addEventListener("change", () => {
  applyFulfillmentMethodPreset();
  syncSaleOrderFields();
});
els.saleItemType.addEventListener("change", renderSaleItemMode);
els.saleItemModeSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-sale-item-mode]");
  if (!button) return;
  els.saleItemType.value = button.dataset.saleItemMode;
  renderSaleItemMode();
  if (button.dataset.saleItemMode === "sku") els.saleProductCode.focus();
});
els.saleProductCode.addEventListener("input", renderStockLookup);
els.stockLookupDetails.addEventListener("click", (event) => {
  const button = event.target.closest("[data-select-stock-code]");
  if (!button) return;
  els.saleProductCode.value = button.dataset.selectStockCode;
  els.manualDescription.value = "";
  renderStockLookup();
  els.saleItemQty.focus();
});
els.receivedAmount.addEventListener("input", renderSaleItems);
els.saleDiscountAmount.addEventListener("input", renderSaleItems);
els.salePaymentType.addEventListener("change", renderSalePaymentLines);
els.paymentDate.addEventListener("change", renderSalePaymentLines);
document.querySelector("#saleCashExactButton").addEventListener("click", fillExactCashPayment);
els.addSalePaymentLineButton.addEventListener("click", addSalePaymentLine);
els.addSaleItemButton.addEventListener("click", addSaleItem);
els.cancelSaleItemEditButton?.addEventListener("click", () => {
  clearSaleItemInputs();
  els.saleStatus.textContent = "Item ပြင်တာ ပယ်ဖျက်ပြီး";
});
els.openProductionOrderButton.addEventListener("click", openProductionOrderFromSale);
els.saveSaleButton.addEventListener("click", saveSale);
els.productionOrderPhotos.addEventListener("change", handleProductionPhotos);
els.saleProductionPhotos.addEventListener("change", handleSaleProductionPhotos);
els.sendProductionOrderButton.addEventListener("click", async () => {
  if (await loadPageWorkspace()) sendProductionOrder();
});
els.cancelProductionEditButton.addEventListener("click", () => {
  clearProductionCompose();
  els.productionComposeStatus.textContent = "Edit cancel လုပ်ပြီး";
});
els.productionOrderPhotoPreview.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-production-photo]");
  if (!button) return;
  productionPhotoDraft.splice(Number(button.dataset.removeProductionPhoto), 1);
  renderProductionPhotoPreview();
});
els.newVoucherButton.addEventListener("click", startNewVoucher);
els.holdVoucherButton.addEventListener("click", () => holdSaleDraft());
els.deleteDraftButton.addEventListener("click", deleteActiveDraft);
els.draftList.addEventListener("click", (event) => {
  const openButton = event.target.closest("[data-open-draft]");
  if (openButton) {
    openSaleDraft(openButton.dataset.openDraft);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-draft]");
  if (deleteButton) deleteSaleDraft(deleteButton.dataset.deleteDraft);
});
for (const [button, action] of [
  [els.findVoucherButton, renderVoucherPaymentDetails],
  [els.loadVoucherButton, loadVoucherForEdit],
  [els.addVoucherPaymentButton, addVoucherPayment],
]) {
  button.addEventListener("click", async () => { if (await loadPageWorkspace()) action(); });
}
els.voucherSearch.addEventListener("input", () => {
  if (!pageDataEnabled || hasPageWorkspace()) renderVoucherPaymentDetails();
});
els.homePageSummary.addEventListener("click", (event) => {
  if (event.target.closest("[data-retry-home-page]")) refreshHomePage();
});
els.voucherPagePrevious.addEventListener("click", () => { voucherPage -= 1; renderVoucherHistory(); });
els.voucherPageNext.addEventListener("click", () => { voucherPage += 1; renderVoucherHistory(); });
els.voucherHistorySearch.addEventListener("input", () => {
  if (pageDataEnabled && !hasPageWorkspace()) {
    voucherPageRequest?.controller.abort();
    voucherPageRequest = null;
    clearTimeout(voucherPageSearchTimer);
    voucherPageSearchTimer = setTimeout(renderVoucherHistory, 250);
  } else renderVoucherHistory();
});
els.voucherHistoryDate.addEventListener("change", renderVoucherHistory);
document.querySelector("#voucherHistoryPrevDate").addEventListener("click", () => {
  els.voucherHistoryDate.stepDown();
  renderVoucherHistory();
});
document.querySelector("#voucherHistoryNextDate").addEventListener("click", () => {
  els.voucherHistoryDate.stepUp();
  renderVoucherHistory();
});
els.voucherHistoryPaymentType.addEventListener("change", renderVoucherHistory);
els.voucherHistorySort.addEventListener("change", renderVoucherHistory);
els.receivablesSearch?.addEventListener("input", renderReceivables);
els.receivablesDueDate?.addEventListener("change", renderReceivables);
els.receivablesStatus?.addEventListener("change", renderReceivables);
els.receivablesSort?.addEventListener("change", renderReceivables);
els.receivablesTable?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-open-receivable]");
  if (!button) return;
  openReceivablePaymentModal(button.dataset.openReceivable);
});
els.receivablePaymentForm?.addEventListener("submit", saveReceivablePayment);
els.fulfillmentFilterDate.addEventListener("change", renderFulfillmentTable);
els.fulfillmentSearch.addEventListener("input", renderFulfillmentTable);
els.fulfillmentFilterStatus.addEventListener("change", renderFulfillmentTable);
els.fulfillmentFilterMethod.addEventListener("change", renderFulfillmentTable);
els.thadingyutSearch?.addEventListener("input", renderThadingyutOrders);
els.codeCheckSearch?.addEventListener("input", renderCodeCheckTable);
els.productionOrderSearch.addEventListener("input", renderProductionOrders);
els.productionOrderDateFilter.addEventListener("change", renderProductionOrders);
document.querySelector("#clearProductionOrderDate").addEventListener("click", () => {
  els.productionOrderDateFilter.value = "";
  els.productionDateOptions.open = false;
  renderProductionOrders();
});
els.productionOrderFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-production-filter]");
  if (!button) return;
  els.productionOrderFilters.querySelectorAll("[data-production-filter]").forEach((option) => {
    option.setAttribute("aria-pressed", String(option === button));
  });
  if (button.dataset.productionFilter === "overdue") {
    els.productionOrderDateFilter.value = "";
    els.productionDateOptions.open = false;
  }
  renderProductionOrders();
});

const productionSkuDialog = document.querySelector("#productionSkuDialog");
const productionSkuForm = document.querySelector("#productionSkuForm");
let productionSkuOrderId = "";

function openProductionBatchSku(orderId) {
  const order = state.productionOrders.find((entry) => entry.id === orderId);
  const key = order && productionOrderBatchKey(order);
  const orders = key ? state.productionOrders.filter((entry) => productionOrderBatchKey(entry) === key) : [];
  if (orders.length < 2 || orders.some((entry) => entry.status !== "ready_for_code")) return;
  productionSkuOrderId = orderId;
  productionSkuForm.reset();
  document.querySelector("#productionSkuSummary").textContent = `${order.voucherNumber} · ${order.items?.[0]?.description || order.requirement || ""} · Qty ${orders.length}`;
  document.querySelector("#productionSkuStatus").hidden = true;
  productionSkuDialog.showModal();
}

document.querySelector("#productionSkuCancel").addEventListener("click", () => productionSkuDialog.close());
document.querySelector("#productionSkuNew").addEventListener("click", () => {
  const order = state.productionOrders.find((entry) => entry.id === productionSkuOrderId);
  const key = order && productionOrderBatchKey(order);
  if (!key || !canOpenView("stock")) {
    const status = document.querySelector("#productionSkuStatus");
    status.hidden = false;
    status.textContent = "SKU အသစ်ထုတ်ရန် Stock page access လိုပါတယ်။";
    return;
  }
  const orders = state.productionOrders.filter((entry) => productionOrderBatchKey(entry) === key);
  if (orders.length < 2 || orders.some((entry) => entry.status !== "ready_for_code")) return;
  const sale = state.sales.find((entry) => entry.id === order.sourceSaleId);
  const line = sale?.items?.find((item) => item.id === order.sourceSaleItemId);
  productionSkuDialog.close();
  cancelProductionCodeEntry();
  productionBatchStock = { orderId: order.id };
  editingStockId = "";
  const form = els.stockForm;
  els.stockMode.value = "sku";
  renderDropdowns("stock");
  els.stockCategory.value = state.categories.some((entry) => entry.name === "လက်ကား") ? "လက်ကား" : "";
  renderSubcategories();
  forceAutoProductCode();
  form.description.value = line?.description || order.requirement || "";
  form.salePrice.closest("label").hidden = true;
  form.productionDate.value = yangonCalendarDate();
  form.quantity.value = String(orders.length);
  form.quantity.readOnly = true;
  form.unitCost.required = true;
  form.inventoryLocation.value = "shop";
  form.inventoryLocation.disabled = true;
  els.stockModeSwitch.hidden = true;
  els.productionCodeEntryBanner.hidden = false;
  els.productionCodeEntryTitle.textContent = `SKU အသစ် · ${order.voucherNumber} · Qty ${orders.length}`;
  els.productionCodeEntryDescription.textContent = form.description.value;
  els.productionCodeEntryMessage.textContent = "သိမ်းလိုက်ရင် ဒီအစုကို SKU တစ်ခုတည်းနဲ့ Voucher မှာ ချိတ်ပေးမယ်။";
  els.stockStatus.textContent = "";
  renderStockEntryMode();
  goToView("stock");
});

async function linkProductionBatchSku(request) {
  if (!await flushSharedStateSave()) throw new Error("Cloud Sync ပြီးမှ ပြန်စမ်းပါ။");
  const response = await fetch("/api/production-batch-sku", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request), signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "SKU code ချိတ်မရသေးပါ။");
  voucherPageResult = null;
  await pullSharedStateAndReschedule();
  return result;
}

function showProductionBatchSkuSaved(result) {
  showActionNotice({ type: "success", title: `${result.code} · Qty ${result.quantity}`,
    message: "Voucher နဲ့ SKU ချိတ်ပြီး Production အစုကို Done မှတ်လိုက်ပါပြီ။" });
}

async function saveNewProductionBatchSku(form) {
  const button = form.querySelector('button[type="submit"]');
  if (!productionBatchStock || button.disabled) return;
  const request = { orderId: productionBatchStock.orderId, code: form.productCode.value, mode: "produce", create: true,
    description: form.description.value, category: form.category.value, subCategory: form.subCategory.value,
    unitCost: Number(form.unitCost.value), productionDate: form.productionDate.value };
  button.disabled = true;
  els.stockStatus.textContent = "Cloud သို့ SKU သိမ်းနေသည်…";
  try {
    const result = await linkProductionBatchSku(request);
    cancelProductionCodeEntry();
    goToView("production");
    showProductionBatchSkuSaved(result);
  } catch (error) {
    els.stockStatus.textContent = error?.message || "Cloud ချိတ်ဆက်မှု စစ်ပြီး ပြန်စမ်းပါ။";
  } finally {
    button.disabled = false;
  }
}

productionSkuForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = document.querySelector("#productionSkuStatus");
  const button = productionSkuForm.querySelector('[type="submit"]');
  if (button.disabled || !productionSkuOrderId) return;
  const { code, mode } = productionSkuForm.elements;
  code.value = normalizeCode(code.value);
  if (!code.value) {
    code.reportValidity();
    return;
  }
  const request = { orderId: productionSkuOrderId, code: code.value, mode: mode.value };
  button.disabled = true;
  status.hidden = false;
  status.textContent = "Cloud သို့ သိမ်းနေသည်…";
  try {
    const result = await linkProductionBatchSku(request);
    productionSkuDialog.close();
    showProductionBatchSkuSaved(result);
  } catch (error) {
    status.textContent = error?.message || "Cloud ချိတ်ဆက်မှု စစ်ပြီး ပြန်စမ်းပါ။";
  } finally {
    button.disabled = false;
  }
});

els.productionOrderList.addEventListener("click", (event) => {
  const acceptBatchButton = event.target.closest("[data-accept-production-batch]");
  if (acceptBatchButton) {
    updateProductionBatchStatus(acceptBatchButton.dataset.acceptProductionBatch, "making");
    return;
  }
  const readyBatchButton = event.target.closest("[data-ready-production-batch]");
  if (readyBatchButton) {
    updateProductionBatchStatus(readyBatchButton.dataset.readyProductionBatch, "ready_for_code");
    return;
  }
  const batchSku = event.target.closest("[data-production-batch-sku]");
  if (batchSku) {
    openProductionBatchSku(batchSku.dataset.productionBatchSku);
    return;
  }

  const photoButton = event.target.closest("[data-view-production-photo]");
  if (photoButton) {
    const [orderId, photoIndex] = photoButton.dataset.viewProductionPhoto.split("|");
    openProductionPhoto(orderId, photoIndex);
    return;
  }

  const openStockButton = event.target.closest("[data-production-open-stock]");
  if (openStockButton) {
    startProductionCodeEntry(openStockButton.dataset.productionOpenStock);
    return;
  }

  const editButton = event.target.closest("[data-edit-production-order]");
  if (editButton) {
    editProductionOrder(editButton.dataset.editProductionOrder);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-production-order]");
  if (deleteButton) {
    deleteProductionOrder(deleteButton.dataset.deleteProductionOrder);
    return;
  }

  const button = event.target.closest("[data-production-status]");
  if (!button) return;
  const [id, status] = button.dataset.productionStatus.split("|");
  updateProductionOrderStatus(id, status);
});

els.voucherHistoryList.addEventListener("click", async (event) => {
  const paymentButton = event.target.closest("[data-voucher-payment]");
  if (paymentButton) {
    if (!await loadPageWorkspace()) return;
    const sale = state.sales.find((item) => item.id === paymentButton.dataset.voucherPayment);
    if (!sale || activeRenderView !== "vouchers") return;
    const panel = document.querySelector("#voucherPaymentPanel");
    panel.open = true;
    els.voucherSearch.value = sale.voucherNumber;
    renderVoucherPaymentDetails();
    panel.querySelector("summary").focus();
    panel.scrollIntoView({ block: "start" });
    return;
  }

  const editButton = event.target.closest("[data-edit-voucher]");
  if (editButton) {
    if (await loadPageWorkspace()) loadVoucherById(editButton.dataset.editVoucher);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-voucher]");
  if (deleteButton && await loadPageWorkspace()) deleteVoucher(deleteButton.dataset.deleteVoucher);
});

els.fulfillmentTable.addEventListener("change", (event) => {
  const select = event.target.closest("[data-fulfillment-status]");
  if (!select) return;
  updateFulfillmentStatus(select.dataset.fulfillmentStatus, select.value);
});

els.fulfillmentTable.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-voucher]");
  if (!editButton) return;
  loadVoucherById(editButton.dataset.editVoucher);
});

[els.thadingyutPendingTable, els.thadingyutCompletedTable].forEach((table) => {
  table?.addEventListener("click", (event) => {
    const editButton = event.target.closest("[data-edit-voucher]");
    if (!editButton) return;
    loadVoucherById(editButton.dataset.editVoucher);
  });
});

els.codeCheckTable?.addEventListener("click", (event) => {
  const notRequiredButton = event.target.closest("[data-code-not-required]");
  if (notRequiredButton) {
    const [saleId, itemId] = notRequiredButton.dataset.codeNotRequired.split("|");
    markSavedSaleItemCodeNotRequired(saleId, itemId);
    return;
  }

  const button = event.target.closest("[data-code-check-link]");
  if (!button) return;
  const rowId = button.dataset.codeCheckLink;
  const input = [...els.codeCheckTable.querySelectorAll("[data-code-check-input]")].find((node) => node.dataset.codeCheckInput === rowId);
  const [saleId, itemId] = rowId.split("|");
  linkSavedSaleItemToStock(saleId, itemId, input?.value || "");
});

els.codeCheckTable?.addEventListener("keydown", (event) => {
  const input = event.target.closest("[data-code-check-input]");
  if (!input || event.key !== "Enter") return;
  event.preventDefault();
  const [saleId, itemId] = input.dataset.codeCheckInput.split("|");
  linkSavedSaleItemToStock(saleId, itemId, input.value);
});

els.voucherPaymentDetails.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save-payment]");
  if (saveButton) {
    saveVoucherPayment(saveButton.dataset.savePayment);
    return;
  }

  const deletePaymentButton = event.target.closest("[data-delete-payment]");
  if (deletePaymentButton) {
    deleteVoucherPayment(deletePaymentButton.dataset.deletePayment);
    return;
  }

  const deleteVoucherButton = event.target.closest("[data-delete-current-voucher]");
  if (deleteVoucherButton) deleteVoucher(deleteVoucherButton.dataset.deleteCurrentVoucher);
});

els.saleItemList.addEventListener("click", (event) => {
  const batchToggle = event.target.closest("[data-sale-batch-toggle]");
  if (batchToggle) {
    const details = document.getElementById(batchToggle.getAttribute("aria-controls"));
    details.hidden = !details.hidden;
    batchToggle.setAttribute("aria-expanded", String(!details.hidden));
    return;
  }
  const photoButton = event.target.closest("[data-sale-production-photos]");
  if (photoButton) {
    els.saleProductionPhotos.dataset.itemId = photoButton.dataset.saleProductionPhotos;
    els.saleProductionPhotos.click();
    return;
  }

  const clearPhotos = event.target.closest("[data-clear-sale-production-photos]");
  if (clearPhotos) {
    const item = saleItems.find((entry) => entry.id === clearPhotos.dataset.clearSaleProductionPhotos);
    if (item && !loadingSaleProductionPhotos.has(item)) {
      item.productionPhotos = [];
      renderSaleItems();
    }
    return;
  }

  const editButton = event.target.closest("[data-edit-sale-item]");
  if (editButton) {
    editSaleItem(editButton.dataset.editSaleItem);
    return;
  }

  const linkButton = event.target.closest("[data-link-sale-item]");
  if (linkButton) {
    linkSaleItemToStock(linkButton.dataset.linkSaleItem);
    return;
  }

  const button = event.target.closest("[data-remove-sale-item]");
  if (!button) return;
  removeSaleItem(button.dataset.removeSaleItem);
});

els.saleItemList.addEventListener("keydown", (event) => {
  const input = event.target.closest("[data-link-stock-code]");
  if (!input || event.key !== "Enter") return;
  event.preventDefault();
  linkSaleItemToStock(input.dataset.linkStockCode);
});

els.salePaymentLineList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-sale-payment-line]");
  if (!button) return;
  removeSalePaymentLine(button.dataset.removeSalePaymentLine);
});

els.expenseForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (isDeliveryExpenseEntry(event.currentTarget)) {
    void saveDeliveryExpense(event.currentTarget);
    return;
  }
  addExpense(event.currentTarget);
});
els.expenseForm.addEventListener("input", renderDeliveryExpenseFields);
els.expenseForm.category.addEventListener("change", renderDeliveryExpenseFields);
els.expenseDate.addEventListener("change", (event) => {
  const selectedDate = event.target.value || today;
  editingExpenseId = "";
  els.expenseForm.reset();
  els.expenseDate.value = selectedDate;
  renderDropdowns();
  renderDeliveryExpenseFields();
  setButtonIconLabel(els.expenseForm.querySelector("button[type=\"submit\"]"), "plus", "Expense ထည့်မယ်");
  renderExpenseTable();
});

els.expenseCategoryFilter?.addEventListener("change", renderExpenseTable);

document.querySelector("#purchaseAddItem").addEventListener("click", () => addPurchaseItem(true));
document.querySelector("#purchaseItems").addEventListener("input", renderPurchaseDraftTotal);
document.querySelector("#purchaseForm").paidAmount.addEventListener("input", renderPurchaseDraftTotal);
document.querySelector("#purchaseForm").supplierChoice.addEventListener("change", (event) => {
  const form = event.target.form;
  syncPurchaseSupplierInput(form);
  if (!form.supplier.disabled) form.supplier.focus();
});
document.querySelector("#purchaseItems").addEventListener("change", (event) => {
  const field = event.target;
  const row = field.closest("tr");
  const code = row.querySelector('[name="productCode"]');
  if (field.name === "kind") {
    code.disabled = field.value !== "sku";
    code.required = !code.disabled;
    const quantity = row.querySelector('[name="quantity"]');
    quantity.min = quantity.step = code.disabled ? "0.001" : "1";
  }
  if (field === code) {
    const sku = state.stock.find((item) => isQuantityTrackedSku(item) && item.trackQuantity !== false && normalizeCode(item.productCode) === normalizeCode(code.value));
    if (sku) row.querySelector('[name="name"]').value = sku.description || sku.productCode;
  }
});
document.querySelector("#purchaseItems").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-purchase-item]");
  if (!button) return;
  button.closest("tr").remove();
  if (!event.currentTarget.rows.length) addPurchaseItem(true);
  renderPurchaseDraftTotal();
});
document.querySelector("#purchaseForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("#purchaseStatus");
  const { total, paid } = renderPurchaseDraftTotal();
  const fields = purchaseCreateFields(form);
  if (!form.supplierChoice.value || !fields.supplier) {
    status.hidden = false;
    status.textContent = "Supplier နာမည်ကို ရွေးပါ သို့မဟုတ် ထည့်ပါ။";
    return;
  }
  if (total <= 0 || !Number.isSafeInteger(paid) || paid < 0 || paid > total) {
    status.hidden = false;
    status.textContent = "အဝယ်စုစုပေါင်းနဲ့ ပေးငွေကို စစ်ပါ။";
    return;
  }
  const purchase = await submitPurchaseRequest(form, status, fields);
  if (purchase) finishPurchaseCreate(form, purchase, JSON.stringify(purchaseCreateFields(form)) === JSON.stringify(fields));
});
document.querySelector("#purchasePaymentForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const purchase = await submitPurchaseRequest(form, document.querySelector("#purchasePaymentStatus"), {
    action: "pay", id: selectedPurchaseId, date: form.date.value, channel: form.channel.value, amount: Number(form.amount.value),
  });
  if (purchase && selectedPurchaseId === purchase.id) form.amount.value = "";
});
document.querySelector("#purchaseRetry").addEventListener("click", async () => {
  const form = document.querySelector("#purchaseForm");
  const pending = pendingPurchase(pendingPurchaseKey(form));
  if (!pending) return;
  const purchase = await submitPurchaseRequest(form, document.querySelector("#purchaseStatus"), pending.fields);
  if (purchase) finishPurchaseCreate(form, purchase, JSON.stringify(purchaseCreateFields(form)) === JSON.stringify(pending.fields));
});
document.querySelector("#purchasePaymentRetry").addEventListener("click", async () => {
  const form = document.querySelector("#purchasePaymentForm");
  const pending = pendingPurchase(pendingPurchaseKey(form));
  if (!pending) return;
  const purchase = await submitPurchaseRequest(form, document.querySelector("#purchasePaymentStatus"), pending.fields);
  if (purchase && selectedPurchaseId === purchase.id && Number(form.amount.value) === pending.fields.amount) form.amount.value = "";
});
document.querySelector("#purchaseHistoryMonth").addEventListener("change", () => {
  selectedPurchaseId = "";
  renderPurchase();
});
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-open-purchase]");
  if (button && hasPermission("purchase")) openPurchase(button.dataset.openPurchase);
});

els.expenseTable.addEventListener("click", (event) => {
  const detailsButton = event.target.closest("[data-expense-details]");
  if (detailsButton) {
    detailsButton.setAttribute("aria-expanded", String(detailsButton.getAttribute("aria-expanded") === "false"));
    return;
  }

  const editButton = event.target.closest("[data-edit-expense]");
  if (editButton) {
    editExpense(editButton.dataset.editExpense);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-expense]");
  if (deleteButton) deleteExpense(deleteButton.dataset.deleteExpense);
});

els.stockEditForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveStockEdit(event.currentTarget);
});

els.editStockPhotoInput.addEventListener("change", (event) => handleStockPhotoFile(event.target.files?.[0], true));
els.editStockPhotoPreview.addEventListener("click", (event) => {
  const item = state.stock.find((stockItem) => stockItem.id === editingStockId);
  if (!item) return;
  if (event.target.closest("[data-remove-stock-photo]")) {
    editStockPhotoDraft = item.photo?.key ? { remove: true } : null;
    els.editStockPhotoInput.value = "";
    renderEditStockPhotoDraft();
    return;
  }
  if (event.target.closest("[data-preview-stock-photo]")) {
    openStockPhoto(item, editStockPhotoDraft?.dataUrl || stockPhotoUrl(item.photo));
  }
});

els.editStockCategory.addEventListener("change", () => {
  renderStockEditSubcategories();
  renderEditStockCashValueField();
});
els.stockEditForm.productionDate.addEventListener("change", renderEditStockCashValueField);

els.cashFloatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addCashFloatAllocation(event.currentTarget);
});
els.cashFloatOpeningForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveCashFloatOpeningUnsold(event.currentTarget);
});
els.cashFloatLedger.addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-cash-float]");
  if (button) deleteCashFloatAllocation(button.dataset.deleteCashFloat);
});
els.adminCashAccountsForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  saveAdminCashAccounts(event.currentTarget);
});
function setAdminCashMonth(month) {
  const validMonth = /^\d{4}-(0[1-9]|1[0-2])$/.test(month) ? month : currentMonth;
  els.adminCashMonth.value = validMonth < ADMIN_CASH_FIRST_MONTH ? ADMIN_CASH_FIRST_MONTH : validMonth;
  renderAdminCashManager();
}
els.adminCashMonth?.addEventListener("change", (event) => setAdminCashMonth(event.currentTarget.value));
function moveAdminCashMonth(offset) {
  const current = new Date(`${cashMonthStart(selectedAdminCashMonth())}T00:00:00Z`);
  current.setUTCMonth(current.getUTCMonth() + offset);
  const nextMonth = current.toISOString().slice(0, 7);
  setAdminCashMonth(nextMonth);
}
els.adminCashPreviousMonth?.addEventListener("click", () => moveAdminCashMonth(-1));
els.adminCashNextMonth?.addEventListener("click", () => moveAdminCashMonth(1));
els.adminCashSection?.addEventListener("change", (event) => {
  document.querySelectorAll("[data-admin-cash-panel]").forEach((panel) => {
    const isActive = panel.dataset.adminCashPanel === event.currentTarget.value;
    panel.hidden = !isActive;
    panel.classList.toggle("is-active", isActive);
  });
  renderAdminCashSection();
});
els.adminCashEntryType?.addEventListener("change", (event) => {
  const action = event.currentTarget.value;
  const isShortfall = action === "shortfall";
  const closing = action === "closing" || isShortfall;
  els.adminCashTransferForm.hidden = closing;
  const form = els.adminDailyCashSaleForm;
  form.hidden = !closing;
  if (closing) {
    document.querySelector("#adminDailyCashDateLabel").textContent = isShortfall ? "Shortfall ရက်စွဲ" : "ရောင်းသည့်ရက်";
    form.amount.min = isShortfall ? "1" : "0";
    form.note.placeholder = isShortfall ? "ဥပမာ - Cash Expense ပိုသုံးထားသည့် လိုငွေ" : "";
    form.querySelector('button[type="submit"]').textContent = isShortfall ? "Shortfall သိမ်းမယ်" : "Business Cash ပေါင်းမယ်";
  } else {
    syncAdminCashTransferChannel();
  }
});
els.adminCashTransferForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  addAdminCashTransfer(event.currentTarget, { newNotesDeposit: els.adminCashEntryType.value === "new-notes-deposit" });
});
els.adminCashTransferForm?.fromAccount.addEventListener("change", syncAdminCashTransferChannel);
els.adminCashTransferForm?.toAccount.addEventListener("change", syncAdminCashTransferChannel);
els.adminDailyCashSaleForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  saveAdminDailyCashSale(event.currentTarget, els.adminCashEntryType.value === "shortfall");
});
const handleAdminCashLedgerClick = (event) => {
  const toggleButton = event.target.closest("[data-toggle-admin-cash-card]");
  if (toggleButton) {
    const card = toggleButton.closest(".admin-cash-daily-card");
    const details = card?.querySelector(".admin-cash-daily-list");
    if (!details) return;
    const willOpen = details.hidden;
    details.hidden = !willOpen;
    card.classList.toggle("is-open", willOpen);
    toggleButton.setAttribute("aria-expanded", String(willOpen));
    return;
  }
  const legacyButton = event.target.closest("[data-delete-admin-cash-float]");
  if (legacyButton) {
    deleteCashFloatAllocation(legacyButton.dataset.deleteAdminCashFloat);
    return;
  }
  const recordButton = event.target.closest("[data-delete-admin-cash-record]");
  if (recordButton) deleteAdminCashRecord(recordButton.dataset.recordType, recordButton.dataset.deleteAdminCashRecord);
};
[els.adminBusinessTransferLedger, els.adminCashSummaryImports, els.adminCashBusinessAdded, els.adminCashShortfall, els.adminCashLedger, els.adminNewNotesLedger]
  .forEach((ledger) => ledger?.addEventListener("click", handleAdminCashLedgerClick));
els.adminProductionDailyTotals?.addEventListener("click", (event) => {
  const card = event.target.closest("[data-production-cash-date]");
  if (card) openProductionCashDailyModal(card.dataset.productionCashDate);
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    closeModal(document.querySelector(`#${button.dataset.closeModal}`), { confirmed: true });
  });
});

document.querySelectorAll(".modal-backdrop").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal(modal);
  });
});

document.addEventListener("click", (event) => {
  const photoButton = event.target.closest("[data-open-stock-photo]");
  if (photoButton) {
    const item = state.stock.find((stockItem) => stockItem.id === photoButton.dataset.openStockPhoto);
    if (item) openStockPhoto(item);
    return;
  }
  const button = event.target.closest("[data-view-voucher]");
  if (!button) return;
  openPaymentHistoryModal(button.dataset.viewVoucher);
});

document.querySelector("#inventoryResults").addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  if (button.dataset.action === "print") {
    setSelectedStock(button.dataset.id);
    window.print();
  }

  if (button.dataset.action === "photo") {
    const item = state.stock.find((stockItem) => stockItem.id === button.dataset.id);
    if (item) openStockPhoto(item);
  }

  if (button.dataset.action === "edit") {
    editStock(button.dataset.id);
  }

  if (button.dataset.action === "delete") {
    deleteStock(button.dataset.id);
  }

  if (button.dataset.action === "move-inventory") {
    moveStockInventory(button.dataset.id);
  }

  if (button.dataset.action === "reserve") {
    toggleStockReservation(button.dataset.id);
  }
});

document.querySelector("#inventoryResults").addEventListener("click", (event) => {
  const skuSalesButton = event.target.closest("[data-inventory-sku-sales]");
  if (skuSalesButton) {
    openInventorySkuSalesModal(skuSalesButton.dataset.inventorySkuSales);
    return;
  }

  const button = event.target.closest("[data-inventory-voucher]");
  if (!button) return;
  openPaymentHistoryModal(button.dataset.inventoryVoucher);
});

els.inventorySkuSalesBody.addEventListener("click", (event) => {
  const button = event.target.closest("[data-edit-inventory-voucher]");
  if (!button) return;
  closeModal(els.inventorySkuSalesModal);
  loadVoucherById(button.dataset.editInventoryVoucher);
});

els.staffForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  await addStaff(event.currentTarget);
});

els.salePersonForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addSalePerson(event.currentTarget);
});

els.staffList.addEventListener("change", (event) => {
  const select = event.target.closest("[data-staff-role], [data-staff-sale-person-mode]");
  if (!select) return;
  if (select.dataset.staffSalePersonMode) updateStaffSalePersonMode(select.dataset.staffSalePersonMode, select.value);
  else updateStaff(select.dataset.staffRole, select.value);
});

els.staffList.addEventListener("submit", (event) => {
  if (!event.target.matches("[data-staff-access]")) return;
  event.preventDefault();
  void saveStaffPageAccess(event.target);
});

els.staffList.addEventListener("click", async (event) => {
  const savePasswordButton = event.target.closest("[data-save-staff-password]");
  if (savePasswordButton) {
    const id = savePasswordButton.dataset.saveStaffPassword;
    const input = els.staffList.querySelector(`[data-staff-password="${id}"]`);
    await updateStaffPassword(id, input?.value || "");
    return;
  }

  const button = event.target.closest("[data-remove-staff]");
  if (!button) return;
  removeStaff(button.dataset.removeStaff);
});

els.salePersonList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-sale-person]");
  if (!button) return;
  removeSalePerson(button.dataset.removeSalePerson);
});

els.categoryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addCategory(event.currentTarget);
});

els.categoryList.addEventListener("click", (event) => {
  const removeCategoryButton = event.target.closest("[data-remove-category]");
  if (removeCategoryButton) removeCategory(removeCategoryButton.dataset.removeCategory);

  const removeSubCategoryButton = event.target.closest("[data-remove-subcategory]");
  if (removeSubCategoryButton) {
    const [categoryId, subCategory] = removeSubCategoryButton.dataset.removeSubcategory.split("|");
    removeSubCategory(categoryId, subCategory);
  }
});

els.expenseCategoryForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  addExpenseCategory(event.currentTarget);
});

els.expenseCategoryList?.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-expense-category]");
  if (editButton) {
    editExpenseCategory(editButton.dataset.editExpenseCategory);
    return;
  }

  const removeButton = event.target.closest("[data-remove-expense-category]");
  if (removeButton) removeExpenseCategory(removeButton.dataset.removeExpenseCategory);
});

document.querySelector("#auditStart").addEventListener("click", () => {
  resetAuditQuantity();
  document.querySelector("#auditFilter").value = "pending";
  if (!hasPermission("inventory")) return;
  const location = document.querySelector("#auditLocation").value;
  const existing = state.stockAudits.find((audit) => audit.location === location && !audit.completedAt);
  if (existing) {
    selectedStockAuditId = existing.id;
    document.querySelector("#auditFeedback").textContent = "စစ်ဆဲမှတ်တမ်းကို ဆက်ဖွင့်ထားပါသည်။";
  } else {
    const expected = stockAuditExpected(state.stock, location);
    if (!expected.length) {
      document.querySelector("#auditFeedback").textContent = "ဤနေရာတွင် စစ်ရန် stock မရှိပါ။";
      return;
    }
    const audit = { id: uid("audit"), location, startedAt: new Date().toISOString(), startedBy: currentStaff()?.name || "", expected };
    state.stockAudits.push(audit);
    selectedStockAuditId = audit.id;
    const savedOnDevice = saveState({ stockAudit: true });
    document.querySelector("#auditFeedback").textContent = savedOnDevice
      ? "Stock အသစ် စစ်ဆေးမှု စပါပြီ။"
      : "ဖုန်းထဲ စစ်ဆေးမှု မသိမ်းနိုင်ပါ။ Cloud သိမ်းပြီးကြောင်း ပေါ်သည်အထိ စောင့်ပါ။";
  }
  renderStockAudit();
  document.querySelector("#auditBarcode").focus();
});
document.querySelector("#auditScanForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!hasPermission("inventory")) return;
  const input = document.querySelector("#auditBarcode");
  const audit = currentStockAudit();
  const code = input.value.trim();
  if (!audit || audit.completedAt || !code) return;
  const duplicate = state.stockAuditScans.some((scan) => scan.auditId === audit.id
    && normalizeCode(scan.productCode || audit.expected.find((item) => item.stockId === scan.stockId)?.productCode || "") === normalizeCode(code));
  if (duplicate) {
    document.querySelector("#auditFeedback").textContent = `⚠ ${code} — Already scanned / Scan လုပ်ပြီးသားပါ။ ထပ်မသိမ်းပါ။`;
    input.value = "";
    input.focus();
    return;
  }
  const addedDuringAudit = addLiveStockToAudit(audit, state.stock, code);
  const sku = auditSkuItem(audit, code, state.stock);
  const qtyInput = document.querySelector("#auditQty");
  if (sku && qtyInput.dataset.code !== normalizeCode(code)) {
    qtyInput.value = "";
    qtyInput.dataset.code = normalizeCode(code);
    document.querySelector("#auditQtyField").hidden = false;
    document.querySelector("#auditFeedback").textContent = (sku.description || code) + " — စစ်တွေ့ Qty ထည့်ပါ။";
    qtyInput.focus();
    return;
  }
  const countedQuantity = Number(qtyInput.value);
  if (sku && (!qtyInput.value.trim() || !Number.isSafeInteger(countedQuantity) || countedQuantity < 0)) {
    document.querySelector("#auditFeedback").textContent = "Qty ကို 0 သို့မဟုတ် အပေါင်းကိန်းပြည့် ထည့်ပါ။";
    qtyInput.focus();
    return;
  }
  {
    state.stockAuditScans.push({ id: uid("audit-scan"), auditId: audit.id, productCode: code, ...(sku ? {itemType:"sku", countedQuantity} : {}), scannedAt: new Date().toISOString(), staffName: currentStaff()?.name || "" });
    resetAuditQuantity();
    const savedOnDevice = saveState({ stockAudit: true });
    const needsReview = audit.expected.filter((item) => normalizeCode(item.productCode) === normalizeCode(code)).length !== 1;
    document.querySelector("#auditFeedback").textContent = !savedOnDevice
      ? `⚠ ${code} — ဖုန်းထဲ မသိမ်းနိုင်ပါ။ Cloud သိမ်းပြီးကြောင်း ပေါ်သည်အထိ စောင့်ပါ။`
      : !needsReview
      ? addedDuringAudit
        ? `✓ ${code} — စာရင်းစစ်နေစဉ် စစ်သည့်နေရာသို့ ရောက်လာသောပစ္စည်းအဖြစ် မှန်ကန်စွာ Scan ပြီးပါပြီ။`
        : `✓ ${code} — Scan ပြီးပါပြီ။ မစစ်ရသေးစာရင်းမှ အလိုအလျောက် ဖယ်ထားသည်။`
      : `⚠ ${code} — မူလစာရင်းနှင့် မကိုက်ပါ။ “ပြန်စစ်ရန်” တွင် ထည့်ထားသည်။`;
    if (needsReview) document.querySelector("#auditFilter").value = "exceptions";
    document.querySelector("#auditSearch").value = "";
    renderStockAudit();
  }
  input.value = "";
  input.focus();
});
document.querySelector("#auditEdit").addEventListener("click", () => {
  if (currentStaff()?.role !== "admin") return;
  const audit = currentStockAudit();
  if (!audit) return;
  if (audit.completedAt) {
    audit.previousCompletedAt = audit.completedAt;
    audit.previousCompletedBy = audit.completedBy || "";
  }
  delete audit.completedAt;
  delete audit.completedBy;
  audit.saleEditingEnabled = true;
  audit.updatedAt = new Date().toISOString();
  audit.updatedBy = currentStaff()?.name || "";
  saveState({ stockAudit: true });
  document.querySelector("#auditFeedback").textContent = "မှတ်တမ်း ပြန်ပြင်နိုင်ပါပြီ။ Sale account များလည်း Code / Qty ပြင်နိုင်ပါပြီ။";
  renderStockAudit();
  document.querySelector("#auditBarcode").focus();
});

document.querySelector("#auditSplitPending").addEventListener("click", () => {
  if (!pendingAuditSplitEnabled || currentStaff()?.role !== "admin") return;
  const source = currentStockAudit();
  const plan = planPendingAuditSplit(source, state.stockAuditScans, state.stock);
  if (!plan.selected.length) {
    document.querySelector("#auditFeedback").textContent = "ဆိုင်ထဲမရောက်သေးစာရင်းနှင့် ကိုက်သော Scan မရှိပါ။";
    return;
  }
  if (!confirm(plan.selected.length + " Scan ကို ဆိုင်ထဲမရောက်သေး မှတ်တမ်းအဖြစ် ခွဲပြီး တိုက်စစ်မည်လား?")) return;
  const now = new Date().toISOString();
  const staff = currentStaff()?.name || "";
  const audit = { id: uid("audit"), location: "pending", startedAt: now, startedBy: staff, completedAt: now, completedBy: staff,
    expected: plan.expected, sourceAuditId: source.id, sourceStartedAt: source.startedAt, snapshotAt: now };
  source.splitHistory = [...(source.splitHistory || []), { targetAuditId: audit.id, at: now, by: staff, scans: plan.selected.map((scan) => ({ ...scan })) }];
  for (const scan of plan.selected) {
    scan.originalAuditId = scan.originalAuditId || source.id;
    scan.auditId = audit.id;
    scan.updatedAt = now;
    scan.updatedBy = staff;
  }
  source.updatedAt = now;
  source.updatedBy = staff;
  state.stockAudits.push(audit);
  selectedStockAuditId = audit.id;
  saveState({ stockAudit: true });
  document.querySelector("#auditFilter").value = "all";
  document.querySelector("#auditFeedback").textContent = plan.selected.length + " Scan ကို သီးခြားခွဲပြီး တိုက်စစ်ပြီးပါပြီ။";
  renderStockAudit();
});

document.querySelector("#auditDelete").addEventListener("click", () => {
  if (currentStaff()?.role !== "admin") return;
  const audit = currentStockAudit();
  if (!audit) return;
  const label = new Date(audit.startedAt).toLocaleString() + " · " + inventoryLocationLabel(audit.location);
  if (!confirm(label + "\nဤစစ်ဆေးမှုမှတ်တမ်းနှင့် ၎င်း၏ Scan မှတ်တမ်းအားလုံးကို ဖျက်မည်လား?")) return;
  state.stockAudits = state.stockAudits.filter((row) => row.id !== audit.id);
  state.stockAuditScans = state.stockAuditScans.filter((row) => row.auditId !== audit.id);
  selectedStockAuditId = "";
  saveState({ stockAudit: true });
  document.querySelector("#auditFeedback").textContent = "စစ်ဆေးမှုမှတ်တမ်း ဖျက်ပြီးပါပြီ။";
  renderStockAudit();
});

document.querySelector("#auditRows").addEventListener("click", (event) => {
  const useCode = event.target.closest("[data-use-audit-code]");
  if (useCode) {
    if (!hasPermission("inventory") || !currentStockAudit() || currentStockAudit().completedAt) return;
    resetAuditQuantity();
    document.querySelector("#auditBarcode").value = useCode.dataset.useAuditCode;
    document.querySelector("#auditBarcode").focus();
    return;
  }
  const button = event.target.closest("[data-edit-audit-scan], [data-remove-audit-scan]");
  if (!button) return;
  const audit = currentStockAudit();
  if (!canEditAuditScans(audit, currentStaff()?.role)) return;
  if (button.hasAttribute("data-remove-audit-scan") && currentStaff()?.role !== "admin") return;
  const id = button.dataset.editAuditScan || button.dataset.removeAuditScan;
  const scan = state.stockAuditScans.find((row) => row.id === id && row.auditId === audit.id);
  if (!scan) return;
  if (button.hasAttribute("data-edit-audit-scan")) {
    const code = prompt("Barcode / Product Code ပြင်ရန်", scan.productCode || audit.expected.find((item) => item.stockId === scan.stockId)?.productCode || "");
    if (code === null) return;
    const value = code.trim();
    if (!value || state.stockAuditScans.some((row) => row !== scan && row.auditId === audit.id
      && normalizeCode(row.productCode || audit.expected.find((item) => item.stockId === row.stockId)?.productCode || "") === normalizeCode(value))) {
      document.querySelector("#auditFeedback").textContent = value ? "ဤ Code ကို scan လုပ်ပြီးသားပါ။" : "Barcode / Code ထည့်ပါ။";
      return;
    }
    const sku = auditSkuItem(audit, value, state.stock);
    let countedQuantity;
    if (sku) {
      const entry = prompt("စစ်တွေ့ Qty", scan.countedQuantity == null ? "" : String(scan.countedQuantity));
      if (entry === null) return;
      countedQuantity = Number(entry);
      if (!entry.trim() || !Number.isSafeInteger(countedQuantity) || countedQuantity < 0) {
        document.querySelector("#auditFeedback").textContent = "Qty ကို 0 သို့မဟုတ် အပေါင်းကိန်းပြည့် ထည့်ပါ။";
        return;
      }
    }
    delete scan.countedQuantity;
    delete scan.itemType;
    if (sku) { scan.itemType = "sku"; scan.countedQuantity = countedQuantity; }
    scan.productCode = value;
    delete scan.stockId;
    scan.updatedAt = new Date().toISOString();
    scan.updatedBy = currentStaff()?.name || "";
  } else {
    if (!confirm("ဤ Scan မှတ်တမ်းကို ဖယ်မည်လား?")) return;
    state.stockAuditScans = state.stockAuditScans.filter((row) => row !== scan);
  }
  saveState({ stockAudit: true });
  document.querySelector("#auditFeedback").textContent = "မှတ်တမ်း ပြင်ဆင်ပြီးပါပြီ။";
  renderStockAudit();
});

document.querySelector("#auditPdf").addEventListener("click", printStockAuditReport);
document.querySelector("#auditFinish").addEventListener("click", () => {
  if (!hasPermission("inventory")) return;
  const audit = currentStockAudit();
  if (!audit || audit.completedAt) return;
  const report = reconcileStockAudit(audit, state.stockAuditScans);
  const checked = new Set(report.matched.map((scan) => scan.stockId)).size;
  const pending = Math.max(0, audit.expected.length - checked);
  const warning = pending || report.exceptions.length
    ? `မစစ်ရသေး ${pending} ခု၊ ပြန်စစ်ရန် ${report.exceptions.length} ခု ရှိနေသေးသည်။\n\nမပြီးသေးဘဲ အပြီးသတ်မည်လား?`
    : `Stock ${checked} ခုလုံး Scan ပြီးပါပြီ။\n\nစစ်ဆေးမှုကို အပြီးသတ်မည်လား?`;
  if (!confirm(warning)) return;
  audit.completedAt = new Date().toISOString();
  audit.completedBy = currentStaff()?.name || "";
  audit.saleEditingEnabled = false;
  audit.updatedAt = audit.completedAt;
  saveState({ stockAudit: true });
  document.querySelector("#auditFeedback").textContent = "Code အားလုံး တိုက်စစ်ပြီး ရလဒ်သိမ်းထားပါပြီ။";
  document.querySelector("#auditFilter").value = "all";
  renderStockAudit();
});
document.querySelector("#auditBarcode").addEventListener("input", resetAuditQuantity);

document.querySelector("#auditRefresh").addEventListener("click", async () => {
  const button = document.querySelector("#auditRefresh");
  button.disabled = true;
  try {
    await pullSharedStateAndReschedule({ initial: true });
    renderStockAudit();
    document.querySelector("#auditFeedback").textContent = !sharedSyncReady
      ? "Cloud မှ ပြင်ခွင့်မရသေးပါ။ Internet စစ်ပြီး ပြန်နှိပ်ပါ။"
      : document.querySelector("#auditBarcode").disabled
        ? "ဤမှတ်တမ်းကို Admin က ပြန်ဖွင့်ပေးရန် လိုပါသည်။"
        : "နောက်ဆုံးစာရင်း ရပါပြီ။ Scan အသစ်ထည့်နိုင်ပါပြီ။";
  } finally { button.disabled = false; }
});

document.querySelector("#auditSession").addEventListener("change", (event) => {
  resetAuditQuantity();
  selectedStockAuditId = event.target.value;
  document.querySelector("#auditFeedback").textContent = "";
  renderStockAudit();
});
for (const id of ["auditLocation", "auditFilter", "auditSort"]) document.getElementById(id).addEventListener("change", renderStockAudit);
document.querySelector("#auditSearch").addEventListener("input", renderStockAudit);
document.querySelector("#stock-audit").addEventListener("click", (event) => {
  const button = event.target.closest("[data-audit-filter]");
  if (!button) return;
  document.querySelector("#auditFilter").value = button.dataset.auditFilter;
  renderStockAudit();
});

const inventoryViewport = window.matchMedia("(max-width: 700px)");
const inventoryFilters = document.querySelector("#inventoryFilters");
const inventoryFilterToggle = document.querySelector("#inventoryFilterToggle");
function setInventoryFiltersOpen(open) {
  inventoryFilters.hidden = !open;
  inventoryFilterToggle.setAttribute("aria-expanded", String(open));
}
setInventoryFiltersOpen(!inventoryViewport.matches);
inventoryViewport.addEventListener("change", () => {
  setInventoryFiltersOpen(!inventoryViewport.matches);
  if (["inventory", "shop-inventory", "stock-inventory"].includes(activeRenderView)) renderInventory();
});
inventoryFilterToggle.addEventListener("click", () => setInventoryFiltersOpen(inventoryFilters.hidden));
const inventoryMoneyGroups = document.querySelector("#inventoryMoneyGroups");
inventoryMoneyGroups.addEventListener("toggle", () => {
  if (inventoryMoneyGroups.open) renderInventoryMoneyGroups(els.inventoryLocationFilter.value);
});
inventoryMoneyGroups.addEventListener("click", (event) => {
  const button = event.target.closest("[data-inventory-money-group]");
  if (!button) return;
  els.inventoryCategoryFilter.value = "";
  renderInventorySubcategoryFilter();
  els.inventoryTypeFilter.value = "all";
  els.inventoryFilter.value = "available";
  els.inventorySearch.value = button.dataset.inventoryMoneyGroup;
  inventoryMoneyGroups.open = false;
  renderInventory();
  document.querySelector("#inventoryAvailableTotal").scrollIntoView({ block: "nearest" });
});
document.querySelector("#inventoryClearFilters").addEventListener("click", () => {
  els.inventoryCategoryFilter.value = "";
  els.inventoryNoteCountFilter.value = "";
  renderInventorySubcategoryFilter();
  els.inventoryFilter.value = "all";
  els.inventoryTypeFilter.value = "all";
  renderInventory();
});
els.inventorySearch.addEventListener("input", () => {
  clearTimeout(inventorySearchTimer);
  inventorySearchTimer = setTimeout(() => {
    if (["inventory", "shop-inventory", "stock-inventory"].includes(activeRenderView)) renderInventory();
  }, 120);
});
document.querySelector("#inventoryPreviousPage").addEventListener("click", () => {
  inventoryPage -= 1;
  renderInventory();
  if (inventoryViewport.matches) document.querySelector("#inventoryResults").scrollIntoView({ block: "start" });
});
document.querySelector("#inventoryNextPage").addEventListener("click", () => {
  inventoryPage += 1;
  renderInventory();
  if (inventoryViewport.matches) document.querySelector("#inventoryResults").scrollIntoView({ block: "start" });
});
els.inventoryFilter.addEventListener("change", renderInventory);
els.inventoryTypeFilter.addEventListener("change", renderInventory);
els.inventoryLocationFilter.addEventListener("change", renderInventory);
els.inventoryCategoryFilter.addEventListener("change", () => {
  renderInventorySubcategoryFilter();
  renderInventory();
});
els.inventorySubCategoryFilter.addEventListener("change", renderInventory);
els.inventoryNoteCountFilter.addEventListener("input", renderInventory);

els.stickerStockSelect.addEventListener("change", () => {
  setSelectedStock(els.stickerStockSelect.value);
});
els.stickerCodeInput.addEventListener("change", () => {
  const item = stockByCode(els.stickerCodeInput.value);
  if (item) setSelectedStock(item.id);
});
els.stickerCodeInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  addStickerCodeToQueue();
});
els.addStickerCodeButton.addEventListener("click", addStickerCodeToQueue);
if (els.addOldDesignAvailableStickersButton) {
  els.addOldDesignAvailableStickersButton.addEventListener("click", addOldDesignAvailableStickersToQueue);
}
els.clearStickerQueueButton.addEventListener("click", () => {
  stickerQueue = [];
  renderStickerQueue();
});
els.stickerQueue.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-sticker]");
  if (!button) return;
  stickerQueue = stickerQueue.filter((entry) => entry.id !== button.dataset.removeSticker);
  renderStickerQueue();
});
[
  els.stickerWidth,
  els.stickerHeight,
  els.stickerOrientation,
  els.stickerCodeSize,
  els.stickerPriceSize,
  els.stickerShowPrice,
  els.stickerBorder,
  els.stickerDpi,
  els.settingStickerWidth,
  els.settingStickerHeight,
  els.settingStickerOrientation,
  els.settingStickerCodeSize,
  els.settingStickerPriceSize,
  els.settingStickerBorder,
  els.settingStickerDpi,
].filter(Boolean).forEach((control) => {
  control.addEventListener("input", updateStickerSettings);
  control.addEventListener("change", updateStickerSettings);
});

if (els.printLatestButton) {
  els.printLatestButton.addEventListener("click", () => {
    const item = latestStockForSticker(state.stock, latestStockEntryId);
    if (!item) {
      els.stockStatus.textContent = "Sticker ထုတ်ရန် Stock မရှိသေးပါ";
      return;
    }
    applyStickerSettings();
    renderPrintArea([item]);
    window.print();
  });
}

if (els.openStickerButton) {
  els.openStickerButton.addEventListener("click", () => {
    location.hash = "#sticker";
  });
}

els.printStickerButton.addEventListener("click", () => {
  if (stickerItemsToPrint().length) {
    applyStickerSettings();
    renderPrintArea();
    window.print();
  } else {
    els.stickerStatus.textContent = "Product Code ရွေးပြီးမှ Print နှိပ်ပါ";
  }
});

if (els.shareStickerButton) {
  els.shareStickerButton.addEventListener("click", shareStickerPng);
}
els.actionNoticeStickerButton.addEventListener("click", exportSavedStockSticker);

document.querySelectorAll("[data-report-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    reportMode = button.dataset.reportMode;
    document.querySelectorAll("[data-report-mode]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    els.summaryDateNav.hidden = reportMode === "month";
    els.summaryMonth.hidden = reportMode === "day";
    renderSummary();
  });
});

els.summaryDate.addEventListener("change", renderSummary);
els.summaryPrevDate.addEventListener("click", () => shiftSummaryDate(-1));
els.summaryNextDate.addEventListener("click", () => shiftSummaryDate(1));
els.summaryMonth.addEventListener("change", renderSummary);
els.dailyTransferButton?.addEventListener("click", transferDailySummary);
els.financeMonth?.addEventListener("change", renderFinance);
els.financeOpeningAccount?.addEventListener("change", () => renderFinanceOpeningForm());
els.financeOpeningForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  saveFinanceOpeningBalance(event.currentTarget);
});
els.financePayableForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  addFinancePayable(event.currentTarget);
});
els.financePayablePaymentForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  addFinancePayablePayment(event.currentTarget);
});
els.financePayableRows?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-payable]");
  if (!button) return;
  deleteFinancePayable(button.dataset.deletePayable);
});
els.summaryCostCard.addEventListener("click", openSoldCostDetails);
els.summaryCostCard.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openSoldCostDetails();
  }
});
els.paymentSummary.addEventListener("click", (event) => {
  const button = event.target.closest("[data-payment-type]");
  if (!button) return;
  renderPaymentDetailList(periodPayments(), button.dataset.paymentType);
});

els.paymentDetailList.addEventListener("click", (event) => {
  const more = event.target.closest("[data-more-report-payments]");
  if (more) {
    renderPaymentDetailList(periodPayments(), more.dataset.moreReportPayments, Number(more.dataset.paymentCount));
    return;
  }
  const button = event.target.closest("[data-summary-voucher]");
  if (!button) return;
  openPaymentHistoryModal(button.dataset.summaryVoucher);
});

els.paymentHistoryBody.addEventListener("click", async (event) => {
  const editVoucherButton = event.target.closest("[data-modal-edit-voucher]");
  if (editVoucherButton) {
    if (!await loadPageWorkspace()) return;
    closeModal(els.paymentHistoryModal);
    loadVoucherById(editVoucherButton.dataset.modalEditVoucher);
    return;
  }

  const editPaymentsButton = event.target.closest("[data-modal-edit-payments]");
  if (editPaymentsButton) {
    if (!await loadPageWorkspace()) return;
    const hasEditors = els.paymentHistoryBody.querySelector("[data-payment-row]");
    openPaymentHistoryModal(editPaymentsButton.dataset.modalEditPayments, !hasEditors);
    return;
  }

  const savePaymentButton = event.target.closest("[data-modal-save-payment]");
  if (savePaymentButton) {
    saveVoucherPayment(
      savePaymentButton.dataset.modalSavePayment,
      savePaymentButton.dataset.saleId,
      els.paymentHistoryBody
    );
    return;
  }

  const deletePaymentButton = event.target.closest("[data-modal-delete-payment]");
  if (deletePaymentButton) {
    deleteVoucherPayment(deletePaymentButton.dataset.modalDeletePayment, deletePaymentButton.dataset.saleId);
  }
});

els.exportButton.addEventListener("click", openExportModal);
els.reportExportButton.addEventListener("click", openReportExportModal);
els.exportType.addEventListener("change", renderExportOptions);
els.exportForm.addEventListener("submit", (event) => {
  event.preventDefault();
  runExport(event.currentTarget);
});

els.importButton.addEventListener("click", openImportModal);
els.importType.addEventListener("change", () => {
  importRows = [];
  importHeaders = [];
  els.applyImportButton.disabled = true;
  renderImportMapping();
});
els.importInput.addEventListener("change", parseImportSource);
els.parseImportButton.addEventListener("click", parseImportSource);
els.applyImportButton.addEventListener("click", applyImport);

els.resetButton.addEventListener("click", () => {
  const ok = confirm("Stock, sale, expense data အားလုံးဖျက်မည်။ Staff / Category setting မဖျက်ပါ။ သေချာပါသလား?");
  if (!ok) return;
  state.stock = [];
  state.sales = [];
  state.expenses = [];
  state.productionOrders = [];
  state.saleDrafts = [];
  state.cashFloatAllocations = [];
  state.wholesaleCashPurchases = [];
  state.cashFloatOpeningUnsold = {
    effectiveDate: CASH_FLOAT_START_DATE,
    amount: 0,
    note: "",
    updatedAt: "",
    updatedBy: "",
  };
  state.adminCashAccounts = {
    effectiveDate: ADMIN_CASH_START_DATE,
    businessOpening: 0,
    businessOpeningByChannel: normalizeBusinessCashBalances(),
    personalOpening: 0,
    productionEffectiveDate: CASH_FLOAT_START_DATE,
    productionOpening: 0,
    note: "",
    updatedAt: "",
    updatedBy: "",
    productionNote: "",
    productionUpdatedAt: "",
    productionUpdatedBy: "",
  };
  state.adminCashPeriods = [];
  state.adminCashTransfers = [];
  state.adminDailyCashSales = [];
  state.adminDailyTransfers = [];
  selectedStockId = "";
  saleItems = [];
  activeSaleDraftId = "";
  saveState();
  renderAll();
});

initializeTheme();
initializeSidebar();
initializeNavigationGroups();
initializeLucideIcons();
renderStockEntryMode();
renderStockPhotoDraft();
renderSaleItemMode();
syncSaleOrderFields();
renderAll();
startSharedSync();
if (staffSessionEnabled) void initializeCloudStaff();


// Explicit preview avoids regenerating large reports on every filter change.
document.querySelector('#previewExport').addEventListener('click', () => {
  const form = els.exportForm;
  const preview = document.querySelector('#exportPreview');
  preview.hidden = false;
  if (form.startDate.value && form.endDate.value && form.startDate.value > form.endDate.value) {
    preview.textContent = 'Start Date must be on or before End Date.';
    return;
  }
  const options = Object.fromEntries(new FormData(form));
  const data = exportRows(options);
  preview.innerHTML = `<strong>${escapeHtml(data.title)}</strong><p>${escapeHtml(options.startDate || 'All dates')} — ${escapeHtml(options.endDate || 'Present')} · ${data.rows.length} rows · First 8 rows</p><div class="report-preview-scroll"><table><thead><tr>${data.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${data.rows.slice(0, 8).map(row => `<tr>${data.headers.map((_, i) => `<td>${escapeHtml(exportCellText(row[i]))}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${data.headers.length}">No records for the selected filters.</td></tr>`}</tbody></table></div>`;
});
els.exportForm.addEventListener('change', () => { document.querySelector('#exportPreview').hidden = true; });
document.querySelectorAll('[data-export-period]').forEach(button => button.addEventListener('click', () => {
  const period = button.dataset.exportPeriod;
  els.exportForm.startDate.value = period === 'all' ? '' : period === 'month' ? monthStart(today) : today;
  els.exportForm.endDate.value = period === 'all' ? '' : today;
  document.querySelector('#exportPreview').hidden = true;
}));
