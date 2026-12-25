import { derivePasswordBytes } from "../assets/vendor/noble-pbkdf2.mjs";
import { normalizeStaffUsername, staffUsername, usernamePattern } from "../assets/staff-access.mjs";

const cookieName = "__Host-b3-session";
const sessionSeconds = 7 * 24 * 60 * 60;
const attemptWindow = 15 * 60;
const encoder = new TextEncoder();
const credentialFields = ["password", "passwordHash", "passwordSalt", "passwordIterations"];

function hex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function digest(value) {
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(value))));
}

async function credentialVersion(staff) {
  const credentials = credentialFields.map((key) => staff[key] ?? null);
  if (Array.isArray(staff.pageAccess)) credentials.push(staff.role, [...staff.pageAccess].sort());
  return digest(JSON.stringify(credentials));
}

export function publicStaff(staff) {
  if (!staff) return null;
  const { password, passwordHash, passwordSalt, passwordIterations, ...profile } = staff;
  return { ...profile, passwordConfigured: Boolean(passwordHash || password) };
}

function equal(left, right) {
  let mismatch = left.length ^ right.length;
  for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
    mismatch |= (left.charCodeAt(index) || 0) ^ (right.charCodeAt(index) || 0);
  }
  return mismatch === 0;
}

async function verifyStaffPassword(staff, password) {
  if (!staff || !password || password.length > 1024) return false;
  if (!staff.passwordHash) return Boolean(staff.password) && equal(staff.password, password);
  const iterations = Number(staff.passwordIterations || 210000);
  if (!Number.isInteger(iterations) || iterations < 10000 || iterations > 500000) return false;
  try {
    const salt = Uint8Array.from(atob(staff.passwordSalt), (character) => character.charCodeAt(0));
    const hash = await derivePasswordBytes(encoder.encode(password), salt, iterations);
    return equal(btoa(String.fromCharCode(...hash)), staff.passwordHash);
  } catch {
    return false;
  }
}

export async function readStaff(db, id) {
  const row = await db.prepare("SELECT data FROM app_entities WHERE section = 'staff' AND entity_key = ? AND deleted = 0")
    .bind(id).first();
  const staff = row ? JSON.parse(row.data) : null;
  return staff && staff.id === id && !staff.removed ? staff : null;
}

export async function readStaffDirectory(db) {
  const rows = await db.prepare("SELECT data, updated_at, deleted FROM app_entities WHERE section = 'staff' ORDER BY sort_order").all();
  return {
    staff: (rows.results || []).filter((row) => !row.deleted).map((row) => JSON.parse(row.data))
      .filter((item) => item?.id && item.name && !item.removed),
    version: (rows.results || []).reduce((version, row) => Math.max(version, Number(row.updated_at || 0)), 0),
  };
}

function sessionToken(request) {
  const token = request.headers.get("Cookie")?.match(/(?:^|;\s*)__Host-b3-session=([0-9a-f]{64})(?:;|$)/)?.[1];
  return token || "";
}

function sessionCookie(token, seconds) {
  return `${cookieName}=${token}; Path=/; Max-Age=${seconds}; Secure; HttpOnly; SameSite=Lax`;
}

export async function authenticatedStaff(request, db) {
  const token = sessionToken(request);
  if (!token) return null;
  const now = Math.floor(Date.now() / 1000);
  const session = await db.prepare("SELECT staff_id, credential_version FROM staff_sessions WHERE token_hash = ? AND expires_at > ?")
    .bind(await digest(token), now).first();
  if (!session) return null;
  const staff = await readStaff(db, session.staff_id);
  if (!staff || await credentialVersion(staff) !== session.credential_version) return null;
  return staff;
}

function authJson(data, status = 200, cookie = "") {
  const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  if (cookie) headers["Set-Cookie"] = cookie;
  return Response.json(data, { status, headers });
}

export function sameOriginMutation(request) {
  const origin = request.headers.get("Origin");
  return origin === new URL(request.url).origin;
}

async function takeAttempt(db, key, period) {
  const row = await db.prepare(
    "INSERT INTO staff_login_attempts (bucket, period, attempts) VALUES (?, ?, 1) ON CONFLICT(bucket, period) DO UPDATE SET attempts = attempts + 1 RETURNING attempts"
  ).bind(key, period).first();
  return row.attempts;
}

export async function staffAuthResponse(request, env) {
  const path = new URL(request.url).pathname;
  const db = env.DB;
  if (request.method === "GET" && path === "/api/auth/staff") {
    if (env.STAFF_USERNAME_LOGIN === "true") {
      const account = await authenticatedStaff(request, db);
      if (account?.role !== "admin") return authJson({ error: "Admin required" }, 403);
      const { staff } = await readStaffDirectory(db);
      return authJson({ staff: staff.map((item) => ({ ...publicStaff(item), username: staffUsername(item) })) });
    }
    const rows = await db.prepare("SELECT data FROM app_entities WHERE section = 'staff' AND deleted = 0 ORDER BY sort_order").all();
    const staff = (rows.results || []).map(({ data }) => JSON.parse(data))
      .filter((item) => item.id && item.name && !item.removed)
      .map((item) => ({ id: item.id, name: item.name, role: item.role }));
    return authJson({ staff });
  }
  if (request.method === "GET" && path === "/api/auth/session") {
    const staff = await authenticatedStaff(request, db);
    return staff ? authJson({ staff: publicStaff(staff) }) : authJson({ error: "Sign in required" }, 401);
  }
  if (request.method !== "POST" || !sameOriginMutation(request)) return authJson({ error: "Forbidden" }, 403);
  if (path === "/api/auth/logout") {
    const token = sessionToken(request);
    if (token) await db.prepare("DELETE FROM staff_sessions WHERE token_hash = ?").bind(await digest(token)).run();
    return authJson({ ok: true }, 200, sessionCookie("", 0));
  }
  if (path !== "/api/auth/login") return authJson({ error: "Not found" }, 404);
  if (!(request.headers.get("Content-Type") || "").startsWith("application/json")) {
    return authJson({ error: "Expected JSON" }, 415);
  }
  const text = await request.text();
  if (text.length > 4096) return authJson({ error: "Request is too large" }, 413);
  const login = await Promise.resolve().then(() => JSON.parse(text)).catch(() => null);
  const usernameLogin = env.STAFF_USERNAME_LOGIN === "true";
  const username = normalizeStaffUsername(login?.username);
  if ((usernameLogin ? !usernamePattern.test(username) : typeof login?.id !== "string" || login.id.length > 128) ||
      typeof login?.password !== "string" || login.password.length > 1024) {
    return authJson({ error: "Invalid staff login" }, 400);
  }
  const now = Math.floor(Date.now() / 1000);
  const period = Math.floor(now / attemptWindow);
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  if (await takeAttempt(db, `ip:${await digest(ip)}`, period) > 30) return authJson({ error: "Too many attempts. Try again later." }, 429);
  let staff;
  if (usernameLogin) {
    const directory = await readStaffDirectory(db);
    const matches = directory.staff.filter((item) => staffUsername(item) === username);
    if (matches.length === 1) [staff] = matches;
  } else {
    staff = await readStaff(db, login.id);
  }
  if (staff && await takeAttempt(db, `staff:${await digest(staff.id)}`, period) > 10) {
    return authJson({ error: "Too many attempts. Try again later." }, 429);
  }
  if (!await verifyStaffPassword(staff, login.password)) {
    return authJson({ error: "Invalid staff login. Ask your admin if you have no password." }, 401);
  }

  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  const previousToken = sessionToken(request);
  const statements = [
    db.prepare("DELETE FROM staff_sessions WHERE expires_at <= ?").bind(now),
    db.prepare("DELETE FROM staff_login_attempts WHERE period < ?").bind(period - 1),
    db.prepare("DELETE FROM staff_login_attempts WHERE bucket = ? AND period = ?").bind(`staff:${await digest(staff.id)}`, period),
    db.prepare("INSERT INTO staff_sessions (token_hash, staff_id, credential_version, expires_at) VALUES (?, ?, ?, ?)")
      .bind(await digest(token), staff.id, await credentialVersion(staff), now + sessionSeconds),
  ];
  if (previousToken) statements.push(db.prepare("DELETE FROM staff_sessions WHERE token_hash = ?").bind(await digest(previousToken)));
  await db.batch(statements);
  return authJson({ staff: publicStaff(staff) }, 200, sessionCookie(token, sessionSeconds));
}
