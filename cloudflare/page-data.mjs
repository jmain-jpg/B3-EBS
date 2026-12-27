import { customStaffPages } from "../assets/staff-access.mjs";

const VOUCHER_PAGE_SIZE = 30;
const salesRoles = new Set(["admin", "cashier", "cashier_expense", "accountant"]);
const productionRoles = new Set([...salesRoles, "production"]);
const yangonDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Yangon" });

function salesScope(staff, firstParameter = 2) {
  const name = staff.name.trim().toLowerCase();
  const shared = staff.id === "staff-sale-team" || ["sale team", "shop sale"].includes(name);
  const personal = ["cashier", "cashier_expense"].includes(staff.role) &&
    (staff.salePersonMode === "login" || (staff.salePersonMode !== "choose" && !shared));
  if (!personal) return { clause: "", bindings: [] };
  return {
    clause: `AND (
      json_extract(data, '$.createdByStaffId') = ?${firstParameter} OR
      (COALESCE(json_extract(data, '$.createdByStaffId'), '') = ''
       AND lower(trim(json_extract(data, '$.salePerson'))) = ?${firstParameter + 1})
    )`,
    bindings: [staff.id, name],
  };
}

export async function readHomePage(db, staff) {
  const day = yangonDate.format();
  const scope = salesScope(staff);
  const pages = customStaffPages(staff);
  const [sales, production] = await Promise.all([
    (pages ? pages.has("sale") || pages.has("vouchers") : salesRoles.has(staff.role)) ? db.prepare(
      `SELECT COUNT(*) AS count, COALESCE(SUM(json_extract(data, '$.totalPrice')), 0) AS total
       FROM app_entities WHERE section = 'sales' AND deleted = 0
       AND COALESCE(json_extract(data, '$.saleDate'), '') = ?1 ${scope.clause}`
    ).bind(day, ...scope.bindings).first() : null,
    (pages ? pages.has("production") : productionRoles.has(staff.role)) ? db.prepare(
      `SELECT COUNT(*) AS open, COALESCE(SUM(
         COALESCE(NULLIF(json_extract(data, '$.fulfillmentDate'), ''),
                  NULLIF(json_extract(data, '$.orderDate'), ''),
                  NULLIF(json_extract(data, '$.saleDate'), ''), ?) < ?
       ), 0) AS overdue
       FROM app_entities WHERE section = 'productionOrders' AND deleted = 0
       AND COALESCE(json_extract(data, '$.status'), '') <> 'done'`
    ).bind(day, day).first() : null,
  ]);
  return { day, sales, production };
}

const voucherOrder = new Map([
  ["date-desc", "sale_date DESC"],
  ["date-asc", "sale_date ASC"],
  ["voucher-asc", "voucher_prefix ASC, voucher_sequence ASC, voucher_number COLLATE NOCASE ASC"],
  ["voucher-desc", "voucher_prefix DESC, voucher_sequence DESC, voucher_number COLLATE NOCASE DESC"],
  ["total-desc", "total DESC"],
  ["total-asc", "total ASC"],
  ["balance-desc", "balance DESC"],
  ["balance-asc", "balance ASC"],
]);

export async function readVoucherPage(db, staff, params) {
  const pages = customStaffPages(staff);
  if (!(pages ? pages.has("vouchers") : salesRoles.has(staff.role))) return null;
  const requestedPage = Number(params.get("page") || 1);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 && requestedPage <= 10000
    ? requestedPage : 1;
  const date = params.get("date") || yangonDate.format();
  const payment = params.get("payment") || "all";
  const query = (params.get("q") || "").trim().toLowerCase().slice(0, 160);
  const order = voucherOrder.get(params.get("sort")) || voucherOrder.get("date-desc");
  const scope = salesScope(staff, 6);
  const result = await db.prepare(
    `WITH scoped AS (
       SELECT entity_key, data,
         COALESCE(json_extract(data, '$.saleDate'), '') AS sale_date,
         COALESCE(json_extract(data, '$.voucherNumber'), '') AS voucher_number,
         MAX(0, CAST(COALESCE(json_extract(data, '$.totalPrice'), (
           SELECT MAX(0, COALESCE(json_extract(data, '$.subtotal'), SUM(json_extract(item.value, '$.price')), 0) -
                         MAX(0, COALESCE(json_extract(data, '$.discountAmount'), 0)))
           FROM json_each(data, '$.items') AS item
         ), 0) AS REAL)) AS total,
         CASE WHEN json_type(data, '$.payments') = 'array' THEN json_extract(data, '$.payments')
              WHEN COALESCE(json_extract(data, '$.totalPrice'), 0) <> 0 THEN json_array(json_object(
                'paymentDate', COALESCE(NULLIF(json_extract(data, '$.paymentDate'), ''), json_extract(data, '$.saleDate')),
                'paymentType', COALESCE(NULLIF(json_extract(data, '$.paymentType'), ''), 'Cash'),
                'amount', json_extract(data, '$.totalPrice')
              )) ELSE '[]' END AS payments
       FROM app_entities WHERE section = 'sales' AND deleted = 0 ${scope.clause}
     ), filtered AS (
       SELECT *, rtrim(voucher_number, '0123456789') COLLATE NOCASE AS voucher_prefix,
          CAST(substr(voucher_number, length(rtrim(voucher_number, '0123456789')) + 1) AS INTEGER) AS voucher_sequence,
          MAX(0, total - COALESCE((SELECT SUM(json_extract(p.value, '$.amount')) FROM json_each(payments) AS p), 0)) AS balance
       FROM scoped
       WHERE sale_date = ?1 AND (?2 = 'all' OR EXISTS (
         SELECT 1 FROM json_each(payments) AS p
         WHERE COALESCE(NULLIF(json_extract(p.value, '$.paymentDate'), ''), sale_date) = ?1
           AND COALESCE(NULLIF(json_extract(p.value, '$.paymentType'), ''),
                        NULLIF(json_extract(data, '$.paymentType'), ''), 'Cash') = ?2
       ) OR (json_array_length(payments) = 0 AND json_extract(data, '$.paymentType') = ?2))
       AND (?3 = '' OR instr(lower(
         voucher_number || ' ' || sale_date || ' ' ||
         COALESCE(json_extract(data, '$.salePerson'), '') || ' ' ||
         COALESCE(json_extract(data, '$.customerName'), '') || ' ' ||
         COALESCE(json_extract(data, '$.customerPhone'), '') || ' ' ||
         COALESCE(json_extract(data, '$.customerAddress'), '') || ' ' ||
         COALESCE(json_extract(data, '$.fulfillmentDate'), json_extract(data, '$.deliveryDate'), '') || ' ' ||
         CASE COALESCE(json_extract(data, '$.fulfillmentMethod'), json_extract(data, '$.deliveryMethod'))
           WHEN 'walkin' THEN 'တခါတည်းယူသွား' WHEN 'delivery' THEN 'ဆိုင်ကပို့ပေး' ELSE 'Customer လာယူ' END || ' ' ||
         CASE WHEN json_extract(data, '$.fulfillmentStatus') = 'delivered' OR json_extract(data, '$.delivered') = 1
           THEN 'ပေးပြီး' ELSE 'မပေးရသေး' END || ' ' ||
         COALESCE((SELECT group_concat(json_extract(item.value, '$.description'), ' ') FROM json_each(data, '$.items') AS item),
                  json_extract(data, '$.productCode'), json_extract(data, '$.note'), '') || ' ' ||
         COALESCE((SELECT group_concat(COALESCE(NULLIF(json_extract(p.value, '$.paymentType'), ''),
                  NULLIF(json_extract(data, '$.paymentType'), ''), 'Cash'), ' ') FROM json_each(payments) AS p), '')
       ), ?3) > 0)
     )
     SELECT data, (
       SELECT json_group_object(json_extract(line.value, '$.id'), json_extract(job.data, '$.productionBatchId'))
       FROM json_each(filtered.data, '$.items') AS line
       JOIN app_entities AS job ON job.section = 'productionOrders' AND job.deleted = 0
         AND job.entity_key = 'prod-auto-' || json_extract(line.value, '$.id')
         AND json_extract(job.data, '$.sourceSaleId') = filtered.entity_key
       WHERE json_extract(job.data, '$.productionBatchId') <> ''
     ) AS item_batches
     FROM filtered ORDER BY ${order}, entity_key LIMIT ?4 OFFSET ?5`
  ).bind(date, payment, query, VOUCHER_PAGE_SIZE + 1, (page - 1) * VOUCHER_PAGE_SIZE, ...scope.bindings).all();
  return {
    page,
    hasMore: result.results.length > VOUCHER_PAGE_SIZE,
    sales: result.results.slice(0, VOUCHER_PAGE_SIZE).map(({ data, item_batches }) => {
      const sale = JSON.parse(data);
      const batches = JSON.parse(item_batches || "{}");
      for (const item of sale.items || []) {
        if (Object.hasOwn(batches, item.id)) item.productionBatchId ||= batches[item.id];
      }
      return sale;
    }),
  };
}
