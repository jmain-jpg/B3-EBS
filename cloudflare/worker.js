import { readHomePage, readVoucherPage } from "./page-data.mjs";
import { authenticatedStaff, publicStaff, readStaff, readStaffDirectory, sameOriginMutation, staffAuthResponse } from "./staff-auth.mjs";
import { customStaffPages, normalizeStaffUsername, staffAssignablePages, staffUsername, usernamePattern } from "../assets/staff-access.mjs";
import { skuRestockCosts } from "../assets/sku-restock-cost.mjs";

const STATE_ID = 1;
const SYNC_PAGE_SIZE_DEFAULT = 2000;
const SYNC_PAGE_SIZE_MAX = 5000;
const NOTION_API_VERSION = "2026-03-11";
const NOTION_TEXT_LIMIT = 1900;
const NOTION_SYNC_ENABLED = false;
const CLOUD_APP_URL = "https://b3-floral-ebs.laomainelove.workers.dev";
const MAX_STOCK_PHOTO_BYTES = 750 * 1024;
const MAX_JSON_REQUEST_BYTES = 8 * 1024 * 1024;

const SECURITY_HEADERS = {
  "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; upgrade-insecure-requests",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Origin-Agent-Cluster": "?1",
  "Permissions-Policy": "camera=(self), microphone=(), geolocation=()",
  "Referrer-Policy": "same-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
};

function securityHeaders(initialHeaders = {}) {
  const headers = new Headers(initialHeaders);
  Object.entries(SECURITY_HEADERS).forEach(([name, value]) => headers.set(name, value));
  return headers;
}

function redirectToHttps(request) {
  const url = new URL(request.url);
  const isLocalDevelopment = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (url.protocol !== "http:" || isLocalDevelopment) return null;
  url.protocol = "https:";
  if (url.port === "80") url.port = "";
  return new Response(null, {
    status: 308,
    headers: securityHeaders({
      Location: url.toString(),
      "Cache-Control": "no-store",
    }),
  });
}

function logWorkerEvent(level, event, details = {}) {
  const entry = JSON.stringify({ event, timestamp: new Date().toISOString(), ...details });
  if (level === "error") console.error(entry);
  else if (level === "warn") console.warn(entry);
  else console.log(entry);
}

function unauthorized() {
  return new Response("B3 Floral EBS - password required", {
    status: 401,
    headers: securityHeaders({
      "WWW-Authenticate": 'Basic realm="B3 Floral EBS", charset="UTF-8"',
      "Cache-Control": "no-store",
    }),
  });
}

function timingSafeEqual(left, right) {
  const encoder = new TextEncoder();
  const a = encoder.encode(left);
  const b = encoder.encode(right);
  let difference = a.length ^ b.length;
  const length = Math.max(a.length, b.length);
  for (let index = 0; index < length; index += 1) {
    difference |= (a[index % a.length] || 0) ^ (b[index % b.length] || 0);
  }
  return difference === 0;
}

function isAuthorized(request, env) {
  const requestHost = new URL(request.url).hostname;
  if (env.DEV_AUTH_BYPASS === "true" && (requestHost === "127.0.0.1" || requestHost === "localhost")) return true;
  if (!env.APP_PASSWORD) return false;
  const header = request.headers.get("Authorization") || "";
  if (!header.startsWith("Basic ")) return false;
  try {
    const decoded = atob(header.slice(6));
    const separator = decoded.indexOf(":");
    const username = separator >= 0 ? decoded.slice(0, separator) : "";
    const password = separator >= 0 ? decoded.slice(separator + 1) : "";
    return timingSafeEqual(username, "b3") && timingSafeEqual(password, env.APP_PASSWORD);
  } catch {
    return false;
  }
}

function json(payload, status = 200) {
  return Response.json(payload, {
    status,
    headers: securityHeaders({
      "Cache-Control": "no-store",
    }),
  });
}

async function readState(env) {
  const row = await env.DB.prepare(
    "SELECT updated_at AS updatedAt, data FROM app_state WHERE id = ?1"
  ).bind(STATE_ID).first();
  if (!row) return { updatedAt: 0, state: {} };
  try {
    return { updatedAt: Number(row.updatedAt || 0), state: JSON.parse(row.data || "{}") };
  } catch {
    return { updatedAt: Number(row.updatedAt || 0), state: {} };
  }
}

async function writeState(request, env) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  const state = payload?.state ?? payload;
  const baseUpdatedAt = Number(payload?.baseUpdatedAt ?? 0);
  if (!state || typeof state !== "object" || Array.isArray(state)) {
    return json({ error: "State must be an object" }, 400);
  }
  if (!Number.isFinite(baseUpdatedAt) || baseUpdatedAt < 0) {
    return json({ error: "Invalid base version" }, 400);
  }

  const current = await readEntityState(env);
  if (baseUpdatedAt > 0 && baseUpdatedAt !== current.updatedAt) return json(current, 409);
  try {
    const result = await writeEntityPatchData(buildStatePatch(current.state, state), env);
    return json({ updatedAt: result.cursor, state });
  } catch (error) {
    return json({ error: error?.message || "Shared data save failed" }, 500);
  }
}

function buildStatePatch(baseState, nextState) {
  const base = baseState || {};
  const next = nextState || {};
  const patch = { arrays: {}, values: {} };
  const keys = new Set([...Object.keys(base), ...Object.keys(next)]);
  keys.forEach((key) => {
    if (Array.isArray(base[key]) || Array.isArray(next[key])) {
      const baseItems = Array.isArray(base[key]) ? base[key] : [];
      const nextItems = Array.isArray(next[key]) ? next[key] : [];
      const baseMap = new Map(baseItems.map((item) => [patchEntityKey(item, key), item]));
      const nextMap = new Map(nextItems.map((item) => [patchEntityKey(item, key), item]));
      const upserts = [...nextMap].filter(([itemKey, item]) => itemKey && JSON.stringify(item) !== JSON.stringify(baseMap.get(itemKey))).map(([, item]) => item);
      const deletes = [...baseMap.keys()].filter((itemKey) => itemKey && !nextMap.has(itemKey));
      if (upserts.length || deletes.length) patch.arrays[key] = { upserts, deletes };
      return;
    }
    if (JSON.stringify(base[key]) !== JSON.stringify(next[key])) patch.values[key] = next[key] ?? null;
  });
  return patch;
}

function patchEntityKey(item, arrayName = "") {
  if (!item || typeof item !== "object") return "";
  if (arrayName === "stock") return String(item.productCode || item.id || "");
  return String(item.id || item.name || item.productCode || "");
}

function applyStatePatch(remoteState, patch) {
  const nextState = JSON.parse(JSON.stringify(remoteState || {}));
  const values = patch?.values && typeof patch.values === "object" ? patch.values : {};
  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined) delete nextState[key];
    else nextState[key] = value;
  });

  const arrays = patch?.arrays && typeof patch.arrays === "object" ? patch.arrays : {};
  Object.entries(arrays).forEach(([key, change]) => {
    const remoteItems = Array.isArray(nextState[key]) ? nextState[key] : [];
    const upserts = Array.isArray(change?.upserts) ? change.upserts.filter((item) => patchEntityKey(item, key)) : [];
    const deletes = new Set(Array.isArray(change?.deletes) ? change.deletes.map(String) : []);
    const remoteKeys = new Set(remoteItems.map((item) => patchEntityKey(item, key)));
    const upsertMap = new Map(upserts.map((item) => [patchEntityKey(item, key), item]));
    const addedItems = [...upsertMap].filter(([itemKey]) => !remoteKeys.has(itemKey) && !deletes.has(itemKey)).map(([, item]) => item);
    const existingItems = remoteItems
      .filter((item) => !deletes.has(patchEntityKey(item, key)))
      .map((item) => upsertMap.get(patchEntityKey(item, key)) || item);
    nextState[key] = [...addedItems, ...existingItems];
  });
  return nextState;
}

async function patchState(request, env) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  const patch = payload?.patch;
  if (!patch || typeof patch !== "object" || Array.isArray(patch)) {
    return json({ error: "Patch must be an object" }, 400);
  }

  for (let attempt = 0; attempt < 4; attempt += 1) {
    const current = await readState(env);
    const nextState = applyStatePatch(current.state, patch);
    if (JSON.stringify(nextState) === JSON.stringify(current.state)) return json({ updatedAt: current.updatedAt, applied: false });
    const updatedAt = Math.max(Date.now(), Number(current.updatedAt || 0) + 1);
    const result = await env.DB.prepare(
      "UPDATE app_state SET updated_at = ?1, data = ?2 WHERE id = ?3 AND updated_at = ?4"
    ).bind(updatedAt, JSON.stringify(nextState), STATE_ID, current.updatedAt).run();
    if (Number(result.meta?.changes || 0) > 0) return json({ updatedAt, applied: true });
  }
  return json({ error: "Concurrent update; retry" }, 409);
}

function advanceSyncVersion(env) {
  return env.DB.prepare(
    `INSERT INTO sync_meta (id, version) VALUES (1, MAX(
       ?1,
       COALESCE((SELECT MAX(updated_at) FROM app_entities), 0) + 1,
       COALESCE((SELECT MAX(updated_at) FROM app_values), 0) + 1
     ))
     ON CONFLICT(id) DO UPDATE SET version = MAX(sync_meta.version + 1, excluded.version)
     RETURNING version`
  ).bind(Date.now());
}

function dataVersionQuery(env) {
  return env.DB.prepare(
    `SELECT MAX(
       COALESCE((SELECT MAX(updated_at) FROM app_entities), 0),
       COALESCE((SELECT MAX(updated_at) FROM app_values), 0)
     ) AS version`
  );
}

async function currentDataVersion(env) {
  const row = await dataVersionQuery(env).first();
  return Number(row?.version || 0);
}

function parseStoredJson(value, fallback = null) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function staffSectionFilter(column, sections) {
  return sections ? ` AND ${column} IN (${[...sections].map((section) => `'${section}'`).join(", ")})` : "";
}

function stateStaffProfile(item, hideStaffAccess) {
  const profile = publicStaff(item);
  if (hideStaffAccess && profile) {
    delete profile.username;
    delete profile.pageAccess;
  }
  return profile;
}

function scopedWorkspaceData(section, data, sections) {
  if (!sections || !data) return data;
  if (section === "adminCashAccounts") {
    const { productionEffectiveDate, productionOpening, productionNote, productionUpdatedAt, productionUpdatedBy } = data;
    return { productionEffectiveDate, productionOpening, productionNote, productionUpdatedAt, productionUpdatedBy };
  }
  if (section === "adminCashPeriods") {
    if (Array.isArray(data)) return data.map((row) => scopedWorkspaceData(section, row, sections));
    const { id, month, effectiveDate, productionOpening } = data;
    return { id, month, effectiveDate, productionOpening };
  }
  if (section === "adminCashTransfers" && Array.isArray(data)) {
    return data.filter((row) => row.fromAccount === "production" || row.toAccount === "production");
  }
  return data;
}

function staffProductionTransferFilter(sections) {
  return sections?.has("adminCashTransfers")
    ? ` AND (section <> 'adminCashTransfers' OR deleted = 1 OR
        json_extract(data, '$.fromAccount') = 'production' OR json_extract(data, '$.toAccount') = 'production')`
    : "";
}

function staffExpenseOwner(staff, env) {
  return env.STAFF_EXPENSE_OWNERSHIP === "true" && staff?.role !== "admin" ? staff?.id || null : null;
}

function expenseOwnerFilter(parameter) {
  return ` AND (section <> 'expenses' OR json_extract(data, '$.createdByStaffId') = ?${parameter})`;
}

async function readEntityState(env, redactStaff = false, hidePurchases = false, sections = null, expenseOwner = null) {
  const entities = env.DB.prepare(
    `SELECT section, entity_key AS entityKey, sort_order AS sortOrder, updated_at AS updatedAt, data
     FROM app_entities
     WHERE deleted = 0${hidePurchases ? " AND section <> 'purchases'" : ""}${staffSectionFilter("section", sections)}${staffProductionTransferFilter(sections)}${expenseOwner ? expenseOwnerFilter(1) : ""}
     ORDER BY section, sort_order, updated_at DESC`
  );
  const [entityResult, valueResult, versionResult] = await env.DB.batch([
    expenseOwner ? entities.bind(expenseOwner) : entities,
    env.DB.prepare(
      `SELECT key, updated_at AS updatedAt, data
       FROM app_values
       WHERE deleted = 0${staffSectionFilter("key", sections)}${expenseOwner ? " AND key <> 'expenses'" : ""}
       ORDER BY key`
    ),
    dataVersionQuery(env),
  ]);
  const version = Number(versionResult.results?.[0]?.version || 0);
  const state = {};
  for (const row of entityResult.results || []) {
    if (!state[row.section]) state[row.section] = [];
    const item = scopedWorkspaceData(row.section, parseStoredJson(row.data), sections);
    if (item && typeof item === "object") state[row.section].push(redactStaff && row.section === "staff" ? stateStaffProfile(item, hidePurchases) : item);
  }
  for (const row of valueResult.results || []) {
    state[row.key] = scopedWorkspaceData(row.key, parseStoredJson(row.data), sections);
  }
  return { updatedAt: version, state };
}

async function readSyncChanges(request, env, redactStaff = false, hidePurchases = false, sections = null, expenseOwner = null) {
  const url = new URL(request.url);
  const since = Number(url.searchParams.get("since") || 0);
  if (!Number.isFinite(since) || since < 0) return json({ error: "Invalid sync cursor" }, 400);
  const requestedUntil = Number(url.searchParams.get("until") || 0);
  const requestedPageSize = Number(url.searchParams.get("pageSize") || SYNC_PAGE_SIZE_DEFAULT);
  const entityOffset = Number(url.searchParams.get("entityOffset") || 0);
  const valueOffset = Number(url.searchParams.get("valueOffset") || 0);
  const includeEntities = url.searchParams.get("includeEntities") !== "0";
  const includeValues = url.searchParams.get("includeValues") !== "0";
  const activeOnly = url.searchParams.get("activeOnly") === "1";
  if (![requestedUntil, requestedPageSize, entityOffset, valueOffset].every(Number.isFinite) || requestedUntil < 0 || requestedPageSize < 1 || entityOffset < 0 || valueOffset < 0) {
    return json({ error: "Invalid sync pagination" }, 400);
  }
  const pageSize = Math.min(SYNC_PAGE_SIZE_MAX, Math.floor(requestedPageSize));
  const snapshotVersion = requestedUntil > 0 ? requestedUntil : await currentDataVersion(env);
  const entityWhere = activeOnly
    ? "updated_at > ?1 AND updated_at <= ?2 AND deleted = 0"
    : "updated_at > ?1 AND updated_at <= ?2";
  const valueWhere = activeOnly
    ? "updated_at > ?1 AND updated_at <= ?2 AND deleted = 0"
    : "updated_at > ?1 AND updated_at <= ?2";

  const [entityResult, valueResult] = await Promise.all([
    includeEntities ? env.DB.prepare(
      `SELECT section, entity_key AS entityKey, sort_order AS sortOrder,
              updated_at AS updatedAt, deleted, data
       FROM app_entities
       WHERE ${entityWhere}${hidePurchases ? " AND section <> 'purchases'" : ""}${staffSectionFilter("section", sections)}${staffProductionTransferFilter(sections)}${expenseOwner ? expenseOwnerFilter(5) : ""}
       ORDER BY updated_at, section, sort_order, entity_key
       LIMIT ?3 OFFSET ?4`
    ).bind(since, snapshotVersion, pageSize + 1, Math.floor(entityOffset), ...(expenseOwner ? [expenseOwner] : [])).all() : Promise.resolve({ results: [] }),
    includeValues ? env.DB.prepare(
      `SELECT key, updated_at AS updatedAt, deleted, data
       FROM app_values
       WHERE ${valueWhere}${staffSectionFilter("key", sections)}${expenseOwner ? " AND key <> 'expenses'" : ""}
       ORDER BY updated_at, key
       LIMIT ?3 OFFSET ?4`
    ).bind(since, snapshotVersion, pageSize + 1, Math.floor(valueOffset)).all() : Promise.resolve({ results: [] }),
  ]);

  const entityRows = entityResult.results || [];
  const valueRows = valueResult.results || [];
  const entitiesHasMore = includeEntities && entityRows.length > pageSize;
  const valuesHasMore = includeValues && valueRows.length > pageSize;
  const entities = entityRows.slice(0, pageSize).map((row) => {
    return {
      section: row.section,
      entityKey: String(row.entityKey),
      sortOrder: Number(row.sortOrder || 0),
      updatedAt: Number(row.updatedAt || 0),
      deleted: Boolean(row.deleted),
      data: row.deleted ? null : redactStaff && row.section === "staff"
        ? stateStaffProfile(parseStoredJson(row.data), hidePurchases) : scopedWorkspaceData(row.section, parseStoredJson(row.data), sections),
    };
  });
  const values = valueRows.slice(0, pageSize).map((row) => {
    return {
      key: row.key,
      updatedAt: Number(row.updatedAt || 0),
      deleted: Boolean(row.deleted),
      data: row.deleted ? null : scopedWorkspaceData(row.key, parseStoredJson(row.data), sections),
    };
  });
  return json({
    cursor: snapshotVersion,
    snapshotVersion,
    entities,
    values,
    entitiesHasMore,
    valuesHasMore,
    nextEntityOffset: Math.floor(entityOffset) + entities.length,
    nextValueOffset: Math.floor(valueOffset) + values.length,
    hasMore: entitiesHasMore || valuesHasMore,
  });
}

async function writeEntityPatchData(patch, env, audit = {}, baseCursor = null, queuedSave = null, staffVersion = null, expenseGuard = null) {
  const arrays = patch?.arrays && typeof patch.arrays === "object" && !Array.isArray(patch.arrays) ? patch.arrays : {};
  const values = patch?.values && typeof patch.values === "object" && !Array.isArray(patch.values) ? patch.values : {};
  const changeCount = Object.values(arrays).reduce(
    (sum, change) => sum + (Array.isArray(change?.upserts) ? change.upserts.length : 0) + (Array.isArray(change?.deletes) ? change.deletes.length : 0),
    0
  ) + Object.keys(values).length;
  if (!changeCount) return { cursor: await currentDataVersion(env), applied: 0 };
  if (changeCount > 5000) throw new Error("Too many changes in one sync request");

  const statements = [];
  const entityKeys = [];
  Object.entries(arrays).forEach(([section, change]) => {
    const upserts = Array.isArray(change?.upserts) ? change.upserts : [];
    const deletes = Array.isArray(change?.deletes) ? change.deletes : [];
    upserts.forEach((item, sortOrder) => {
      const entityKey = patchEntityKey(item, section);
      if (!entityKey || !item || typeof item !== "object") return;
      entityKeys.push([section, entityKey]);
      statements.push(env.DB.prepare(
        `INSERT INTO app_entities (section, entity_key, sort_order, updated_at, deleted, data)
         VALUES (?1, ?2, ?3, (SELECT version FROM sync_meta WHERE id = 1), 0, ?4)
         ON CONFLICT(section, entity_key) DO UPDATE SET
           sort_order = excluded.sort_order,
           updated_at = excluded.updated_at,
           deleted = 0,
           data = excluded.data
         WHERE app_entities.updated_at <= excluded.updated_at
           AND (
             excluded.section <> 'sales'
             OR (
               app_entities.deleted = 0
               AND (?5 = 1 OR COALESCE(
                 unixepoch(json_extract(excluded.data, '$.updatedAt')),
                 unixepoch(json_extract(excluded.data, '$.createdAt')),
                 0
               ) >= COALESCE(
                 unixepoch(json_extract(app_entities.data, '$.updatedAt')),
                 unixepoch(json_extract(app_entities.data, '$.createdAt')),
                 0
               ))
             )
           )`
      ).bind(section, entityKey, sortOrder, JSON.stringify(item), baseCursor === null ? 0 : 1));
    });
    deletes.forEach((entityKey) => {
      if (!entityKey) return;
      entityKeys.push([section, String(entityKey)]);
      statements.push(env.DB.prepare(
        `INSERT INTO app_entities (section, entity_key, sort_order, updated_at, deleted, data)
         VALUES (?1, ?2, 0, (SELECT version FROM sync_meta WHERE id = 1), 1, NULL)
         ON CONFLICT(section, entity_key) DO UPDATE SET
           updated_at = excluded.updated_at,
           deleted = 1,
           data = CASE WHEN ?3 = 1 THEN app_entities.data
             WHEN app_entities.section = 'expenses' AND app_entities.data IS NOT NULL
             THEN json_object('createdByStaffId', json_extract(app_entities.data, '$.createdByStaffId'),
               'createdBy', json_extract(app_entities.data, '$.createdBy'))
             ELSE NULL END
         WHERE app_entities.updated_at <= excluded.updated_at`
      ).bind(section, String(entityKey), Number(section === "productionOrders" && Boolean(queuedSave))));
    });
  });

  Object.entries(values).forEach(([key, value]) => {
    const deleted = value === null;
    statements.push(env.DB.prepare(
      `INSERT INTO app_values (key, updated_at, deleted, data)
       VALUES (?1, (SELECT version FROM sync_meta WHERE id = 1), ?2, ?3)
       ON CONFLICT(key) DO UPDATE SET
         updated_at = excluded.updated_at,
         deleted = excluded.deleted,
         data = excluded.data
       WHERE app_values.updated_at <= excluded.updated_at`
    ).bind(key, deleted ? 1 : 0, deleted ? null : JSON.stringify(value)));
  });

  const transaction = [advanceSyncVersion(env)];
  if (staffVersion !== null) {
    transaction.push(env.DB.prepare(`INSERT INTO sync_meta (id, version)
      SELECT 0, 0 WHERE (SELECT COALESCE(MAX(updated_at), 0) FROM app_entities WHERE section = 'staff') <> ?`).bind(staffVersion));
  }
  if (baseCursor !== null) {
    // sync_meta permits only id 1. A stale record aborts the D1 transaction,
    // including all writes associated with this voucher or stock movement.
    const versionedKeys = entityKeys.map(([section, key]) => [
      section, key, (section === "stock" ? queuedSave?.stockVersions?.get(key) : undefined) ?? baseCursor,
    ]);
    transaction.push(env.DB.prepare(
      `INSERT INTO sync_meta (id, version)
       SELECT 0, 0
       WHERE EXISTS (
         SELECT 1 FROM json_each(?1) AS changed
         JOIN app_entities AS row ON row.section = json_extract(changed.value, '$[0]')
           AND row.entity_key = json_extract(changed.value, '$[1]')
         WHERE row.updated_at > json_extract(changed.value, '$[2]')
       ) OR EXISTS (
         SELECT 1 FROM json_each(?2) AS changed
         JOIN app_values AS row ON row.key = changed.value
         WHERE row.updated_at > ?3
       )`
    ).bind(JSON.stringify(versionedKeys), JSON.stringify(Object.keys(values)), baseCursor));
  }
  if (queuedSave) transaction.push(...queuedSave.guards);
  if (expenseGuard) transaction.push(expenseGuard);
  const dataStart = transaction.length;
  transaction.push(...statements);
  if (queuedSave) transaction.push(queuedSave.receipt);
  const results = await env.DB.batch(transaction);
  const version = Number(results[0].results?.[0]?.version || 0);
  const applied = results.slice(dataStart, dataStart + statements.length)
    .reduce((total, result) => total + Number(result.meta?.changes || 0), 0);
  logWorkerEvent("info", "sync_write", {
    version,
    applied,
    sections: [...new Set([...Object.keys(arrays), ...Object.keys(values)])],
    actorId: String(audit.actorId || "").slice(0, 120),
    actorName: String(audit.actorName || "").slice(0, 120),
  });
  return { cursor: version, applied, skipped: statements.length - applied };
}

const staffSectionsByRole = {
  production: ["stock", "productionOrders", "stockAudits", "stockAuditScans", "cashFloatAllocations"],
  cashier: ["stock", "productionOrders", "sales", "archivedSales", "saleDrafts"],
  cashier_expense: ["stock", "productionOrders", "sales", "archivedSales", "saleDrafts", "expenses"],
  expense: ["expenses"],
  accountant: ["stock", "productionOrders", "sales", "archivedSales", "saleDrafts", "expenses"],
  manager: ["stock", "sales", "stockAudits", "stockAuditScans"],
};

const staffWritesByPage = {
  sale: ["sales", "stock", "productionOrders", "saleDrafts"],
  vouchers: ["sales", "stock", "productionOrders", "archivedSales", "saleDrafts"],
  receivables: ["sales"],
  fulfillment: ["sales", "productionOrders"],
  codecheck: ["sales", "stock", "productionOrders"],
  thadingyut: ["sales", "productionOrders", "stock"],
  production: ["productionOrders"],
  stock: ["stock", "productionOrders", "wholesaleCashPurchases", "customBouquetShapes"],
  "stock-audit": ["stockAudits", "stockAuditScans"],
  expense: ["expenses"],
  finance: ["financeAccounts", "financePayables"],
};

export function readableStaffSections(staff) {
  const pages = customStaffPages(staff);
  if (!pages) return null;
  const sections = new Set(["staff", "categories", "salePersons"]);
  for (const page of pages) {
    for (const section of staffWritesByPage[page] || []) sections.add(section);
    if (["sticker", "stock-inventory", "shop-inventory", "stock-audit", "production", "vouchers", "cashfloat", "reports", "finance"].includes(page)) sections.add("stock");
    if (["cashfloat", "dashboard", "expense", "finance", "reports"].includes(page)) sections.add("sales");
    if (["expense", "reports", "finance", "dashboard"].includes(page)) {
      sections.add("expenses");
      sections.add("expenseCategories");
    }
    if (["cashfloat", "stock", "sale", "vouchers"].includes(page)) {
      for (const section of ["cashFloatAllocations", "cashFloatOpeningUnsold", "wholesaleCashPurchases", "adminCashAccounts", "adminCashPeriods", "adminCashTransfers", "sales"]) sections.add(section);
    }
  }
  return sections;
}

export function staffCanWriteSection(staff, section) {
  if (staff.role === "admin") return true;
  const pages = customStaffPages(staff);
  if (!pages) return Object.hasOwn(staffSectionsByRole, staff.role) && staffSectionsByRole[staff.role].includes(section);
  return [...pages].some((page) => staffWritesByPage[page]?.includes(section));
}

function validPurchaseDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function purchaseText(value, limit = 160) {
  return typeof value === "string" && value.trim().length <= limit ? value.trim() : "";
}

function validPurchasePayment(date, amount, channel) {
  return validPurchaseDate(date) && date >= "2026-10-01" &&
    Number.isSafeInteger(amount) && amount > 0 &&
    ["cash", "kpay", "aya_pay", "aya_banking", "wave", "banking"].includes(channel);
}

async function purchaseStockChanges(db, receipts) {
  if (!receipts.size) return { changes: {}, stockIds: new Map() };
  const { results } = await db.prepare(`
    SELECT entity_key, updated_at, data FROM app_entities
    WHERE section = 'stock' AND deleted = 0
      AND upper(trim(entity_key)) IN (SELECT value FROM json_each(?))
  `).bind(JSON.stringify([...receipts.keys()])).all();
  const stockRows = new Map();
  for (const row of results || []) {
    const code = row.entity_key.trim().toUpperCase();
    stockRows.set(code, stockRows.has(code) ? null : row);
  }
  const changes = Object.create(null);
  const stockIds = new Map();
  for (const [code, { quantity, purchaseTotal }] of receipts) {
    const row = stockRows.get(code);
    const stock = parseStoredJson(row?.data);
    if (!stock?.id || stock.itemType !== "sku" || stock.trackQuantity === false ||
        String(stock.category || "").trim() === "ငွေသား") {
      return { error: `${code} ကို Inventory မှာ အရေအတွက်တွက်တဲ့ SKU အဖြစ် အရင်ထည့်ပါ။` };
    }
    const total = Number(stock.quantityTotal || stock.quantity || stock.quantityAvailable || 0) + quantity;
    const available = Number(stock.quantityAvailable ?? stock.quantityTotal ?? stock.quantity ?? 0) + quantity;
    const received = Number(stock.purchaseReceivedQuantity || 0) + quantity;
    if (![total, available, received].every(Number.isSafeInteger) || available < quantity || total < available) {
      return { error: `${code} ရဲ့ Inventory အရေအတွက်ကို စစ်ပါ။` };
    }
    changes[row.entity_key] = {
      version: Number(row.updated_at), total, available, received,
      ...skuRestockCosts(stock, available - quantity, quantity, purchaseTotal),
    };
    stockIds.set(code, stock.id);
  }
  return { changes, stockIds };
}

async function createPurchaseWithStock(env, purchase, receipts, read) {
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) {
      const previous = parseStoredJson((await read())?.data);
      if (previous) return json({ purchase: previous });
    }
    const { changes, stockIds, error } = await purchaseStockChanges(env.DB, receipts);
    if (error) {
      const previous = parseStoredJson((await read())?.data);
      return previous ? json({ purchase: previous }) : json({ error }, 400);
    }
    const received = {
      ...purchase,
      items: purchase.items.map((item) => stockIds.has(item.productCode)
        ? { ...item, stockId: stockIds.get(item.productCode) } : item),
    };
    const stockChanges = JSON.stringify(changes);
    const [, saved] = await env.DB.batch([
      advanceSyncVersion(env),
      env.DB.prepare(`INSERT INTO app_entities (section, entity_key, sort_order, updated_at, deleted, data)
        SELECT 'purchases', ?1, 0, (SELECT version FROM sync_meta WHERE id = 1), 0, ?2
        WHERE NOT EXISTS (
          SELECT 1 FROM json_each(?3) AS change
          LEFT JOIN app_entities AS stock ON stock.section = 'stock' AND stock.entity_key = change.key
          WHERE stock.entity_key IS NULL OR stock.deleted = 1 OR stock.updated_at <> json_extract(change.value, '$.version')
        )
        ON CONFLICT(section, entity_key) DO NOTHING`)
        .bind(purchase.id, JSON.stringify(received), stockChanges),
      // A replay keeps the purchase's original version, so it never increments stock again.
      env.DB.prepare(`UPDATE app_entities AS stock SET
        updated_at = (SELECT version FROM sync_meta WHERE id = 1),
        data = json_set(stock.data,
          '$.quantityTotal', json_extract(change.value, '$.total'),
          '$.quantityAvailable', json_extract(change.value, '$.available'),
          '$.purchaseReceivedQuantity', json_extract(change.value, '$.received'),
          '$.unitCost', json_extract(change.value, '$.unitCost'),
          '$.productionCost', json_extract(change.value, '$.productionCost'),
          '$.latestPurchaseUnitCost', json_extract(change.value, '$.latestPurchaseUnitCost'),
          '$.skuAverageUnitCost', json_extract(change.value, '$.skuAverageUnitCost'),
          '$.status', 'available', '$.trackQuantity', json('true'),
          '$.lastStockEntryAt', ?2, '$.updatedAt', ?2)
        FROM json_each(?1) AS change
        WHERE stock.section = 'stock' AND stock.entity_key = change.key
          AND EXISTS (SELECT 1 FROM app_entities WHERE section = 'purchases' AND entity_key = ?3
            AND updated_at = (SELECT version FROM sync_meta WHERE id = 1) AND deleted = 0)`)
        .bind(stockChanges, purchase.createdAt, purchase.id),
    ]);
    if (saved.meta?.changes) return json({ purchase: received });
  }
  return json({ error: "Inventory စာရင်း ပြောင်းသွားပါတယ်။ ပြန်စစ်ပြီး ထပ်သိမ်းပါ။" }, 409);
}

export async function savePurchase(request, env, staff) {
  if (staff?.role !== "admin") return json({ error: "Purchase ကို Admin သာ အသုံးပြုနိုင်ပါတယ်။" }, 403);
  const input = await request.json().catch(() => null);
  const { action, id } = input || {};
  const validId = (value) => typeof value === "string" && /^[a-z0-9-]{8,100}$/i.test(value);
  if (!validId(id)) return json({ error: "Purchase နံပါတ်ကို စစ်ပါ။" }, 400);
  const read = () => env.DB.prepare("SELECT data, updated_at FROM app_entities WHERE section = 'purchases' AND entity_key = ? AND deleted = 0").bind(id).first();
  const now = new Date().toISOString();
  const audit = { createdAt: now, createdBy: staff.name, createdByStaffId: staff.id };

  if (action === "create") {
    const previous = parseStoredJson((await read())?.data);
    if (previous) return json({ purchase: previous });
    const { date, items } = input;
    const supplier = purchaseText(input.supplier);
    const invoice = purchaseText(input.invoice);
    if (!validPurchaseDate(date) || !supplier || (input.invoice && !invoice) || !Array.isArray(items) || !items.length || items.length > 100) {
      return json({ error: "အဝယ်ရက်၊ Supplier၊ ဘောက်ချာနံပါတ်နဲ့ ပစ္စည်းစာရင်းကို စစ်ပါ။" }, 400);
    }
    const lines = [];
    const receipts = new Map();
    for (const item of items) {
      const { kind, quantity, unitPrice } = item || {};
      const name = purchaseText(item?.name);
      const unit = purchaseText(item?.unit, 40);
      const productCode = kind === "sku" ? purchaseText(item?.productCode, 80).toUpperCase() : "";
      const total = Math.round(quantity * unitPrice);
      if (!name || !unit || !["material", "sku"].includes(kind) || (kind === "sku" && (!productCode || !Number.isSafeInteger(quantity))) ||
          !Number.isFinite(quantity) || quantity < 0.001 || !Number.isSafeInteger(unitPrice) || unitPrice < 0 || !Number.isSafeInteger(total)) {
        return json({ error: "ပစ္စည်းအမည်၊ ယူနစ်၊ အရေအတွက်၊ ဝယ်ဈေးနဲ့ SKU code ကို စစ်ပါ။" }, 400);
      }
      if (productCode) {
        const previous = receipts.get(productCode);
        const count = (previous?.quantity || 0) + quantity;
        if (!Number.isSafeInteger(count)) return json({ error: "SKU အရေအတွက်ကို စစ်ပါ။" }, 400);
        receipts.set(productCode, { quantity: count, purchaseTotal: (previous?.purchaseTotal || 0) + total });
      }
      lines.push({ kind, name, productCode, unit, quantity, unitPrice, total });
    }
    const total = lines.reduce((sum, line) => sum + line.total, 0);
    if (!Number.isSafeInteger(total) || total <= 0) return json({ error: "အဝယ်စုစုပေါင်းကို စစ်ပါ။" }, 400);
    const payments = [];
    if (input.payment != null) {
      const { amount, channel } = input.payment;
      if (!validPurchasePayment(date, amount, channel) || amount > total) {
        return json({ error: "ပေးငွေ၊ အဝယ်ရက်နဲ့ Business Cash account ကို စစ်ပါ။" }, 400);
      }
      payments.push({ id: `${id}-initial`, date, amount, channel, ...audit });
    }
    const purchase = { id, date, supplier, invoice, items: lines, total, payments, ...audit, updatedAt: now };
    return createPurchaseWithStock(env, purchase, receipts, read);
  }

  const { paymentId, date, amount, channel } = input;
  if (action !== "pay" || !validId(paymentId) || !validPurchasePayment(date, amount, channel)) {
    return json({ error: "ပေးချေရက်၊ ပမာဏနဲ့ Business Cash account ကို စစ်ပါ။" }, 400);
  }
  // Compare the entity version in the update so simultaneous payments always
  // re-check the remaining balance against the newest committed purchase.
  for (let attempt = 0; attempt < 3; attempt++) {
    const row = await read();
    if (!row) return json({ error: "အဝယ်ဘောက်ချာ မတွေ့ပါ။" }, 404);
    const purchase = JSON.parse(row.data);
    if (purchase.payments.some((payment) => payment.id === paymentId)) return json({ purchase });
    const paid = purchase.payments.reduce((sum, payment) => sum + payment.amount, 0);
    if (date < purchase.date || amount > purchase.total - paid) {
      return json({ error: "ပေးချေငွေက ကျန်ငွေထက် မများရပါ။ ပေးချေရက်က အဝယ်ရက်ထက် မစောရပါ။", purchase }, 409);
    }
    const updated = { ...purchase, payments: [...purchase.payments, { id: paymentId, date, amount, channel, ...audit }], updatedAt: now };
    const [, saved] = await env.DB.batch([
      advanceSyncVersion(env),
      env.DB.prepare(`UPDATE app_entities SET data = ?1, updated_at = (SELECT version FROM sync_meta WHERE id = 1)
        WHERE section = 'purchases' AND entity_key = ?2 AND updated_at = ?3 AND deleted = 0`)
        .bind(JSON.stringify(updated), id, row.updated_at),
    ]);
    if (saved.meta?.changes) return json({ purchase: updated });
  }
  return json({ error: "စာရင်း ပြောင်းသွားပါတယ်။ ပြန်စစ်ပြီး ထပ်သိမ်းပါ။" }, 409);
}

export async function saveDeliveryExpense(request, env, staff) {
  const input = await request.json().catch(() => null);
  const { saleId, expenseDate, amount, paidBy, expectedCharge } = input || {};
  const reason = typeof input?.reason === "string" ? input.reason.trim() : "";
  if (typeof saleId !== "string" || !saleId || saleId.length > 128 ||
      typeof expenseDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(expenseDate) ||
      !Number.isSafeInteger(amount) || amount < 0 || reason.length > 500 ||
      !["Cash", "KBZPay", "WavePay", "AYA Pay", "Bank Transfer"].includes(paidBy)) {
    return json({ error: "Expense ရက်စွဲ၊ ပမာဏနဲ့ Payment Method ကို စစ်ပါ။" }, 400);
  }
  const date = new Date(expenseDate);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== expenseDate) {
    return json({ error: "Expense ရက်စွဲကို စစ်ပါ။" }, 400);
  }
  const row = await env.DB.prepare(
    "SELECT data FROM app_entities WHERE section = 'sales' AND entity_key = ? AND deleted = 0"
  ).bind(saleId).first();
  if (!row) return json({ error: "Voucher မတွေ့ပါ။" }, 404);
  const sale = JSON.parse(row.data);
  const items = (Array.isArray(sale.items) ? sale.items : []).filter((item) =>
    !item?.stockId && /^(?:deli(?:very)?\b|ပို့ခ|ပို့ဆောင်ခ)/iu.test(String(item?.description || "").trim()));
  const charge = items.reduce((total, item) => total + Number(item.price || 0), 0);
  if (!items.length || !Number.isSafeInteger(charge) || charge < 0) {
    return json({ error: "Voucher မှာ Delivery fee မတွေ့ပါ။" }, 400);
  }
  if (charge !== expectedCharge) return json({ error: "Voucher Deli ခ ပြောင်းသွားပါတယ်။ Refresh လုပ်ပြီး ပြန်စစ်ပါ။" }, 409);
  if (charge !== amount && !reason) return json({ error: "Deli ခ ကွာဟချက်အတွက် အကြောင်းပြချက် ထည့်ပါ။" }, 400);
  const now = new Date().toISOString();
  const expense = {
    id: `voucher-delivery:${saleId}`, expenseDate, amount, paidBy, category: "Voucher Delivery",
    description: "Delivery", deliverySaleId: saleId, deliveryVoucherNumber: sale.voucherNumber,
    deliveryCharge: charge, deliveryReason: reason, createdBy: staff.name, createdByStaffId: staff.id,
    createdAt: now, updatedAt: now,
  };
  const [, saved] = await env.DB.batch([
    advanceSyncVersion(env),
    env.DB.prepare(`INSERT INTO app_entities (section, entity_key, sort_order, updated_at, deleted, data)
      SELECT 'expenses', ?1, 0, (SELECT version FROM sync_meta WHERE id = 1), 0, ?2
      WHERE EXISTS (SELECT 1 FROM app_entities WHERE section = 'sales' AND entity_key = ?3 AND deleted = 0 AND data = ?4)
      ON CONFLICT(section, entity_key) DO UPDATE SET updated_at = excluded.updated_at, deleted = 0, data = excluded.data
      WHERE app_entities.deleted = 1`).bind(expense.id, JSON.stringify(expense), saleId, row.data),
  ]);
  if (!saved.meta?.changes) return json({ error: "Delivery Expense သိမ်းပြီးသား ဖြစ်နိုင်ပါတယ်။ Voucher ကို ပြန်စစ်ပါ။" }, 409);
  logWorkerEvent("info", "voucher_delivery_expense_saved", { actorId: staff.id, expenseId: expense.id });
  return json({ ok: true });
}

async function validateExpenseOwnership(expenses, staff, env, accessCheck) {
  const upserts = Array.isArray(expenses.upserts) ? expenses.upserts : [];
  const deletes = Array.isArray(expenses.deletes) ? expenses.deletes : [];
  const keys = [...upserts.map((item) => item?.id), ...deletes];
  if (!keys.length) return null;
  if (keys.length > 5000 || keys.some((id) => typeof id !== "string" || !id || id.length > 256) ||
      new Set(keys).size !== keys.length) {
    return json({ error: "Expense စာရင်းကို ပြန်စစ်ပါ။" }, 400);
  }
  const { results } = await env.DB.prepare(`SELECT entity_key, updated_at, deleted,
      json_extract(data, '$.createdByStaffId') AS owner_id, json_extract(data, '$.createdBy') AS owner_name
    FROM app_entities WHERE section = 'expenses' AND entity_key IN (SELECT value FROM json_each(?))`)
    .bind(JSON.stringify(keys)).all();
  const records = new Map(results.map((record) => [record.entity_key, record]));
  if (staff.role !== "admin" && (
    deletes.some((id) => records.get(id)?.owner_id !== staff.id) ||
    upserts.some(({ id }) => records.has(id) && (records.get(id).owner_id !== staff.id || records.get(id).deleted))
  )) return json({ error: "ကိုယ်ထည့်ထားတဲ့ Expense ကိုပဲ ပြင်ခွင့်ရှိပါတယ်။" }, 403);

  for (const item of upserts) {
    const record = records.get(item.id);
    item.createdByStaffId = record ? record.owner_id || "" : staff.id;
    item.createdBy = record ? record.owner_name || "" : staff.name;
  }
  // A competing edit or creation must not invalidate the ownership check.
  const versions = keys.map((key) => [key, records.get(key)?.updated_at ?? -1]);
  accessCheck.expenseGuard = env.DB.prepare(`INSERT INTO sync_meta (id, version)
    SELECT 0, 0 WHERE EXISTS (
      SELECT 1 FROM json_each(?) AS checked
      LEFT JOIN app_entities AS current ON current.section = 'expenses'
        AND current.entity_key = json_extract(checked.value, '$[0]')
      WHERE COALESCE(current.updated_at, -1) <> json_extract(checked.value, '$[1]')
    )`).bind(JSON.stringify(versions));
  return null;
}

async function validateStaffPatch(patch, staff, env, accessCheck) {
  const sections = Object.keys(patch.arrays || {});
  const values = Object.keys(patch.values || {});
  if (sections.includes("purchases") || values.includes("purchases")) {
    return json({ error: "Purchase စာရင်းကို Purchase page မှ သိမ်းပါ။" }, 403);
  }
  if (values.includes("staff") || (staff.role !== "admin" &&
      (values.length || sections.some((section) => !staffCanWriteSection(staff, section))))) {
    return json({ error: "Staff permission does not allow these changes" }, 403);
  }
  const expenses = patch.arrays?.expenses;
  if ((Array.isArray(expenses?.upserts) && expenses.upserts.some((item) =>
    item?.category === "Voucher Delivery" || item?.deliverySaleId || String(item?.id || "").startsWith("voucher-delivery:"))) ||
    (staff.role !== "admin" && Array.isArray(expenses?.deletes) &&
      expenses.deletes.some((id) => String(id).startsWith("voucher-delivery:")))) {
    return json({ error: "Voucher Delivery Expense ကို သတ်မှတ်ထားသော form မှ သိမ်းပါ။" }, 403);
  }
  if (env.STAFF_EXPENSE_OWNERSHIP === "true") {
    if (values.includes("expenses")) return json({ error: "Expense changes must use individual records" }, 403);
    if (expenses) {
      const error = await validateExpenseOwnership(expenses, staff, env, accessCheck);
      if (error) return error;
    }
  }
  const change = patch.arrays?.staff;
  if (!change) return null;
  const deletes = Array.isArray(change.deletes) ? change.deletes : [];
  if (deletes.includes(staff.id)) return json({ error: "Cannot delete your own account" }, 403);
  const upserts = Array.isArray(change.upserts) ? change.upserts : [];
  const directory = env.STAFF_USERNAME_LOGIN === "true" ? await readStaffDirectory(env.DB) : null;
  const existingStaff = directory ? new Map(directory.staff.map((item) => [item.id, item])) : null;
  for (const item of upserts) {
    if (!item?.id || item.password || !["admin", ...Object.keys(staffSectionsByRole)].includes(item.role) ||
        (item.id === staff.id && (item.role !== "admin" || item.removed))) {
      return json({ error: "Invalid staff update" }, 400);
    }
    if (item.username !== undefined) {
      item.username = normalizeStaffUsername(item.username);
      if (!usernamePattern.test(item.username)) return json({ error: "Enter a valid username." }, 400);
    }
    if (item.pageAccess !== undefined &&
        (!Array.isArray(item.pageAccess) || item.pageAccess.length > Object.keys(staffAssignablePages).length ||
          item.pageAccess.some((page) => typeof page !== "string" || !Object.hasOwn(staffAssignablePages, page)))) {
      return json({ error: "Invalid staff page access." }, 400);
    }
    if (item.passwordHash) {
      if (!/^[A-Za-z0-9+/]{43}=$/.test(item.passwordHash) ||
          !/^[A-Za-z0-9+/]{22}==$/.test(item.passwordSalt) ||
          Number(item.passwordIterations) !== 210000) return json({ error: "Invalid staff password data" }, 400);
    } else {
      const existing = existingStaff ? existingStaff.get(item.id) : await readStaff(env.DB, item.id);
      for (const key of ["password", "passwordHash", "passwordSalt", "passwordIterations"]) {
        delete item[key];
        if (existing?.[key]) item[key] = existing[key];
      }
    }
    delete item.passwordConfigured;
  }
  if (directory) {
    const projected = new Map(existingStaff);
    for (const id of deletes) projected.delete(id);
    for (const item of upserts) {
      if (item.removed) projected.delete(item.id);
      else projected.set(item.id, item);
    }
    const usernames = [...projected.values()].map(staffUsername);
    if (new Set(usernames).size !== usernames.length) return json({ error: "Username already in use. Choose a different username." }, 409);
    accessCheck.staffVersion = directory.version;
  }
  return null;
}

async function withObsoleteProductionOrderDeletes(patch, env, sale) {
  if (!Array.isArray(sale.items)) return patch;
  const itemIds = sale.items
    .filter((item) => item?.id && item.requiresCode === false && !item.productCode && !item.stockId)
    .map((item) => item.id);
  const { results } = await env.DB.prepare(`WITH obsolete AS (
      SELECT value AS id, 0 AS removed FROM json_each(?1)
      UNION ALL
      SELECT json_extract(line.value, '$.id') AS id, 1 AS removed
      FROM app_entities AS saved, json_each(saved.data, '$.items') AS line
      WHERE saved.section = 'sales' AND saved.entity_key = ?2 AND saved.deleted = 0
        AND json_extract(line.value, '$.id') NOT IN (SELECT value FROM json_each(?3))
    )
    SELECT order_row.entity_key AS id
    FROM obsolete AS item
    JOIN app_entities AS order_row ON order_row.section = 'productionOrders'
      AND order_row.entity_key = 'prod-auto-' || item.id
    WHERE order_row.deleted = 0
      AND json_extract(order_row.data, '$.sourceSaleId') = ?2
      AND json_extract(order_row.data, '$.sourceSaleItemId') = item.id
      AND (COALESCE(json_extract(order_row.data, '$.status'), 'new') = 'new'
        OR (item.removed = 1 AND json_extract(order_row.data, '$.status') IN ('accepted', 'making', 'ready_for_code')))
      AND COALESCE(json_extract(order_row.data, '$.linkedSaleId'), '') = ''
      AND COALESCE(json_extract(order_row.data, '$.linkedSaleItemId'), '') = ''
      AND COALESCE(json_extract(order_row.data, '$.assignedProductCode'), '') = ''`)
    .bind(JSON.stringify(itemIds), sale.id, JSON.stringify(sale.items.map((item) => item?.id).filter(Boolean))).all();
  if (!results.length) return patch;
  const orders = patch.arrays.productionOrders;
  const deletes = new Set(results.map((order) => order.id));
  return { ...patch, arrays: { ...patch.arrays, productionOrders: {
    upserts: (orders?.upserts || []).filter((order) => !deletes.has(order.id)),
    deletes: [...deletes],
  } } };
}

async function saveProductionBatchSku(request, env, staff) {
  if (!staff || !staffCanWriteSection(staff, "productionOrders") || !staffCanWriteSection(staff, "stock")) {
    return json({ error: "Production နှင့် Stock ထည့်သွင်းခွင့် လိုပါတယ်။" }, 403);
  }
  const input = await request.json().catch(() => null);
  const code = typeof input?.code === "string" ? input.code.trim().toUpperCase() : "";
  const produced = input?.mode === "produce";
  const create = input?.create === true;
  const category = create ? purchaseText(input.category, 80) : "လက်ကား";
  const description = create ? purchaseText(input.description) : "";
  if (typeof input?.orderId !== "string" || !input.orderId || input.orderId.length > 128 || !code || code.length > 80 ||
      (!produced && input.mode !== "stock") || (produced && (!Number.isSafeInteger(input.unitCost) || input.unitCost < 0))) {
    return json({ error: "SKU code နှင့် တစ်ခုရင်းဈေးကို စစ်ပါ။" }, 400);
  }
  if (create && (!produced || !category || category === "ငွေသား" || !description ||
      !validPurchaseDate(input.productionDate) || !Number.isSafeInteger(input.salePrice) || input.salePrice < 0)) {
    return json({ error: "SKU အသစ်အတွက် အမျိုးအစား၊ ရက်စွဲနဲ့ ဈေးနှုန်းကို စစ်ပါ။" }, 400);
  }
  const cursor = await currentDataVersion(env);
  const getEntity = async (section, id) => parseStoredJson((await env.DB.prepare(
    "SELECT data FROM app_entities WHERE section = ? AND entity_key = ? AND deleted = 0"
  ).bind(section, id).first())?.data);
  const order = await getEntity("productionOrders", input.orderId);
  if (!order?.productionBatchId || !order.sourceSaleId) return json({ error: "လက်ကား order မတွေ့ပါ။" }, 404);
  const { results } = await env.DB.prepare(`SELECT data FROM app_entities
    WHERE section = 'productionOrders' AND deleted = 0
      AND json_extract(data, '$.sourceSaleId') = ?1
      AND json_extract(data, '$.productionBatchId') = ?2`)
    .bind(order.sourceSaleId, order.productionBatchId).all();
  const orders = results.map((row) => JSON.parse(row.data));
  const quantity = orders.length;
  const response = () => json({ code, quantity });
  if (quantity < 2) return json({ error: "လက်ကားအရေအတွက်ကို စစ်ပါ။" }, 409);
  if (orders.every((job) => job.status === "done" && String(job.assignedProductCode || "").toUpperCase() === code &&
      job.batchSkuMode === input.mode && (!produced || job.batchSkuUnitCost === input.unitCost))) return response();
  if (orders.some((job) => job.status !== "ready_for_code" || job.assignedProductCode || job.linkedSaleId || job.linkedSaleItemId ||
      job.id !== `prod-auto-${job.sourceSaleItemId}`)) {
    return json({ error: "အစုထဲက ပန်းစည်းအားလုံး Code အသင့်ဖြစ်မှ SKU တစ်ခုနဲ့ ချိတ်လို့ရပါမယ်။" }, 409);
  }
  const sale = await getEntity("sales", order.sourceSaleId);
  const itemIds = new Set(orders.map((job) => job.sourceSaleItemId));
  const lines = (sale?.items || []).filter((item) => itemIds.has(item.id));
  if (itemIds.size !== quantity || lines.length !== quantity ||
      new Set(lines.map((line) => String(line.description || "").trim())).size !== 1 ||
      new Set(lines.map((line) => Number(line.price))).size !== 1 || lines.some((line) =>
    Number(line.quantity) !== 1 || line.requiresCode !== true || line.stockId || line.productCode)) {
    return json({ error: "Voucher ထဲက Code Pending item တွေကို ပြန်စစ်ပါ။" }, 409);
  }
  const stockRows = await env.DB.prepare(`SELECT entity_key, data FROM app_entities
    WHERE section = 'stock' AND deleted = 0 AND upper(trim(entity_key)) = ?`).bind(code).all();
  const stock = parseStoredJson(stockRows.results[0]?.data);
  if (create && stockRows.results.length) return json({ error: "ဒီ SKU code ရှိပြီးသားပါ။ Code အသစ် ရွေးပါ။" }, 409);
  if (stockRows.results.length > 1 || (stock && (!stock.id || stock.productCode !== stockRows.results[0].entity_key ||
    stock.itemType !== "sku" || stock.trackQuantity === false || stock.category?.trim() === "ငွေသား" ||
    stock.inventoryLocation === "pending" || stock.status === "reserved")) || (!stock && !produced)) {
    return json({ error: "ဆိုင် Inventory ထဲက အရေအတွက်တွက်တဲ့ SKU code ကို သုံးပါ။" }, 409);
  }
  const available = Number(stock?.quantityAvailable ?? stock?.quantityTotal ?? 0);
  const total = Number(stock?.quantityTotal ?? available);
  if (!Number.isSafeInteger(available) || !Number.isSafeInteger(total) || available < 0 || total < available ||
      (produced ? !Number.isSafeInteger(total + quantity) : available < quantity)) {
    return json({ error: "SKU လက်ကျန်အရေအတွက်ကို စစ်ပါ။" }, 409);
  }
  const now = new Date();
  const timestamp = now.toISOString();
  const today = new Date(now.getTime() + 390 * 60000).toISOString().slice(0, 10);
  const date = create ? input.productionDate : today;
  if (date > today) return json({ error: "ထုတ်လုပ်ရက်ကို ယနေ့ သို့မဟုတ် ယခင်ရက် ရွေးပါ။" }, 400);
  const existingCost = Number(stock?.unitCost ?? stock?.productionCost ?? 0);
  const unitCost = produced ? input.unitCost : Number.isInteger(existingCost) ? existingCost : Math.round(existingCost / 10) * 10;
  const inventoryCost = produced ? unitCost : Number(stock?.skuAverageUnitCost ?? existingCost);
  if (![unitCost, inventoryCost, unitCost * quantity].every((value) => Number.isFinite(value) && value >= 0 && value <= Number.MAX_SAFE_INTEGER)) {
    return json({ error: "SKU ရင်းဈေးကို စစ်ပါ။" }, 409);
  }
  const nextStock = stock || {
    id: `stock-${crypto.randomUUID()}`, productCode: code, itemType: "sku", trackQuantity: true, inventoryLocation: "shop",
    category, subCategory: create ? purchaseText(input.subCategory, 80) : "", paperColor: "-",
    description: description || lines[0].description || code,
    salePrice: create ? input.salePrice : Number(lines[0].unitPrice ?? lines[0].price ?? 0), createdAt: timestamp, createdBy: staff.name,
  };
  if (produced) {
    // This run is allocated to its voucher immediately. The cost of units already on hand stays intact.
    nextStock.skuFirstStockDate ||= nextStock.productionDate || date;
    nextStock.productionDate = date;
    nextStock.lastStockEntryAt = timestamp;
    nextStock.skuStockChanges = [...(nextStock.skuStockChanges || []), { date, quantity, value: unitCost * quantity }];
    if (!available) Object.assign(nextStock, { unitCost, productionCost: unitCost, skuAverageUnitCost: unitCost });
  }
  const remaining = produced ? available : available - quantity;
  Object.assign(nextStock, { quantityAvailable: remaining, quantityTotal: total + (produced ? quantity : 0),
    status: remaining ? "available" : "sold", updatedAt: timestamp });
  const previousCost = lines.reduce((sum, line) =>
    sum + Number(line.pendingBouquetCash || line.unitCost || line.cost || 0), 0);
  const voucherCost = Number(sale.productionCost ?? sale.items.reduce((sum, line) => sum + Number(line.cost || 0), 0));
  const firstLine = lines[0];
  const price = lines.reduce((sum, line) => sum + Number(line.price || 0), 0);
  Object.assign(firstLine, { type: "sku_stock", stockId: nextStock.id, productCode: nextStock.productCode,
    productionBatchId: order.productionBatchId, quantity, price, unitPrice: price / quantity,
    skuCostAtSale: unitCost, skuInventoryUnitCostAtSale: inventoryCost, unitCost, cost: unitCost * quantity,
    pendingBouquetCash: 0, costSource: "sku-at-sale" });
  sale.items = sale.items.filter((line) => !itemIds.has(line.id) || line === firstLine);
  sale.productionCost = Math.max(0, voucherCost - previousCost) + unitCost * quantity;
  sale.updatedAt = timestamp;
  for (const job of orders) {
    Object.assign(job, { status: "done", completedAt: job.completedAt || timestamp, updatedAt: timestamp,
      assignedProductCode: nextStock.productCode, linkedSaleId: sale.id, linkedSaleItemId: firstLine.id,
      codeAssignedAt: timestamp, codeAssignedBy: staff.name, batchSkuMode: input.mode,
      ...(produced ? { batchSkuUnitCost: unitCost } : {}),
      statusHistory: [...(job.statusHistory || []), {
        from: "ready_for_code", to: "done", at: timestamp, staffId: staff.id, staffName: staff.name,
      }],
    });
  }
  try {
    await writeEntityPatchData({ arrays: {
      sales: { upserts: [sale] }, stock: { upserts: [nextStock] }, productionOrders: { upserts: orders },
    } }, env, { actorId: staff.id, actorName: staff.name }, cursor);
  } catch (error) {
    if (/CHECK constraint failed: id = 1/.test(error?.message || "")) {
      return json({ error: "စာရင်းပြောင်းသွားပါတယ်။ Refresh လုပ်ပြီး ပြန်စမ်းပါ။" }, 409);
    }
    throw error;
  }
  return response();
}

async function rebaseQueuedVoucherSkuStock(db, sale, stock, cursor) {
  const stockVersions = new Map();
  if (!stock.length) return { stock, stockVersions };
  const { results } = await db.prepare(`SELECT entity_key, updated_at, data FROM app_entities
    WHERE section = 'stock' AND deleted = 0 AND updated_at > ?1
      AND entity_key IN (SELECT value FROM json_each(?2))`)
    .bind(cursor, JSON.stringify(stock.map((item) => patchEntityKey(item, "stock")))).all();
  const staleRows = new Map(results.map((row) => [row.entity_key, row]));
  if (!staleRows.size) return { stock, stockVersions };
  const saved = parseStoredJson((await db.prepare(`SELECT data FROM app_entities
    WHERE section = 'sales' AND entity_key = ?1 AND deleted = 0 AND updated_at <= ?2`)
    .bind(sale.id, cursor).first())?.data);
  if (!Array.isArray(saved?.items) || !Array.isArray(sale.items)) return null;

  const rebased = [];
  for (const item of stock) {
    const code = patchEntityKey(item, "stock");
    const row = staleRows.get(code);
    if (!row) {
      rebased.push(item);
      continue;
    }
    const current = parseStoredJson(row.data);
    if (!current || current.itemType !== "sku" || current.id !== item.id || current.productCode !== code ||
        current.category?.trim() === "ငွေသား" || current.trackQuantity === false ||
        (current.inventoryLocation || "shop") !== (item.inventoryLocation || "shop") || current.status === "reserved") return null;
    const previous = saved.items.filter((line) => line.stockId === current.id);
    const next = sale.items.filter((line) => line.stockId === current.id);
    if (previous.length + next.length === 0 || [...previous, ...next].some((line) =>
      line.type !== "sku_stock" || !Number.isSafeInteger(line.quantity) || line.quantity < 1)) return null;
    const quantity = (lines) => lines.reduce((sum, line) => sum + line.quantity, 0);
    const delta = quantity(next) - quantity(previous);
    const available = Number(current.quantityAvailable ?? current.quantityTotal) - delta;
    if (!Number.isSafeInteger(available) || available < 0) return null;
    const rawCost = Number(current.unitCost ?? current.productionCost ?? 0);
    const unitCost = Number.isInteger(rawCost) ? rawCost : Math.round(rawCost / 10) * 10;
    const inventoryCost = Number(current.skuAverageUnitCost ?? rawCost);
    const previousIds = new Set(previous.map((line) => line.id));
    if (next.some((line) => !previousIds.has(line.id) &&
      (line.skuCostAtSale !== unitCost || line.skuInventoryUnitCostAtSale !== inventoryCost))) return null;
    if (!delta) continue;
    stockVersions.set(code, Number(row.updated_at));
    rebased.push({ ...current, quantityAvailable: available, status: available > 0 ? "available" : "sold",
      updatedAt: new Date().toISOString() });
  }
  return { stock: rebased, stockVersions };
}

// The receipt and the changes it acknowledges commit in the same D1 batch.
async function saveQueuedVoucher(patch, commit, env, staff) {
  const arrays = patch.arrays || {};
  const sale = arrays.sales?.upserts?.[0];
  const requestedStock = arrays.stock?.upserts || [];
  const orders = arrays.productionOrders?.upserts || [];
  const draftDeletes = arrays.saleDrafts?.deletes || [];
  if (!Number.isSafeInteger(commit.baseCursor) || commit.baseCursor < 0 ||
      typeof commit.existing !== "boolean" || typeof commit.revision !== "string" || !commit.revision ||
      commit.revision.length > 100 || !sale?.id || sale.syncRevision !== commit.revision ||
      typeof sale.voucherNumber !== "string" || !sale.voucherNumber.trim() || !Array.isArray(sale.payments) ||
      Object.keys(patch.values || {}).length ||
      Object.keys(arrays).some((section) => !["sales", "stock", "saleDrafts", "productionOrders"].includes(section)) ||
      !Array.isArray(arrays.sales.upserts) || arrays.sales.upserts.length !== 1 || arrays.sales.deletes?.length ||
      !Array.isArray(requestedStock) || requestedStock.some((item) => !item?.id || !patchEntityKey(item, "stock")) || arrays.stock?.deletes?.length ||
      !Array.isArray(orders) || orders.some((item) => !item?.id || item.sourceSaleId !== sale.id) || arrays.productionOrders?.deletes?.length ||
      !Array.isArray(draftDeletes) || draftDeletes.length > 1 || arrays.saleDrafts?.upserts?.length) {
    return json({ error: "Invalid queued voucher" }, 400);
  }

  const payloadHash = Array.from(new Uint8Array(await crypto.subtle.digest(
    "SHA-256", new TextEncoder().encode(JSON.stringify({ patch, commit })),
  )), (byte) => byte.toString(16).padStart(2, "0")).join("");
  const confirmation = async () => {
    const row = await env.DB.prepare(
      "SELECT staff_id, sale_id, payment_count, payload_hash FROM voucher_save_receipts WHERE revision = ?"
    ).bind(commit.revision).first();
    if (!row) return null;
    if (row.staff_id !== staff.id || row.sale_id !== sale.id || row.payload_hash !== payloadHash) {
      return json({ error: "Voucher save reference is already in use" }, 409);
    }
    return json({ savedRevision: commit.revision, verifiedPaymentCount: row.payment_count });
  };
  const previous = await confirmation();
  if (previous) return previous;
  if (env.LIVE_DEVICE_QUEUE_COMPAT === "true") {
    // Older Live clients committed the record before receipts existed.
    const prior = await env.DB.prepare(`SELECT data FROM app_entities
      WHERE section = 'sales' AND entity_key = ?1 AND deleted = 0
        AND json_extract(data, '$.syncRevision') = ?2`).bind(sale.id, commit.revision).first();
    if (prior) {
      const payments = parseStoredJson(prior.data)?.payments ?? [];
      if (JSON.stringify(payments) !== JSON.stringify(sale.payments)) {
        return json({ error: "Cloud voucher payments do not match the save request" }, 409);
      }
      return json({ savedRevision: commit.revision, verifiedPaymentCount: payments.length });
    }
  }

  const rebased = commit.existing ? await rebaseQueuedVoucherSkuStock(env.DB, sale, requestedStock, commit.baseCursor)
    : { stock: requestedStock, stockVersions: new Map() };
  if (!rebased) return await confirmation() || json({ error: "Voucher or stock changed in the cloud" }, 409);
  const { stock, stockVersions } = rebased;
  const guards = [env.DB.prepare(`SELECT json(CASE WHEN NOT EXISTS (
      SELECT 1 FROM app_entities WHERE section = 'sales' AND deleted = 0 AND entity_key <> ?1
        AND lower(trim(json_extract(data, '$.voucherNumber'))) = lower(trim(?2))
    ) AND (
      SELECT COUNT(*) FROM app_entities WHERE section = 'sales' AND entity_key = ?1
        AND deleted = 0 AND updated_at <= ?4
    ) = ?3 AND NOT EXISTS (
      SELECT 1 FROM app_entities WHERE section = 'sales' AND entity_key = ?1 AND deleted = 1
    ) THEN 'true' ELSE 'voucher conflict' END)`)
    .bind(sale.id, sale.voucherNumber, Number(commit.existing), commit.baseCursor)];
  for (const item of stock) {
    const key = patchEntityKey(item, "stock");
    guards.push(env.DB.prepare(`SELECT json(CASE WHEN EXISTS (
      SELECT 1 FROM app_entities WHERE section = 'stock' AND entity_key = ?1 AND deleted = 0
        AND updated_at <= ?2 AND json_extract(data, '$.id') = ?3
    ) THEN 'true' ELSE 'stock conflict' END)`).bind(key, stockVersions.get(key) ?? commit.baseCursor, item.id));
  }
  guards.push(env.DB.prepare(`WITH
      prior AS (
        SELECT json_extract(line.value, '$.stockId') AS id, SUM(COALESCE(json_extract(line.value, '$.quantity'), 1)) AS qty
        FROM app_entities AS saved, json_each(saved.data, '$.items') AS line
        WHERE saved.section = 'sales' AND saved.entity_key = ?1 AND saved.deleted = 0
          AND json_extract(line.value, '$.type') = 'sku_stock'
        GROUP BY 1
      ),
      next AS (
        SELECT json_extract(value, '$.stockId') AS id, SUM(json_extract(value, '$.quantity')) AS qty,
          SUM(CASE WHEN json_type(value, '$.quantity') = 'integer' AND json_extract(value, '$.quantity') > 0 THEN 0 ELSE 1 END) AS invalid
        FROM json_each(?2)
        WHERE json_extract(value, '$.type') = 'sku_stock'
        GROUP BY 1
      ),
      changed AS (
        SELECT json_extract(value, '$.id') AS id, COALESCE(NULLIF(json_extract(value, '$.productCode'), ''), json_extract(value, '$.id')) AS code,
          json_extract(value, '$.quantityAvailable') AS available
        FROM json_each(?3)
      ),
      affected AS (SELECT id FROM prior UNION SELECT id FROM next)
      SELECT json(CASE WHEN NOT EXISTS (
        SELECT 1 FROM affected
        LEFT JOIN prior USING (id) LEFT JOIN next USING (id) LEFT JOIN changed USING (id)
        LEFT JOIN app_entities AS inventory ON inventory.section = 'stock'
          AND inventory.entity_key = changed.code AND inventory.deleted = 0
        WHERE COALESCE(json_extract(inventory.data, '$.category'), '') <> 'ငွေသား'
          AND (
            COALESCE(next.invalid, 0) > 0 OR
            (inventory.entity_key IS NULL AND COALESCE(prior.qty, 0) <> COALESCE(next.qty, 0)) OR
            (inventory.entity_key IS NOT NULL AND (
              changed.available IS NULL OR changed.available < 0 OR
              changed.available <> COALESCE(json_extract(inventory.data, '$.quantityAvailable'),
                json_extract(inventory.data, '$.quantityTotal'), 0) + COALESCE(prior.qty, 0) - COALESCE(next.qty, 0)
            ))
          )
      ) THEN 'true' ELSE 'sku quantity conflict' END)`)
    .bind(sale.id, JSON.stringify(sale.items || []), JSON.stringify(stock)));
  const receipt = env.DB.prepare(`INSERT INTO voucher_save_receipts
    (revision, staff_id, sale_id, payment_count, payload_hash) VALUES (?, ?, ?, ?, ?)`)
    .bind(commit.revision, staff.id, sale.id, sale.payments.length, payloadHash);
  try {
    // Derive deletes on the server so pending vouchers from older clients keep working.
    const nextPatch = arrays.stock ? { ...patch, arrays: { ...arrays, stock: { upserts: stock } } } : patch;
    const voucherPatch = commit.existing ? await withObsoleteProductionOrderDeletes(nextPatch, env, sale) : nextPatch;
    await writeEntityPatchData(voucherPatch, env, { actorId: staff.id, actorName: staff.name },
      commit.baseCursor, { guards, receipt, stockVersions });
  } catch (error) {
    const saved = await confirmation();
    if (saved) return saved;
    if (/malformed JSON|CHECK constraint failed|UNIQUE constraint failed/i.test(error?.message || "")) {
      return json({ error: "Voucher or stock changed in the cloud" }, 409);
    }
    throw error;
  }
  return await confirmation() || json({ error: "Cloud voucher save could not be confirmed" }, 503);
}

async function writeSyncChanges(request, env, staff = null) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  const patch = payload?.patch;
  if (!patch || typeof patch !== "object" || Array.isArray(patch)) {
    return json({ error: "Patch must be an object" }, 400);
  }
  const accessCheck = { staffVersion: null, expenseGuard: null };
  if (staff) {
    const rejected = await validateStaffPatch(patch, staff, env, accessCheck);
    if (rejected) return rejected;
  }
  const baseCursor = payload.baseCursor ?? null;
  if (baseCursor !== null && (!Number.isSafeInteger(baseCursor) || baseCursor < 0)) {
    return json({ error: "Invalid sync base cursor" }, 400);
  }
  const expenseEntries = patch.arrays?.expenses;
  const queuedExpense = staff && env.LIVE_DEVICE_QUEUE_COMPAT === "true" && payload.expenseWrite === true &&
    Object.keys(patch.arrays || {}).length === 1 && !Object.keys(patch.values || {}).length &&
    expenseEntries?.upserts?.length === 1 && !expenseEntries.deletes?.length ? expenseEntries.upserts[0] : null;
  const expenseAlreadySaved = async () => Boolean(queuedExpense?.id && await env.DB.prepare(
    "SELECT 1 FROM app_entities WHERE section = 'expenses' AND entity_key = ?1 AND deleted = 0 AND data = ?2"
  ).bind(queuedExpense.id, JSON.stringify(queuedExpense)).first());
  try {
    if (payload.voucherCommit) {
      const pages = customStaffPages(staff);
      if (env.DURABLE_VOUCHER_QUEUE !== "true" || !staff ||
          !(pages ? pages.has("sale") || pages.has("vouchers") : ["admin", "cashier", "cashier_expense", "accountant"].includes(staff.role))) {
        return json({ error: "Staff voucher queue unavailable" }, 403);
      }
      return await saveQueuedVoucher(patch, payload.voucherCommit, env, staff);
    }
    if (await expenseAlreadySaved()) return json({ applied: 1 });
    return json(await writeEntityPatchData(patch, env, staff ? { actorId: staff.id, actorName: staff.name } : payload?.actor || {},
      baseCursor, null, accessCheck.staffVersion, accessCheck.expenseGuard));
  } catch (error) {
    if (await expenseAlreadySaved()) return json({ applied: 1 });
    if ((baseCursor !== null || accessCheck.staffVersion !== null || accessCheck.expenseGuard) && /CHECK constraint failed: id = 1/.test(error?.message || "")) {
      return json({ error: "Cloud records changed on another device. Refreshing before retry." }, 409);
    }
    logWorkerEvent("error", "sync_write_failed", { message: error?.message || "Sync write failed" });
    return json({ error: error?.message || "Sync write failed" }, 500);
  }
}

async function readHealth(env) {
  const [entityCounts, valueCounts, version] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN deleted = 1 THEN 1 ELSE 0 END) AS tombstones FROM app_entities").first(),
    env.DB.prepare("SELECT COUNT(*) AS total, SUM(CASE WHEN deleted = 1 THEN 1 ELSE 0 END) AS tombstones FROM app_values").first(),
    currentDataVersion(env),
  ]);
  return {
    ok: true,
    service: "b3-floral-ebs",
    version,
    entities: Number(entityCounts?.total || 0),
    tombstones: Number(entityCounts?.tombstones || 0) + Number(valueCounts?.tombstones || 0),
    checkedAt: new Date().toISOString(),
  };
}

function stockPhotoBinding(env) {
  if (!env.STOCK_PHOTOS) throw new Error("Stock photo storage is not configured");
  return env.STOCK_PHOTOS;
}

function validStockPhoto(bytes, contentType) {
  if (contentType === "image/jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (contentType === "image/webp") {
    return String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
  }
  return false;
}

function safePhotoSegment(value, fallback) {
  return String(value || fallback).replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100) || fallback;
}

async function stockPhotoResponse(request, env) {
  const url = new URL(request.url);
  const bucket = stockPhotoBinding(env);

  if (request.method === "POST") {
    const declaredLength = Number(request.headers.get("Content-Length") || 0);
    if (declaredLength > MAX_STOCK_PHOTO_BYTES) return json({ error: "Compressed photo must be 750 KB or smaller" }, 413);
    const contentType = String(request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
    if (!["image/jpeg", "image/webp"].includes(contentType)) return json({ error: "Only JPEG or WebP photos are accepted" }, 415);
    const body = await request.arrayBuffer();
    if (!body.byteLength || body.byteLength > MAX_STOCK_PHOTO_BYTES) return json({ error: "Compressed photo must be 750 KB or smaller" }, 413);
    const signature = new Uint8Array(body.slice(0, 16));
    if (!validStockPhoto(signature, contentType)) return json({ error: "Invalid photo file" }, 400);

    const stockId = safePhotoSegment(request.headers.get("X-Stock-Id"), "stock");
    const productCode = safePhotoSegment(request.headers.get("X-Product-Code"), "photo");
    const extension = contentType === "image/webp" ? "webp" : "jpg";
    const now = new Date();
    const key = `stock/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${stockId}/${productCode}-${crypto.randomUUID()}.${extension}`;
    const width = Math.max(0, Number(request.headers.get("X-Photo-Width") || 0));
    const height = Math.max(0, Number(request.headers.get("X-Photo-Height") || 0));
    await bucket.put(key, body, {
      httpMetadata: { contentType },
      customMetadata: {
        stockId,
        productCode,
        width: String(width),
        height: String(height),
        uploadedAt: now.toISOString(),
      },
    });
    logWorkerEvent("info", "stock_photo_uploaded", { key, stockId, productCode, size: body.byteLength });
    return json({
      photo: { key, contentType, width, height, size: body.byteLength, uploadedAt: now.toISOString() },
    }, 201);
  }

  const key = String(url.searchParams.get("key") || "");

  if (request.method === "GET" || request.method === "HEAD") {
    if (!key.startsWith("stock/") || key.includes("..")) return json({ error: "Invalid stock photo key" }, 400);
    const object = request.method === "HEAD" ? await bucket.head(key) : await bucket.get(key);
    if (!object) return json({ error: "Photo not found" }, 404);
    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set("ETag", object.httpEtag);
    headers.set("Cache-Control", "private, max-age=86400, immutable");
    headers.set("X-Content-Type-Options", "nosniff");
    return new Response(request.method === "HEAD" ? null : object.body, { headers });
  }

  if (request.method === "DELETE") {
    let payload = {};
    try {
      payload = await request.json();
    } catch {
      return json({ error: "Invalid JSON" }, 400);
    }
    const deleteKey = String(payload?.key || "");
    if (!deleteKey.startsWith("stock/") || deleteKey.includes("..")) return json({ error: "Invalid stock photo key" }, 400);
    await bucket.delete(deleteKey);
    logWorkerEvent("info", "stock_photo_deleted", { key: deleteKey });
    return json({ ok: true });
  }

  return json({ error: "Method not allowed" }, 405);
}

function notionText(value, limit = NOTION_TEXT_LIMIT) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, limit);
}

function notionDashboardDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Yangon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function notionDashboardTimestamp() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Yangon",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

function notionMoney(value) {
  return `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Number(value || 0))} MMK`;
}

function notionRichText(value) {
  const content = notionText(value);
  return content ? [{ type: "text", text: { content } }] : [];
}

function notionStatusForProduction(status) {
  if (status === "done") return "Done";
  if (status === "accepted" || status === "making") return "Working";
  return "Ordered";
}

function notionProductionKey(order) {
  return `${CLOUD_APP_URL}/?productionOrder=${encodeURIComponent(String(order?.id || ""))}`;
}

function notionProductionItems(order) {
  const itemText = (Array.isArray(order?.items) ? order.items : [])
    .map((item) => {
      const code = notionText(item?.productCode || "Manual", 120);
      const description = notionText(item?.description || "", 500);
      const quantity = Math.max(1, Number(item?.quantity || 1));
      return `${code}${description ? ` - ${description}` : ""} x ${quantity}`;
    })
    .join(" | ");
  const requirement = notionText(order?.requirement || "", 700);
  return notionText([itemText, requirement].filter(Boolean).join(" • "));
}

function notionPropertyValue(type, value) {
  const text = notionText(value);
  if (type === "title") return { title: notionRichText(text) };
  if (type === "rich_text") return { rich_text: notionRichText(text) };
  if (type === "url") return { url: text || null };
  if (type === "date") return { date: /^\d{4}-\d{2}-\d{2}$/.test(text) ? { start: text } : null };
  if (type === "select") return { select: text ? { name: text } : null };
  if (type === "status") return { status: text ? { name: text } : null };
  return null;
}

function notionProductionProperties(order, schema) {
  const values = {
    Name: order?.voucherNumber || `Production ${order?.id || "Order"}`,
    Status: notionStatusForProduction(order?.status),
    "Voucher No.": order?.voucherNumber || "",
    "Due Date": order?.fulfillmentDate || order?.orderDate || order?.saleDate || "",
    Priority: order?.urgency || "",
    "Assigned Florist": order?.assignedFlorist || order?.florist || order?.salePerson || order?.createdBy || "",
    Items: notionProductionItems(order),
    "Cloud Link": notionProductionKey(order),
  };
  return Object.fromEntries(
    Object.entries(values)
      .map(([name, value]) => [name, notionPropertyValue(schema?.[name]?.type, value)])
      .filter(([, value]) => value)
  );
}

function notionPlainProperty(property) {
  if (!property) return "";
  if (property.type === "title") return (property.title || []).map((item) => item.plain_text || item.text?.content || "").join("");
  if (property.type === "rich_text") return (property.rich_text || []).map((item) => item.plain_text || item.text?.content || "").join("");
  if (property.type === "url") return property.url || "";
  if (property.type === "date") return property.date?.start || "";
  if (property.type === "select") return property.select?.name || "";
  if (property.type === "status") return property.status?.name || "";
  return "";
}

function notionDesiredPlain(value) {
  if (value.title) return (value.title || []).map((item) => item.text?.content || "").join("");
  if (value.rich_text) return (value.rich_text || []).map((item) => item.text?.content || "").join("");
  if (Object.hasOwn(value, "url")) return value.url || "";
  if (Object.hasOwn(value, "date")) return value.date?.start || "";
  if (Object.hasOwn(value, "select")) return value.select?.name || "";
  if (Object.hasOwn(value, "status")) return value.status?.name || "";
  return "";
}

function notionPageMatches(page, desiredProperties) {
  return Object.entries(desiredProperties).every(
    ([name, value]) => notionPlainProperty(page?.properties?.[name]) === notionDesiredPlain(value)
  );
}

async function notionFetch(env, path, init = {}) {
  if (!env.NOTION_TOKEN) throw new Error("NOTION_TOKEN is not configured");
  const response = await fetch(`https://api.notion.com/v1${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${env.NOTION_TOKEN}`,
      "Notion-Version": NOTION_API_VERSION,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`Notion ${response.status}: ${payload?.message || "Request failed"}`);
  }
  return payload;
}

async function notionProductionDataSource(env) {
  if (!env.NOTION_PRODUCTION_DATABASE_ID) throw new Error("NOTION_PRODUCTION_DATABASE_ID is not configured");
  const database = await notionFetch(env, `/databases/${env.NOTION_PRODUCTION_DATABASE_ID}`);
  const dataSourceId = database?.data_sources?.[0]?.id;
  if (!dataSourceId) throw new Error("Production Board data source was not found");
  return notionFetch(env, `/data_sources/${dataSourceId}`);
}

async function queryAllNotionPages(env, dataSourceId) {
  const pages = [];
  let startCursor;
  do {
    const payload = await notionFetch(env, `/data_sources/${dataSourceId}/query`, {
      method: "POST",
      body: JSON.stringify({ page_size: 100, ...(startCursor ? { start_cursor: startCursor } : {}) }),
    });
    pages.push(...(payload.results || []));
    startCursor = payload.has_more ? payload.next_cursor : null;
  } while (startCursor);
  return pages;
}

async function queryAllNotionBlocks(env, blockId) {
  const blocks = [];
  let startCursor;
  do {
    const query = new URLSearchParams({ page_size: "100" });
    if (startCursor) query.set("start_cursor", startCursor);
    const payload = await notionFetch(env, `/blocks/${blockId}/children?${query}`);
    blocks.push(...(payload.results || []));
    startCursor = payload.has_more ? payload.next_cursor : null;
  } while (startCursor);
  return blocks;
}

function notionBlockText(block) {
  const richText = block?.[block?.type]?.rich_text || [];
  return richText.map((item) => item.plain_text || item.text?.content || "").join("");
}

function notionDashboardMetrics(state) {
  const today = notionDashboardDate();
  const month = today.slice(0, 7);
  const sales = Array.isArray(state?.sales) ? state.sales : [];
  const expenses = Array.isArray(state?.expenses) ? state.expenses : [];
  const stock = Array.isArray(state?.stock) ? state.stock : [];
  const productionOrders = Array.isArray(state?.productionOrders) ? state.productionOrders : [];
  const payments = sales.flatMap((sale) => Array.isArray(sale?.payments) ? sale.payments : []);
  const paidForSale = (sale) => (Array.isArray(sale?.payments) ? sale.payments : [])
    .reduce((sum, payment) => sum + Number(payment?.amount || 0), 0);
  const production = productionOrders.reduce((counts, order) => {
    const status = notionStatusForProduction(order?.status);
    counts[status] += 1;
    return counts;
  }, { Ordered: 0, Working: 0, Done: 0 });
  const todaySales = sales.filter((sale) => sale?.saleDate === today);
  const monthSales = sales.filter((sale) => String(sale?.saleDate || "").slice(0, 7) === month);
  const todayExpenses = expenses.filter((expense) => expense?.expenseDate === today);
  const monthExpenses = expenses.filter((expense) => String(expense?.expenseDate || "").slice(0, 7) === month);
  const shopUnits = stock
    .filter((item) => (item?.inventoryLocation || "shop") === "shop")
    .reduce((sum, item) => sum + (item?.itemType === "sku"
      ? Math.max(0, Number(item?.quantityAvailable || 0))
      : item?.status === "available" ? 1 : 0), 0);
  const fulfillmentDue = sales.filter((sale) => {
    const dueDate = sale?.fulfillmentDate || sale?.saleDate;
    return dueDate === today && !["delivered", "picked-up", "picked_up", "done"].includes(String(sale?.fulfillmentStatus || "").toLowerCase());
  }).length;
  return {
    today,
    month,
    todaySales: todaySales.reduce((sum, sale) => sum + Number(sale?.totalPrice || 0), 0),
    todayReceived: payments.filter((payment) => payment?.paymentDate === today)
      .reduce((sum, payment) => sum + Number(payment?.amount || 0), 0),
    todayExpenses: todayExpenses.reduce((sum, expense) => sum + Number(expense?.amount || 0), 0),
    monthSales: monthSales.reduce((sum, sale) => sum + Number(sale?.totalPrice || 0), 0),
    monthExpenses: monthExpenses.reduce((sum, expense) => sum + Number(expense?.amount || 0), 0),
    receivables: sales.reduce((sum, sale) => sum + Math.max(0, Number(sale?.totalPrice || 0) - paidForSale(sale)), 0),
    shopUnits,
    fulfillmentDue,
    production,
  };
}

function notionParagraph(content, annotations = {}) {
  return {
    object: "block",
    type: "paragraph",
    paragraph: { rich_text: [{ type: "text", text: { content: notionText(content) }, annotations }] },
  };
}

function notionHeading(content, level = 2) {
  const type = `heading_${level}`;
  return {
    object: "block",
    type,
    [type]: { rich_text: [{ type: "text", text: { content: notionText(content) } }] },
  };
}

function notionDashboardBlocks(metrics) {
  return [{
    object: "block",
    type: "toggle",
    toggle: {
      rich_text: [{ type: "text", text: { content: `[Cloud Dashboard] Updated ${notionDashboardTimestamp()}` }, annotations: { bold: true } }],
      children: [
        notionHeading(`Today • ${metrics.today}`, 2),
        notionParagraph(`Sales: ${notionMoney(metrics.todaySales)}    |    Received: ${notionMoney(metrics.todayReceived)}`, { bold: true }),
        notionParagraph(`Expenses: ${notionMoney(metrics.todayExpenses)}    |    Pickup / Delivery Due: ${metrics.fulfillmentDue}`),
        { object: "block", type: "divider", divider: {} },
        notionHeading(`This Month • ${metrics.month}`, 2),
        notionParagraph(`Sales: ${notionMoney(metrics.monthSales)}    |    Expenses: ${notionMoney(metrics.monthExpenses)}`, { bold: true }),
        notionParagraph(`Outstanding Receivables: ${notionMoney(metrics.receivables)}    |    Shop Stock Units: ${metrics.shopUnits}`),
        { object: "block", type: "divider", divider: {} },
        notionHeading("Production Workflow", 2),
        notionParagraph(`Ordered: ${metrics.production.Ordered}    |    Working: ${metrics.production.Working}    |    Done: ${metrics.production.Done}`, { bold: true }),
        notionParagraph("Source: B3 Floral EBS Cloud • Automatically refreshed every 15 minutes."),
      ],
    },
  }];
}

async function syncOwnerDashboardToNotion(env) {
  if (!env.NOTION_TOKEN || !env.NOTION_OWNER_DASHBOARD_PAGE_ID) {
    return { ok: false, skipped: true, reason: "Owner Dashboard is not configured" };
  }
  const [{ state }, blocks] = await Promise.all([
    readEntityState(env),
    queryAllNotionBlocks(env, env.NOTION_OWNER_DASHBOARD_PAGE_ID),
  ]);
  const managedBlocks = blocks.filter((block) => notionBlockText(block).startsWith("[Cloud Dashboard]"));
  for (const block of managedBlocks) {
    await notionFetch(env, `/blocks/${block.id}`, { method: "PATCH", body: JSON.stringify({ archived: true }) });
  }
  const metrics = notionDashboardMetrics(state);
  await notionFetch(env, `/blocks/${env.NOTION_OWNER_DASHBOARD_PAGE_ID}/children`, {
    method: "PATCH",
    body: JSON.stringify({ children: notionDashboardBlocks(metrics) }),
  });
  const summary = { ok: true, replaced: managedBlocks.length, metrics };
  logWorkerEvent("info", "notion_owner_dashboard_sync", {
    replaced: managedBlocks.length,
    productionTotal: metrics.production.Ordered + metrics.production.Working + metrics.production.Done,
  });
  return summary;
}

async function syncNotionOperations(env) {
  const [production, dashboard] = await Promise.allSettled([
    syncProductionToNotion(env),
    syncOwnerDashboardToNotion(env),
  ]);
  const result = {
    ok: production.status === "fulfilled" && production.value?.ok !== false && dashboard.status === "fulfilled" && dashboard.value?.ok !== false,
    production: production.status === "fulfilled" ? production.value : { ok: false, error: production.reason?.message || "Production sync failed" },
    dashboard: dashboard.status === "fulfilled" ? dashboard.value : { ok: false, error: dashboard.reason?.message || "Dashboard sync failed" },
  };
  return result;
}

async function syncProductionToNotion(env) {
  if (!env.NOTION_TOKEN || !env.NOTION_PRODUCTION_DATABASE_ID) {
    return { ok: false, skipped: true, reason: "Notion is not configured" };
  }
  const [{ state }, dataSource] = await Promise.all([readEntityState(env), notionProductionDataSource(env)]);
  const orders = Array.isArray(state.productionOrders) ? state.productionOrders : [];
  const pages = await queryAllNotionPages(env, dataSource.id);
  const pageByCloudLink = new Map(
    pages.map((page) => [notionPlainProperty(page?.properties?.["Cloud Link"]), page]).filter(([key]) => key)
  );
  const summary = { ok: true, total: orders.length, created: 0, updated: 0, unchanged: 0, errors: [] };

  for (const order of orders) {
    try {
      const properties = notionProductionProperties(order, dataSource.properties || {});
      const existing = pageByCloudLink.get(notionProductionKey(order));
      if (!existing) {
        await notionFetch(env, "/pages", {
          method: "POST",
          body: JSON.stringify({ parent: { type: "data_source_id", data_source_id: dataSource.id }, properties }),
        });
        summary.created += 1;
      } else if (notionPageMatches(existing, properties)) {
        summary.unchanged += 1;
      } else {
        await notionFetch(env, `/pages/${existing.id}`, {
          method: "PATCH",
          body: JSON.stringify({ properties }),
        });
        summary.updated += 1;
      }
    } catch (error) {
      summary.errors.push({ id: String(order?.id || ""), message: error?.message || "Notion sync failed" });
    }
  }
  summary.ok = summary.errors.length === 0;
  logWorkerEvent(summary.ok ? "info" : "warn", "notion_production_sync", {
    total: summary.total,
    created: summary.created,
    updated: summary.updated,
    unchanged: summary.unchanged,
    errorCount: summary.errors.length,
  });
  return summary;
}

export default {
  async fetch(request, env, ctx) {
    const httpsRedirect = redirectToHttps(request);
    if (httpsRedirect) return httpsRedirect;
    const url = new URL(request.url);
    const staffSessionAuth = env.STAFF_SESSION_AUTH === "true";
    const isApi = url.pathname.startsWith("/api/");
    let staff = null;
    let maintenance = false;
    if (!staffSessionAuth) {
      if (!isAuthorized(request, env)) return unauthorized();
    } else if (isApi) {
      if (url.pathname.startsWith("/api/auth/")) {
        const response = await staffAuthResponse(request, env);
        return new Response(response.body, { status: response.status, headers: securityHeaders(response.headers) });
      }
      staff = await authenticatedStaff(request, env.DB);
      maintenance = !staff && !request.headers.has("Sec-Fetch-Mode") && isAuthorized(request, env);
      if (!maintenance) {
        if (!staff) return json({ error: "Staff sign-in required" }, 401);
        if (!["GET", "HEAD"].includes(request.method) && !sameOriginMutation(request)) {
          return json({ error: "Cross-origin request rejected" }, 403);
        }
      }
    } else if (["GET", "HEAD"].includes(request.method) && url.pathname === "/staging-sign-in") {
      return new Response(null, { status: 303, headers: securityHeaders({ Location: "/", "Cache-Control": "no-store" }) });
    } else if (!["GET", "HEAD"].includes(request.method)) {
      return json({ error: "Method not allowed" }, 405);
    }
    const redactStaff = staffSessionAuth && !maintenance;
    const hidePurchases = redactStaff && staff?.role !== "admin";
    const staffSections = readableStaffSections(staff);
    const expenseOwner = staffExpenseOwner(staff, env);

    if (["POST", "PUT", "PATCH", "DELETE"].includes(request.method) && url.pathname !== "/api/stock-photo") {
      const contentType = (request.headers.get("Content-Type") || "").split(";", 1)[0].trim().toLowerCase();
      if (contentType !== "application/json") return json({ error: "Content-Type must be application/json" }, 415);
      const contentLength = Number(request.headers.get("Content-Length") || 0);
      if (Number.isFinite(contentLength) && contentLength > MAX_JSON_REQUEST_BYTES) {
        return json({ error: "Request body is too large" }, 413);
      }
    }
    if (env.PAGE_DATA_LOADING === "true" &&
        ["/api/pages/home", "/api/pages/vouchers"].includes(url.pathname)) {
      if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
      if (!staff) return json({ error: "Staff sign-in required" }, 401);
      if (url.pathname === "/api/pages/home") return json(await readHomePage(env.DB, staff));
      const page = await readVoucherPage(env.DB, staff, url.searchParams);
      return page ? json(page) : json({ error: "Staff permission does not allow voucher access" }, 403);
    }
    if (url.pathname === "/api/state") {
      if (request.method === "GET") return json(await readEntityState(env, redactStaff, hidePurchases, staffSections, expenseOwner));
      if (request.method === "POST" && !staff) return writeState(request, env);
      return json({ error: "Method not allowed" }, 405);
    }

    if (url.pathname === "/api/purchases") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      try {
        return await savePurchase(request, env, staff);
      } catch (error) {
        logWorkerEvent("error", "purchase_save_failed", { message: error?.message || "Purchase save failed" });
        return json({ error: "Purchase မသိမ်းနိုင်သေးပါ။ ထပ်စမ်းပါ။" }, 500);
      }
    }

    if (url.pathname === "/api/production-batch-sku") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      try {
        return await saveProductionBatchSku(request, env, staff);
      } catch (error) {
        logWorkerEvent("error", "production_batch_sku_failed", { message: error?.message || "SKU link failed" });
        return json({ error: "SKU code ချိတ်မရသေးပါ။ ပြန်စမ်းပါ။" }, 500);
      }
    }

    if (url.pathname === "/api/delivery-expense") {
      if (!staff || !staffCanWriteSection(staff, "expenses")) {
        return json({ error: "Expense ကြည့်ရှုရန် သို့မဟုတ် ထည့်ရန် ခွင့်မရှိပါ။" }, 403);
      }
      try {
        if (request.method === "POST") return await saveDeliveryExpense(request, env, staff);
        if (request.method === "GET") {
          const saleId = url.searchParams.get("saleId");
          if (!saleId || saleId.length > 128) return json({ error: "Voucher ကို ရွေးပါ။" }, 400);
          const row = await env.DB.prepare(
            "SELECT data FROM app_entities WHERE section = 'expenses' AND entity_key = ? AND deleted = 0"
          ).bind(`voucher-delivery:${saleId}`).first();
          const expense = row ? JSON.parse(row.data) : null;
          return json({ expense: !expenseOwner || expense?.createdByStaffId === expenseOwner ? expense : null });
        }
        return json({ error: "Method not allowed" }, 405);
      } catch (error) {
        logWorkerEvent("error", "voucher_delivery_expense_failed", { message: error?.message || "Delivery Expense failed" });
        return json({ error: "Delivery Expense မသိမ်းနိုင်သေးပါ။" }, 500);
      }
    }

    if (url.pathname === "/api/state/patch") {
      if (request.method === "POST" && !staff) {
        let payload;
        try {
          payload = await request.json();
        } catch {
          return json({ error: "Invalid JSON" }, 400);
        }
        try {
          const result = await writeEntityPatchData(payload?.patch, env, payload?.actor || {});
          const changedArrays = Object.keys(payload?.patch?.arrays || {});
          const dashboardChanged = changedArrays.some((name) => ["sales", "expenses", "stock", "productionOrders"].includes(name));
          if (NOTION_SYNC_ENABLED && env.NOTION_TOKEN && (payload?.patch?.arrays?.productionOrders || dashboardChanged)) {
            ctx.waitUntil(syncNotionOperations(env));
          }
          return json({ updatedAt: result.cursor, applied: result.applied });
        } catch (error) {
          logWorkerEvent("error", "state_patch_failed", { message: error?.message || "Sync write failed" });
          return json({ error: error?.message || "Sync write failed" }, 500);
        }
      }
      return json({ error: "Method not allowed" }, 405);
    }

    if (url.pathname === "/api/sync") {
      if (request.method === "GET") {
        try {
          return await readSyncChanges(request, env, redactStaff, hidePurchases, staffSections, expenseOwner);
        } catch (error) {
          const message = error?.message || "Cloud read failed";
          const dailyReadLimitReached = message.includes("exceeded D1's free tier daily row read limit");
          logWorkerEvent("error", "sync_read_failed", { message });
          return json({
            error: dailyReadLimitReached
              ? "Cloud database daily read limit reached"
              : "Cloud read failed",
            code: dailyReadLimitReached ? "D1_DAILY_READ_LIMIT" : "SYNC_READ_FAILED",
          }, dailyReadLimitReached ? 503 : 500);
        }
      }
      if (request.method === "POST") return writeSyncChanges(request, env, staff);
      return json({ error: "Method not allowed" }, 405);
    }

    if (url.pathname === "/api/health") {
      return json(await readHealth(env));
    }

    if (url.pathname === "/api/stock-photo") {
      const photoWrite = staffSections ? staffCanWriteSection(staff, "stock")
        : ["admin", "production", "cashier", "cashier_expense", "accountant"].includes(staff?.role);
      if (staff && !["GET", "HEAD"].includes(request.method) && !photoWrite) {
        return json({ error: "Staff permission does not allow photo changes" }, 403);
      }
      if (staffSections && ["GET", "HEAD"].includes(request.method) && !["stock", "productionOrders", "sales"].some((section) => staffSections.has(section))) {
        return json({ error: "Staff permission does not allow photo access" }, 403);
      }
      try {
        return await stockPhotoResponse(request, env);
      } catch (error) {
        logWorkerEvent("error", "stock_photo_failed", { message: error?.message || "Stock photo operation failed" });
        return json({ error: error?.message || "Stock photo operation failed" }, 500);
      }
    }

    if (url.pathname === "/api/notion/sync") {
      if (staff && staff.role !== "admin") return json({ error: "Admin required" }, 403);
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      if (!NOTION_SYNC_ENABLED) return json({ ok: false, disabled: true, error: "Notion sync is disabled" }, 503);
      try {
        return json(await syncNotionOperations(env));
      } catch (error) {
        logWorkerEvent("error", "notion_production_sync_failed", { message: error?.message || "Notion sync failed" });
        return json({ ok: false, error: error?.message || "Notion sync failed" }, 500);
      }
    }

    let response = await env.ASSETS.fetch(request);
    if (staffSessionAuth && request.method === "GET" && response.ok &&
        ["/", "/index.html"].includes(url.pathname)) {
      response = new HTMLRewriter().on("head", {
        element(head) {
          head.append('<meta name="b3-staff-auth" content="true">', { html: true });
          if (env.STAFF_USERNAME_LOGIN === "true") head.append('<meta name="b3-staff-username" content="true">', { html: true });
          if (env.DURABLE_VOUCHER_QUEUE === "true") {
            head.append('<meta name="b3-voucher-queue" content="true">', { html: true });
          }
          if (env.LIVE_DEVICE_QUEUE_COMPAT === "true") head.append('<meta name="b3-live-device-queues" content="true">', { html: true });
          if (env.STAFF_EXPENSE_OWNERSHIP === "true") head.append('<meta name="b3-staff-expense-ownership" content="true">', { html: true });
          if (env.PAGE_DATA_LOADING === "true") {
            head.append('<meta name="b3-page-data" content="true">', { html: true });
          }
        },
      }).transform(response);
    }
    const headers = securityHeaders(response.headers);
    headers.set("Cache-Control", url.pathname.match(/\.(png|jpg|jpeg|webp)$/i) ? "public, max-age=86400" : "no-cache");
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  },
  async scheduled(_controller, env, ctx) {
    if (!NOTION_SYNC_ENABLED) return;
    ctx.waitUntil(syncNotionOperations(env));
  },
};
