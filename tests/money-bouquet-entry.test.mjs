import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const app = await readFile(new URL("../app.js", import.meta.url), "utf8");
const code = (pattern) => app.match(pattern)[0];
const context = vm.createContext({
  normalizeCode: (value) => value,
  normalizedSalesProductText: (value) => value.toLowerCase(),
  els: {},
  state: { customBouquetShapes: [], categories: [] },
  populateSelect(select, options) { select.options = options; },
  Option: function Option(label, value, defaultSelected, selected) {
    Object.assign(this, { label, value, defaultSelected, selected });
  },
});
vm.runInContext([
  code(/^const MONEY_BOUQUET_DENOMINATIONS = .+$/m),
  code(/^const BOUQUET_SHAPES = .+$/m),
  code(/^const FLOWER_BOUQUET_CATEGORY = .+$/m),
  code(/^const CHOCOLATE_BOUQUET_CATEGORY = .+$/m),
  ...["DOLL_BOUQUET_CATEGORY", "GIFT_SET_CATEGORY", "OTHER_GIFT_PRODUCT", "DOLL_BOUQUET_TYPES", "GIFT_SET_TYPES", "GIFT_SET_TOY_TYPES"].map((name) => code(new RegExp(`^const ${name} = .+$`, "m"))),
  code(/^const FLOWER_BOUQUET_TYPES = \{[\s\S]*?^};/m),
  code(/^function moneyBouquetCashValue\([\s\S]*?^}/m),
  code(/^function normalizeBouquetShapeName\([\s\S]*?^}/m),
  code(/^function bouquetShapeLabel\([\s\S]*?^}/m),
  code(/^function readBouquetShape\([\s\S]*?^}/m),
  code(/^function rememberBouquetShape\([\s\S]*?^}/m),
  code(/^function renderBouquetShapeOptions\([\s\S]*?^}/m),
  code(/^function moneyBouquetDetails\([\s\S]*?^}/m),
  code(/^function readMoneyBouquetFields\([\s\S]*?^}/m),
  code(/^function flowerBouquetDetails\([\s\S]*?^}/m),
  code(/^function readFlowerBouquetFields\([\s\S]*?^}/m),
  code(/^function flowerBouquetLayout\([\s\S]*?^}/m),
  code(/^function renderStockSubcategory\([\s\S]*?^}/m),
  code(/^function normalizeStockCategories\([\s\S]*?^}/m),
  code(/^function giftProductKind\([\s\S]*?^}/m),
  code(/^function stockSubcategoryLabel\([\s\S]*?^}/m),
  code(/^function renderStockPaperColorRequirement\([\s\S]*?^}/m),
  code(/^function giftProductDetails\([\s\S]*?^}/m),
  code(/^function readGiftProductFields\([\s\S]*?^}/m),
  code(/^function renderGiftProductFields\([\s\S]*?^}/m),
  code(/^function bouquetAddOnUnit\([\s\S]*?^}/m),
  code(/^function bouquetAddOnDetails\([\s\S]*?^}/m),
  code(/^function bouquetAddOnText\([\s\S]*?^}/m),
  code(/^function renderBouquetAddOnUnit\([\s\S]*?^}/m),
  code(/^function describeBouquetWithAddOns\([\s\S]*?^}/m),
  code(/^function stockDescriptionWithoutAddOns\([\s\S]*?^}/m),
  code(/^function readBouquetAddOnRow\([\s\S]*?^}/m),
  code(/^function readBouquetAddOns\([\s\S]*?^}/m),
  code(/^function closeBouquetAddOnEditor\([\s\S]*?^}/m),
  code(/^function renderStockBouquetFields\([\s\S]*?^}/m),
  code(/^function stickerDescription\([\s\S]*?^}/m),
  code(/^function isMoneyBouquetCategory\([\s\S]*?^}/m),
  code(/^function isCashInventoryItem\([\s\S]*?^}/m),
  code(/^function cakeSizeFromProductText\([\s\S]*?^}/m),
  code(/^function bestSellingProductGroup\([\s\S]*?^}/m),
].join("\n"), context);

test("money bouquet choices calculate the cash and canonical description", () => {
  const details = context.moneyBouquetDetails("5000", "100", "round", " အနီ ");
  assert.equal(details.description, "5000 × 100 အဝိုင်း (အနီ)");
  assert.equal(details.cashValue, 500000);
  assert.equal(context.moneyBouquetCashValue(5000, 100), 500000);
  for (const count of ["", "0", "-1", "2.5", Number.MAX_SAFE_INTEGER]) {
    assert.equal(context.moneyBouquetDetails("5000", count, "round"), null);
  }
  assert.equal(context.moneyBouquetDetails("5000", "100", ""), null);
  assert.equal(context.moneyBouquetDetails("4999", "100", "round"), null);
  const typed = context.readMoneyBouquetFields({
    subCategory: { value: "5000" },
    bouquetNoteCount: { value: "37" },
    bouquetShape: { value: "upright" },
    paperColor: { value: "ပန်းရောင်" },
  });
  assert.equal(typed.cashValue, 185000);
  assert.equal(typed.description, "5000 × 37 အထောင် (ပန်းရောင်)");
  assert.equal(context.moneyBouquetDetails("5000", "37", "fan"), null);
  assert.equal(context.stickerDescription({
    description: typed.description, paperColor: "ပန်းရောင်", moneyBouquet: { shape: "upright" },
  }), typed.description);
  assert.equal(context.stickerDescription({ description: "နှင်းဆီ", paperColor: "အနီ" }), "နှင်းဆီ (အနီ)");
});

test("sales grouping uses structured bouquet shapes and preserves the legacy grouping", () => {
  const stock = { id: "m-1", category: "ငွေသားပန်းစည်း" };
  const lookup = { firstById: new Map([[stock.id, stock]]), firstByCode: new Map() };
  const saleItem = { stockId: stock.id, productCode: "M001", description: "5000x100" };
  assert.equal(context.bestSellingProductGroup(saleItem, lookup), "ငွေသားပန်းစည်း 5000 × 100");
  stock.moneyBouquet = { denomination: 5000, noteCount: 100, shape: "round" };
  assert.equal(context.bestSellingProductGroup(saleItem, lookup), "ငွေသားပန်းစည်း 5000 × 100 အဝိုင်း");
  stock.moneyBouquet.shape = "heart";
  assert.equal(context.bestSellingProductGroup(saleItem, lookup), "ငွေသားပန်းစည်း 5000 × 100 အသည်း");
});

test("single-flower bouquets require a positive bloom count and mixed bouquets discard it", () => {
  for (const type of ["ရေမွှေးနှင်းဆီ", "နယ်သာလန်", "နှင်းဆီအစစ်", "နေကြာ", "ဂျူးလစ်"]) {
    for (const invalid of ["", "0", "-1", "1.5"]) {
      assert.equal(context.flowerBouquetDetails(type, invalid, "round", "အဖြူ"), null);
    }
    assert.equal(context.flowerBouquetDetails(type, "12", "", "အဖြူ"), null);
    const details = context.flowerBouquetDetails(type, "12", "round", "အဖြူ");
    assert.equal(details.flowerBouquet.bloomCount, 12);
    assert.equal(details.flowerBouquet.shape, "round");
    assert.equal(details.description, `${type} 12 ပွင့် အဝိုင်း (အဖြူ)`);
    assert.equal(context.stickerDescription({ ...details, paperColor: "အဖြူ" }), details.description);
  }
  for (const type of ["ပန်းတုစုံ", "ပန်းစစ်စုံ"]) {
    const details = context.flowerBouquetDetails(type, "12", "upright", "အဖြူ");
    assert.equal(Object.hasOwn(details.flowerBouquet, "bloomCount"), false);
    assert.equal(details.description, `${type} အထောင် (အဖြူ)`);
  }
});

test("switching from a single flower to mixed hides the count field and clears its value", () => {
  const countLabel = {};
  const countField = { querySelector: () => countLabel };
  const form = {
    querySelector: (selector) => selector === "[data-flower-bloom-count]" ? countField : { querySelector: () => ({}) },
    subCategory: { value: "ဂျူးလစ်" },
    bloomCount: { value: "12" },
    paperColor: { value: "အဖြူ", setCustomValidity() {} },
    description: {},
    cashValue: { matches: () => true },
    bouquetNoteCount: { closest: () => ({}) },
    bouquetShape: { value: "heart", closest: () => ({}) },
    customBouquetShape: { closest: () => ({}), setCustomValidity() {} },
    giftToyPresence: { closest: () => ({}) },
    giftOtherName: { closest: () => ({}), setCustomValidity() {} },
  };
  context.renderStockBouquetFields(form, false, true);
  assert.equal(countField.hidden, false);
  assert.equal(form.bloomCount.required, true);
  assert.equal(countLabel.textContent, "အပွင့်အရေအတွက်");
  form.subCategory.value = "ချောကလက်";
  context.renderStockBouquetFields(form, false, true);
  assert.equal(countField.hidden, false);
  assert.equal(form.bloomCount.required, true);
  assert.equal(countLabel.textContent, "ချောကလက် လုံးရေ");
  assert.equal(form.description.value, "ချောကလက် 12 လုံး အသည်း (အဖြူ)");
  form.subCategory.value = "ပန်းစစ်စုံ";
  context.renderStockBouquetFields(form, false, true);
  assert.equal(countField.hidden, true);
  assert.equal(form.bloomCount.required, false);
  assert.equal(form.bloomCount.disabled, true);
  assert.equal(form.bloomCount.value, "");
  assert.equal(form.bouquetShape.required, true);
  assert.equal(form.description.value, "ပန်းစစ်စုံ အသည်း (အဖြူ)");
});

test("Gift Set is a separate category and keeps an existing configuration", () => {
  const saved = [{ id: "doll", name: "အရုပ်ပန်းစည်း", prefix: "D", subcategories: [] }];
  const categories = context.normalizeStockCategories(saved);
  assert.equal(saved.length, 1);
  assert.equal(categories[0].prefix, "D");
  assert.equal(categories[1].name, "Gift Set");
  assert.equal(categories[1].prefix, "GS");
  categories[1].prefix = "G";
  assert.equal(context.normalizeStockCategories(categories).length, 2);
  assert.equal(context.normalizeStockCategories(categories)[1].prefix, "G");
});

test("standalone chocolate stock uses a fixed type and makes the item and sticker descriptions from the piece count", () => {
  const label = {};
  const form = {
    category: { value: "ချောကလက်ပန်းစည်း" },
    subCategory: { value: "", closest: () => label },
    bloomCount: { value: "10" },
    bouquetShape: { value: "upright" },
    customBouquetShape: { value: "" },
    paperColor: { value: "အနီ" },
    querySelector: () => ({}),
  };
  const layout = context.flowerBouquetLayout(form.category.value);
  assert.equal(layout, "chocolate");
  context.renderStockSubcategory(form, layout);
  assert.equal(label.hidden, true);
  assert.equal(form.subCategory.value, "ချောကလက်");
  const details = context.readFlowerBouquetFields(form);
  assert.equal(details.flowerBouquet.bloomCount, 10);
  assert.equal(details.description, "ချောကလက် 10 လုံး အထောင် (အနီ)");
  assert.equal(context.stickerDescription({ ...details, paperColor: "အနီ" }), details.description);
  form.bloomCount.value = "0";
  assert.equal(context.readFlowerBouquetFields(form), null);
});

test("doll bouquets require a count while only gift boxes and bags require a toy choice", () => {
  assert.equal(context.giftProductKind("အရုပ်ပန်းစည်း"), "doll");
  assert.equal(context.giftProductKind("Gift Set"), "gift");
  assert.equal(context.giftProductDetails("doll", "ဖော့ရုပ်", "", "", "", "အနီ"), null);
  assert.equal(context.giftProductDetails("doll", "ဖော့ရုပ်", "5", "", "", "အနီ").description, "ဖော့ရုပ် 5 ရုပ် (အနီ)");
  for (const type of ["မုန့်ဘူး", "မုန့်အိတ်"]) {
    const name = type === "မုန့်ဘူး" ? "မု့န် box" : type;
    assert.equal(context.giftProductDetails("gift", type, "", "", "", "အဖြူ"), null);
    assert.equal(context.giftProductDetails("gift", type, "", "included", "", "အဖြူ").description, `${name} အရုပ်ပါ (အဖြူ)`);
    assert.equal(context.giftProductDetails("gift", type, "", "not-included", "", "အဖြူ").description, `${name} အရုပ်မပါ (အဖြူ)`);
  }
  const christmas = context.giftProductDetails("gift", "Christmas Set", "5", "included", "", "အနီ");
  assert.equal(christmas.description, "Christmas Set (အနီ)");
  assert.equal(Object.hasOwn(christmas.giftProduct, "quantity"), false);
  assert.equal(Object.hasOwn(christmas.giftProduct, "toyPresence"), false);
  assert.equal(context.giftProductDetails("gift", "အခြား", "", "", " ဓာတ်ပုံ Set ", "အဖြူ").description, "ဓာတ်ပုံ Set (အဖြူ)");
});

test("Gift Set accepts no paper color and keeps the existing box category value", () => {
  const mark = {};
  const form = { category: { value: "Gift Set" }, paperColor: {}, querySelector: () => mark };
  context.renderStockPaperColorRequirement(form, true);
  assert.equal(form.paperColor.required, false);
  assert.equal(mark.hidden, true);
  const box = context.giftProductDetails("gift", "မုန့်ဘူး", "", "included", "", "  ");
  assert.equal(box.giftProduct.type, "မုန့်ဘူး");
  assert.equal(box.description, "မု့န် box အရုပ်ပါ");
  assert.equal(context.stickerDescription({ ...box, paperColor: "" }), box.description);
  form.category.value = "အရုပ်ပန်းစည်း";
  context.renderStockPaperColorRequirement(form, true);
  assert.equal(form.paperColor.required, true);
  assert.equal(mark.hidden, false);
});

test("custom shapes are shared by both bouquet types, deduplicated, and offered on the next entry", () => {
  const form = { bouquetShape: { value: "other" }, customBouquetShape: { value: "  Mini   Fan " } };
  const shape = context.readBouquetShape(form);
  assert.equal(shape, "custom:Mini Fan");
  assert.equal(context.state.customBouquetShapes.length, 0);
  context.rememberBouquetShape(shape);
  form.customBouquetShape.value = "mini fan";
  assert.equal(context.readBouquetShape(form), shape);
  context.rememberBouquetShape(context.readBouquetShape(form));
  assert.equal(context.state.customBouquetShapes.length, 1);
  form.customBouquetShape.value = "အထောင်";
  assert.equal(context.readBouquetShape(form), "upright");
  form.customBouquetShape.value = "   ";
  assert.equal(context.readBouquetShape(form), "");

  assert.equal(context.moneyBouquetDetails("5000", "10", shape).description, "5000 × 10 Mini Fan");
  assert.equal(context.flowerBouquetDetails("ပန်းတုစုံ", "", shape, "အဖြူ").description, "ပန်းတုစုံ Mini Fan (အဖြူ)");
  const options = [];
  const nextForm = { bouquetShape: { value: "", add: (option) => options.push(option), replaceChildren: (option) => options.push(option) } };
  context.els.stockForm = nextForm;
  context.renderBouquetShapeOptions(nextForm);
  assert.deepEqual(options.filter((option) => option.defaultSelected).map((option) => option.value), ["upright"]);
  assert.deepEqual(options.slice(-2).map((option) => option.value), [shape, "other"]);
});

test("bouquet add-ons retain their units and can be edited without duplicating the description", () => {
  const chocolate = context.bouquetAddOnDetails("ချောကလက်", "5");
  const rose = context.bouquetAddOnDetails("နှင်းဆီအစစ်", "5");
  assert.equal(context.bouquetAddOnDetails("ပန်းတုစုံ", "5"), null);
  assert.equal(context.bouquetAddOnDetails("ချောကလက်", "1.5"), null);
  assert.equal(context.bouquetAddOnDetails("ချောကလက်", ""), null);
  const bouquetAddOns = [chocolate, rose];
  const base = "5000 × 20 အဝိုင်း (အနီ)";
  const description = context.describeBouquetWithAddOns(base, bouquetAddOns, "အနီ");
  assert.equal(description, "5000 × 20 အဝိုင်း + ချောကလက် 5 လုံး + နှင်းဆီအစစ် 5 ပွင့် (အနီ)");
  const stock = { description, bouquetAddOns, paperColor: "အနီ", moneyBouquet: {} };
  assert.equal(context.stockDescriptionWithoutAddOns(stock), base);
  assert.equal(context.stickerDescription(stock), description);
  const manualDescription = context.describeBouquetWithAddOns("အရုပ်ပန်းစည်း", bouquetAddOns);
  assert.equal(context.stockDescriptionWithoutAddOns({ description: manualDescription, bouquetAddOns }), "အရုပ်ပန်းစည်း");

  const rows = [{ type: "ချောကလက်", quantity: "5" }, { type: "နှင်းဆီအစစ်", quantity: "" }];
  const form = { querySelectorAll: () => rows.map(({ type, quantity }) => ({
    querySelector: (selector) => ({ value: selector.endsWith("type]") ? type : quantity }),
  })) };
  assert.equal(context.readBouquetAddOns(form), null);
  rows[1].quantity = "5";
  assert.equal(context.bouquetAddOnText(context.readBouquetAddOns(form)), "ချောကလက် 5 လုံး + နှင်းဆီအစစ် 5 ပွင့်");
});

test("a chocolate add-on does not change the linked bouquet's best-selling group", () => {
  const stock = {
    id: "flower-1", category: "ပန်းပန်းစည်း", paperColor: "အဖြူ", flowerBouquet: {},
    description: "နေကြာ 8 ပွင့် အထောင် + ချောကလက် 5 လုံး (အဖြူ)",
    bouquetAddOns: [{ type: "ချောကလက်", quantity: 5 }],
  };
  const lookup = { firstById: new Map([[stock.id, stock]]), firstByCode: new Map() };
  assert.equal(context.bestSellingProductGroup({ stockId: stock.id, productCode: "F001", description: stock.description }, lookup), "နေကြာ");
});

test("doll add-ons use the doll count label and preserve the unit in the description", () => {
  for (const type of ["ဖော့ရုပ်", "ဘွဲ့ရုပ်", "ကောက်စက်ရုပ်", "ကီးချိန်းရုပ်", "ကားကပ်ရုပ်", "Blind Box", "အရုပ် (အမျိုးအစားမသတ်မှတ်)"]) {
    const entry = context.bouquetAddOnDetails(type, "2");
    assert.equal(context.bouquetAddOnText([entry]), `${type} 2 ရုပ်`);
  }
  const label = {};
  context.renderBouquetAddOnUnit({ querySelector: (selector) => selector.endsWith("type]") ? { value: "ဖော့ရုပ်" } : label });
  assert.equal(label.textContent, "အရုပ်ရေ");
  assert.equal(context.bouquetAddOnDetails("ဖော့ရုပ်", "0"), null);
});

test("only valid add-ons collapse into a compact editable summary and remain part of the save", () => {
  const summary = { hidden: true, setAttribute() {} };
  const editor = { hidden: false };
  let reported = false;
  const count = { value: "", reportValidity: () => { reported = true; } };
  const elements = {
    "[data-bouquet-add-on-type]": { value: "ချောကလက်" },
    "[data-bouquet-add-on-count]": count,
    "[data-edit-bouquet-add-on]": summary,
    "[data-bouquet-add-on-editor]": editor,
  };
  const row = { querySelector: (selector) => elements[selector] };
  assert.equal(context.closeBouquetAddOnEditor(row), false);
  assert.equal(reported, true);
  assert.equal(editor.hidden, false);
  count.value = "10";
  assert.equal(context.closeBouquetAddOnEditor(row), true);
  assert.equal(summary.hidden, false);
  assert.equal(summary.textContent, "ချောကလက် 10 လုံး");
  assert.equal(editor.hidden, true);
  const entries = context.readBouquetAddOns({ querySelectorAll: () => [row] });
  assert.equal(context.bouquetAddOnText(entries), "ချောကလက် 10 လုံး");
});
