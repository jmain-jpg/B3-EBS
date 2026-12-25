export const staffAssignablePages = {
  dashboard: "Dashboard",
  sale: "Cashier",
  vouchers: "Voucher",
  receivables: "Receivables",
  fulfillment: "Pickup / Delivery",
  codecheck: "Code Check",
  thadingyut: "Thadingyut Orders",
  production: "Production Orders",
  stock: "Stock ထည့်ရန်",
  sticker: "Sticker Print",
  "stock-inventory": "Stock Inventory",
  "shop-inventory": "Shop Inventory",
  "stock-audit": "Stock စာရင်းစစ်",
  cashfloat: "Production Cash Float",
  expense: "Daily Expense",
  finance: "Finance",
  reports: "စာရင်းချုပ်",
};

export const usernamePattern = /^[a-z0-9][a-z0-9._-]{1,63}$/;

export function normalizeStaffUsername(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export function staffUsername(staff) {
  if (staff.username) return normalizeStaffUsername(staff.username);
  const suggested = normalizeStaffUsername(staff.name).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);
  if (usernamePattern.test(suggested)) return suggested;
  return normalizeStaffUsername(staff.id).replace(/[^a-z0-9._-]/g, "-").slice(0, 64);
}

export function customStaffPages(staff) {
  return staff?.role !== "admin" && Array.isArray(staff?.pageAccess)
    ? new Set(staff.pageAccess.filter((page) => Object.hasOwn(staffAssignablePages, page)))
    : null;
}
