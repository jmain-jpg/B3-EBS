import assert from "node:assert/strict";
import { pbkdf2Sync } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";
import worker from "../cloudflare/worker.js";

const read = (name) => readFile(new URL(`../${name}`, import.meta.url), "utf8");

test("cloud build excludes the private recovery snapshot", async () => {
  const build = await read("cloudflare/build.mjs");
  assert.doesNotMatch(build, /cp\([^\n]*recovery-state\.json/);
  assert.match(build, /business data and recovery snapshots excluded/);
});

test("local server requires Basic auth and serializes state writes", async () => {
  const server = await read("b3_server.py");
  assert.match(server, /PASSWORD_FILE = DATA_DIR \/ "local-server-password\.txt"/);
  assert.match(server, /hmac\.compare_digest\(username, "b3"\)/);
  assert.match(server, /WWW-Authenticate/);
  assert.match(server, /STATE_LOCK = threading\.RLock\(\)/);
  assert.match(server, /with STATE_LOCK:/);
  assert.match(server, /MAX_JSON_BYTES = 8 \* 1024 \* 1024/);
  assert.match(server, /self\.path == "\/api\/health"/);
});

test("cloud mutations reject oversized or non-JSON requests", async () => {
  const worker = await read("cloudflare/worker.js");
  assert.match(worker, /MAX_JSON_REQUEST_BYTES = 8 \* 1024 \* 1024/);
  assert.match(worker, /Content-Type must be application\/json/);
  assert.match(worker, /Request body is too large/);
});

test("cloud worker redirects plaintext traffic before auth and secures every response", async () => {
  const worker = await read("cloudflare/worker.js");
  assert.match(worker, /function redirectToHttps\(request\)/);
  assert.match(worker, /status: 308/);
  assert.match(worker, /const httpsRedirect = redirectToHttps\(request\);[\s\S]*?if \(httpsRedirect\) return httpsRedirect;[\s\S]*?if \(!isAuthorized/);
  assert.match(worker, /function unauthorized\(\)[\s\S]*?headers: securityHeaders/);
  assert.match(worker, /function json\(payload, status = 200\)[\s\S]*?headers: securityHeaders/);
  assert.match(worker, /Cross-Origin-Opener-Policy/);
  assert.match(worker, /Cross-Origin-Resource-Policy/);
  assert.match(worker, /upgrade-insecure-requests/);
});

test("staff passwords use salted PBKDF2 hashes with legacy migration", async () => {
  const app = await read("app.js");
  assert.match(app, /STAFF_PASSWORD_ITERATIONS = 210000/);
  assert.match(app, /name: "PBKDF2", hash: "SHA-256"/);
  assert.match(app, /crypto\.getRandomValues\(new Uint8Array\(16\)\)/);
  assert.match(app, /delete staff\.password/);
  assert.match(app, /migrateLegacyPassword/);
  assert.doesNotMatch(app, /staff\.password !== els\.loginPassword\.value/);
});

test("staging uses a browser session without challenging for HTTP Basic auth", async () => {
  const origin = "https://staging.example.test";
  const password = "example-staging-password";
  const env = {
    APP_PASSWORD: password,
    BROWSER_SESSION_AUTH: "true",
    ASSETS: { fetch: () => new Response("protected app") },
  };
  const request = (path, options) => worker.fetch(new Request(origin + path, options), env);
  const signIn = (value, requestOrigin = origin) => request("/staging-sign-in", {
    method: "POST",
    body: new URLSearchParams({ password: value }),
    headers: { Origin: requestOrigin },
  });

  const opening = await request("/index.html");
  assert.equal(opening.status, 303);
  assert.equal(opening.headers.get("Location"), "/staging-sign-in");
  const unauthorized = await request("/api/health");
  assert.equal(unauthorized.status, 401);
  assert.equal(unauthorized.headers.has("WWW-Authenticate"), false);
  assert.equal((await signIn(password, "https://other.example.test")).status, 403);
  assert.equal((await signIn("incorrect")).status, 401);

  const authenticated = await signIn(password);
  assert.equal(authenticated.status, 303);
  const setCookie = authenticated.headers.get("Set-Cookie");
  assert.match(setCookie, /Max-Age=2592000; HttpOnly; Secure; SameSite=Lax/);
  const cookie = setCookie.split(";")[0];
  assert.equal(await (await request("/index.html", { headers: { Cookie: cookie } })).text(), "protected app");
  assert.equal((await request("/api/health", { headers: { Cookie: cookie.replace(/\.[^.]+$/, ".tampered") } })).status, 401);
  assert.equal((await request("/api/state", {
    method: "POST",
    headers: { Cookie: cookie, Origin: "https://other.example.test" },
  })).status, 401);
  const basic = `Basic ${Buffer.from(`b3:${password}`).toString("base64")}`;
  assert.equal((await request("/index.html", { headers: { Authorization: basic } })).status, 200);
  assert.equal((await worker.fetch(new Request(origin), { ...env, BROWSER_SESSION_AUTH: undefined })).headers.has("WWW-Authenticate"), true);
});

test("LAN browsers without SubtleCrypto verify existing staff hashes and reject the wrong password", async () => {
  const app = await read("app.js");
  const vendorUrl = new URL("../assets/vendor/noble-pbkdf2.mjs?v=2.5.0", import.meta.url);
  const helpers = app.slice(app.indexOf("function bytesToBase64("), app.indexOf("async function setStaffPassword("))
    .replace("./assets/vendor/noble-pbkdf2.mjs?v=2.5.0", vendorUrl.href);
  const verifier = app.match(/^async function verifyStaffPassword\([\s\S]*?^}/m)[0];
  const verify = new Function("globalThis", `const STAFF_PASSWORD_ITERATIONS = 210000;\n${helpers}\n${verifier}\nreturn verifyStaffPassword;`)({
    crypto: {},
  });
  const salt = Buffer.from("00112233445566778899aabbccddeeff", "hex");
  const password = "စမ်း-test-LAN";
  const staff = {
    passwordSalt: salt.toString("base64"),
    passwordIterations: 210000,
    passwordHash: pbkdf2Sync(password, salt, 210000, 32, "sha256").toString("base64"),
  };
  assert.equal(await verify(staff, password), true);
  assert.equal(await verify(staff, "incorrect"), false);
});

test("login cannot race the initial cloud sync or change staff during async verification", async () => {
  const app = await read("app.js");
  assert.match(app, /sharedSyncInitialSettled = !location\.protocol\.startsWith\("http"\)/);
  assert.match(app, /if \(location\.protocol\.startsWith\("http"\) && !sharedSyncInitialSettled\)/);
  assert.match(app, /const selectedStaffId = els\.loginStaff\.value/);
  assert.match(app, /state\.currentStaffId = selectedStaffId/);
});

test("staff sync keeps the selected account and entered password while refreshing the account list", async () => {
  const app = await read("app.js");
  const source = app.match(/^function renderLogin\([\s\S]*?^}/m)[0];
  const admin = { id: "admin", name: "Admin", role: "admin" };
  const production = { id: "production", name: "Production", role: "production" };
  let staff = [admin, production];
  let repopulated = 0;
  const select = {
    value: "production",
    options: [{ value: "admin", text: "Admin (Admin)" }, { value: "production", text: "Production (Production)" }],
  };
  const els = { loginStaff: select, loginPassword: { value: "entered" }, loginStatus: {}, loginScreen: {} };
  const context = vm.createContext({
    els,
    activeStaff: () => staff,
    currentStaff: () => null,
    roleLabels: { admin: "Admin", production: "Production" },
    document: { body: { classList: { toggle() {} } } },
    populateSelect: (field, options) => {
      repopulated += 1;
      field.options = Array.from(options, ({ value, label }) => ({ value, text: label }));
      field.value = field.options[0]?.value || "";
    },
  });
  vm.runInContext(source, context);
  context.renderLogin();
  assert.equal(repopulated, 0);
  staff = [{ ...admin, name: "Admin Team" }, production];
  context.renderLogin();
  assert.equal(select.value, "production");
  assert.equal(els.loginPassword.value, "entered");
  staff = [admin];
  context.renderLogin();
  assert.equal(select.value, "");
  assert.equal(els.loginPassword.value, "");
});

test("a password verifier failure is distinguishable from a wrong password", async () => {
  const app = await read("app.js");
  const source = app.match(/^async function verifyStaffPassword\([\s\S]*?^}/m)[0];
  const context = vm.createContext({
    base64ToBytes: () => new Uint8Array(16),
    deriveStaffPassword: async () => { throw new Error("Verifier unavailable"); },
  });
  vm.runInContext(source, context);
  await assert.rejects(
    context.verifyStaffPassword({ passwordHash: "test-hash", passwordIterations: 210000 }, "entered"),
    /Verifier unavailable/,
  );
  assert.equal(await context.verifyStaffPassword(null, "entered"), false);
});
