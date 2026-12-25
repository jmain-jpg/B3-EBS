import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

test("fresh cashier entry starts with voucher details and keeps walk-in customer details collapsed", () => {
  assert.match(html, /data-sale-step="info" aria-current="step"[\s\S]*?data-sale-step="items"[\s\S]*?data-sale-step="payment"/);
  assert.match(html, /sale-step-panel is-active" id="saleForm" data-step-panel="info"/);
  assert.match(html, /<details class="cashier-more-options" id="saleCustomerDetails">/);
  assert.match(app, /let activeSaleStep = "info"/);
  assert.match(app, /const saleStepOrder = \["info", "items", "payment"\]/);
});

test("exact cash fills the remaining balance without staging a payment or replacing non-cash input", () => {
  const salePaymentType = { value: "Cash" };
  const receivedAmount = { value: "2000" };
  const feedback = {};
  let renderCount = 0;
  const context = vm.createContext({
    els: { salePaymentType, receivedAmount },
    document: { querySelector: () => feedback },
    hasPermission: () => true,
    editingSaleId: "sale-1",
    state: { sales: [{ id: "sale-1", paid: 20000 }] },
    salePaid: (sale) => sale.paid,
    currentSaleTotal: () => 80000,
    pendingSalePaymentTotal: () => 10000,
    renderSaleItems: () => { renderCount += 1; },
    money: (amount) => String(amount),
  });
  for (const name of ["balanceBeforeCurrentPayment", "setSaleCashExactFeedback", "fillExactCashPayment"]) {
    const source = app.match(new RegExp(`^function ${name}\\([\\s\\S]*?^}`, "m"));
    assert.ok(source, name);
    vm.runInContext(source[0], context);
  }
  context.fillExactCashPayment();
  assert.equal(receivedAmount.value, "50000");
  assert.equal(renderCount, 1);

  salePaymentType.value = "KBZPay";
  receivedAmount.value = "5000";
  context.fillExactCashPayment();
  assert.equal(salePaymentType.value, "KBZPay");
  assert.equal(receivedAmount.value, "5000");
  assert.equal(renderCount, 1);
  assert.match(feedback.textContent, /Payment Line/);
});

test("cashier exposes discount amount and reason with net totals", () => {
  assert.match(html, /id="saleDiscountAmount"[^>]*name="discountAmount"/);
  assert.match(html, /id="saleDiscountReason"[^>]*name="discountReason"/);
  assert.match(html, /id="cashierSubtotal"/);
  assert.match(html, /id="cashierDiscount"/);
  assert.doesNotMatch(html, /id="saleNetTotal"/);
  assert.doesNotMatch(html, /id="saleBalancePreview"/);
});

test("personal sale logins assign themselves while shared shop logins can choose a seller", () => {
  const salePerson = { value: "" };
  let staff = { id: "seller-1", name: "Online Seller", role: "cashier" };
  const context = vm.createContext({
    els: { salePerson },
    currentStaff: () => staff,
    state: {
      sales: [{ id: "old-sale", salePerson: "Former Seller" }],
      saleDrafts: [{ id: "draft-1", salePerson: "Shop Seller" }],
    },
    editingSaleId: "",
    activeSaleDraftId: "",
    activeSalePersons: () => [{ name: "Shop Seller" }],
    populateSelect: (select, options, placeholder) => {
      select.options = Array.from(options, (option) => option.value);
      select.value = placeholder ? "" : options[0].value;
    },
  });
  for (const name of ["staffSalePersonMode", "renderSalePerson"]) {
    const source = app.match(new RegExp(`^function ${name}\\([\\s\\S]*?^}`, "m"));
    assert.ok(source, name);
    vm.runInContext(source[0], context);
  }

  context.renderSalePerson("Shop Seller");
  assert.equal(salePerson.value, "Online Seller");
  assert.equal(salePerson.disabled, true);
  context.editingSaleId = "old-sale";
  context.renderSalePerson();
  assert.equal(salePerson.value, "Former Seller");
  context.editingSaleId = "";
  context.activeSaleDraftId = "draft-1";
  context.renderSalePerson();
  assert.equal(salePerson.value, "Shop Seller");

  context.activeSaleDraftId = "";
  staff = { id: "staff-sale-team", name: "Sale Team", role: "cashier_expense" };
  context.renderSalePerson("");
  assert.equal(salePerson.value, "");
  assert.equal(salePerson.disabled, false);
  assert.deepEqual(salePerson.options, ["Shop Seller"]);
  context.renderSalePerson("Shop Seller");
  assert.equal(salePerson.value, "Shop Seller");

  staff = { id: "shop", name: "Counter", role: "cashier", salePersonMode: "choose" };
  context.editingSaleId = "old-sale";
  context.renderSalePerson("Former Seller");
  assert.equal(salePerson.value, "Former Seller");
  assert.equal(salePerson.disabled, false);
});

test("cashier payment keeps optional amounts collapsed and preserves notes from older vouchers", () => {
  const payment = html.match(/data-step-panel="payment">([\s\S]*?)<div class="form-actions sale-bottom-actions"/)[1];
  assert.match(payment, /<details [^>]*id="saleDiscountDetails">/);
  assert.doesNotMatch(payment, /name="note"/);
  for (const id of ["Subtotal", "Discount", "AlreadyPaid", "ThisPayment"]) {
    assert.match(payment, new RegExp(`class="payment-summary-detail[^"]*" hidden>\\s*<dt>[^<]+</dt>\\s*<dd id="cashier${id}"`));
  }
  assert.match(app, /currentSaleNote = String\(sale\.note \|\| ""\)\.trim\(\)/);
  assert.match(app, /currentSaleNote = String\(draft\.note \|\| ""\)\.trim\(\)/);
  assert.match(app, /note: currentSaleNote,/);
});

test("discount reduces voucher total, survives drafts and permits a zero net gift", () => {
  assert.match(app, /function currentSaleTotal\(\) \{\s*return Math\.max\(0, currentSaleSubtotal\(\) - currentSaleDiscountAmount\(\)\);/);
  assert.match(app, /discountAmount: currentSaleDiscountAmount\(\)/);
  assert.match(app, /discountReason: els\.saleDiscountReason\.value\.trim\(\)/);
  assert.match(app, /const totalPrice = Math\.max\(0, subtotal - discountAmount\);/);
  assert.match(app, /sale\.totalPrice != null/);
});

test("experienced staff UI hides repeated helper descriptions", () => {
  assert.match(css, /\.nav-label small,[\s\S]*\.quick-action-copy small,[\s\S]*\.app-shell \.eyebrow/);
  assert.match(css, /\.cashier-group-heading > span,[\s\S]*\.cashier-label > b/);
  assert.match(css, /#adminDirectActions \{\s*grid-template-columns: repeat\(5, minmax\(0, 1fr\)\)/);
  assert.match(css, /#home :is\(\.home-group-card, \.quick-action-card\) \{\s*min-height: 64px/);
});

test("sale home removes the production form and exposes reports directly", () => {
  assert.match(html, /id="saleHomeProductionOrder" hidden/);
  assert.match(app, /group: isSaleTeamAccount\(\) \? "sale" : "finance", icon: "chart-no-axes-combined", permission: "reports"/);
  assert.match(css, /#saleAccountActions \{\s*grid-template-columns: repeat\(4, minmax\(0, 1fr\)\)/);
  assert.match(css, /quick-action-card\[data-quick-view="sale"\] \{\s*grid-column: span 2;\s*grid-row: span 2/);
  assert.match(css, /quick-action-card\[data-quick-view="reports"\] \{\s*grid-column: span 2/);
});

test("all role homes use the bordered priority dashboard", () => {
  assert.match(app, /els\.quickActionGrid\.dataset\.homeGroup = activeHomeGroup \|\| ""/);
  assert.match(css, /#quickActionGrid\[data-home-group="production"\] \.quick-action-card\[data-quick-view="stock"\]/);
  assert.match(css, /#quickActionGrid\[data-home-group="finance"\] \.quick-action-card\[data-quick-view="finance"\]/);
  assert.match(css, /#adminDirectActions \.quick-action-card\[data-quick-action="adminCash"\]/);
  assert.match(app, /group\.detail\)} · \$\{actionCount\} ခု/);
  assert.match(css, /#home \.home-group-card \{\s*min-height: 78px/);
});

test("admin home leads with equal reports and cash management cards", () => {
  assert.match(app, /const adminDirectActionOrder = \["reports", "adminCash", "vouchers", "expense", "purchase", "stock-inventory", "shop-inventory"\]/);
  assert.match(css, /#adminDirectActions \{\s*grid-template-columns: repeat\(12, minmax\(0, 1fr\)\)/);
  assert.match(css, /quick-action-card\[data-quick-view="reports"\] \{\s*grid-column: 1 \/ span 6;\s*grid-row: 1 \/ span 2/);
  assert.match(css, /#home #adminDirectActions \.quick-action-card\[data-quick-action="adminCash"\] \{\s*grid-column: 7 \/ -1;\s*grid-row: 1 \/ span 2/);
});

test("theme controls use CSP-safe event listeners", () => {
  assert.doesNotMatch(html, /onclick="toggleThemeMode\(\)"/);
  assert.match(app, /\[els\.themeToggle, els\.loginThemeToggle, els\.cloudThemeToggle\][\s\S]*button\.addEventListener\("click", toggleThemeMode\)/);
});

test("light and dark themes share the claymorphism design system", () => {
  assert.match(css, /--clay-bg: #e8f6ff/);
  assert.match(css, /--clay-surface: #f7fcff/);
  assert.match(css, /html\.glass-ui\[data-theme="dark"\] \{[\s\S]*--clay-surface: #172033/);
  assert.match(css, /--saas-shadow:\s*9px 9px 22px var\(--clay-shadow\)/);
  assert.match(css, /:is\(input, select, textarea\)[\s\S]*inset 3px 3px 7px var\(--clay-inset\)/);
  assert.match(css, /data-theme="dark"\][\s\S]*data-quick-view="reports"[\s\S]*linear-gradient\(135deg, #9258f5/);
  assert.match(css, /data-theme="dark"\][\s\S]*data-quick-action="adminCash"[\s\S]*linear-gradient\(135deg, #22d3ee/);
});

test("light mode uses the Ocean Breeze reference palette", () => {
  assert.match(css, /html\.glass-ui:not\(\[data-theme="dark"\]\) \{[\s\S]*--brand-pink: #0b3d91/);
  assert.match(css, /--blue: #3ba7f2/);
  assert.match(css, /--clay-bg: #e8f6ff/);
  assert.match(css, /linear-gradient\(135deg, #54d9c8 0%, #27a998 55%, #147d82 100%\)/);
});

test("dark mode uses the Midnight Neon reference palette", () => {
  assert.match(css, /html\.glass-ui\[data-theme="dark"\] \{[\s\S]*--clay-bg: #0f172a/);
  assert.match(css, /--brand-pink: #7c3aed/);
  assert.match(css, /--blue: #22d3ee/);
  assert.match(css, /--ink: #ede9fe/);
});
