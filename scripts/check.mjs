// Walks the whole prototype in Chromium: screenshots every screen at artboard
// scale 2 into screenshots/, and checks the flows, guards and key positions.
// First time only: npx playwright install chromium --only-shell
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { createServer } from "vite";

const server = await createServer({ server: { port: 5199 }, logLevel: "warn" });
await server.listen();
const base = server.resolvedUrls.local[0];
const browser = await chromium.launch();
mkdirSync("screenshots", { recursive: true });

const problems = [];
// 528×834 leaves the 12px margin around a 504×810 (2×) artboard.
async function open(path = "", options = {}) {
  const context = await browser.newContext({ viewport: { width: 528, height: 834 }, ...options });
  const page = await context.newPage();
  page.on("console", (m) => ["warning", "error"].includes(m.type()) && problems.push(m.text()));
  page.on("pageerror", (e) => problems.push(String(e)));
  page.on("requestfailed", (r) => problems.push(`failed: ${r.url()}`));
  await page.goto(base + path);
  return page;
}
const route = (page) => new URL(page.url()).hash.slice(1) || "/";
const at = (page, path) => page.waitForURL((u) => u.hash === `#${path}`, { timeout: 4000 });
const settle = async (page) => {
  await page.waitForTimeout(50); // let React commit the navigation
  await page.waitForFunction(() => document.querySelectorAll(".layer").length === 1);
};
const storage = (page) =>
  page.evaluate(() => ({
    pending: JSON.parse(sessionStorage.getItem("sfsu2fa.pending")),
    session: JSON.parse(localStorage.getItem("sfsu2fa.session")),
    all: JSON.stringify({ ...sessionStorage, ...localStorage }),
  }));
const tap = (page, name) => page.locator(".layer:not([inert])").getByRole("button", { name, exact: true }).click();
async function shot(page, name) {
  await settle(page);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);
  await page.locator(".phone").screenshot({ path: `screenshots/${name}.png` });
}
async function login(page) {
  await page.getByPlaceholder("SF State email").fill("student@sfsu.edu");
  await page.getByPlaceholder("Password").fill("hunter22");
  await tap(page, "Log in");
  await at(page, "/verify");
  await settle(page);
}
const errors = (page) => page.locator(".field-error").allTextContents();
/** Artboard-space box of an element must match. */
async function box(page, selector, expected) {
  const actual = await page.locator(selector).first().evaluate((el) => {
    const p = document.querySelector(".phone").getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return [r.x - p.x, r.y - p.y, r.width, r.height].map((n) => Math.round(n * 50) / 100);
  });
  assert.deepEqual(actual, expected, selector);
}
async function step(name, run) {
  await run();
  console.log(`✓ ${name}`);
}

try {
  await step("guards: deep links in a fresh browser land on login", async () => {
    for (const path of ["/apps", "/apps/zoom", "/verify", "/verify/code", "/denied", "/protect", "/recover", "/security", "/security/codes", "/success", "/nope"]) {
      const page = await open(`#${path}`);
      await at(page, "/");
      await page.context().close();
    }
  });

  await step("login: needs both fields, Enter submits, password never stored", async () => {
    const page = await open();
    await shot(page, "01 Login");
    await tap(page, "Log in");
    assert.deepEqual(await errors(page), ["Enter your SF State email", "Enter your password"]);
    await shot(page, "01 Login (errors)");
    await page.getByPlaceholder("SF State email").fill("not-an-email");
    await tap(page, "Log in");
    assert.deepEqual(await errors(page), ["Enter your password"]);
    assert.equal(route(page), "/");
    await page.getByPlaceholder("SF State email").fill("student@sfsu.edu");
    await page.getByPlaceholder("Password").fill("hunter22");
    assert.deepEqual(await errors(page), []);
    await shot(page, "02 Login (filled)");
    await page.keyboard.press("Enter");
    await at(page, "/verify");
    const s = await storage(page);
    assert.equal(s.pending.email, "student@sfsu.edu");
    assert.ok(!s.all.includes("hunter22"));
    await page.context().close();
  });

  await step("verify: more options, FAQ, deny → was this you?", async () => {
    const page = await open();
    await login(page);
    await shot(page, "03 MFA options (collapsed)");
    await box(page, ".row-large", [9, 96, 233, 46]);
    await box(page, ".toggle", [111, 204, 30, 30]);
    assert.equal(await page.getByRole("button", { name: "Email code" }).count(), 0);
    await tap(page, "More options");
    await shot(page, "03 MFA options (expanded)");
    await box(page, ".row-small", [9, 242, 233, 30]);
    await tap(page, "More options");
    await page.waitForTimeout(350);
    assert.ok(!(await page.locator(".row-small").first().isVisible()));
    await tap(page, "More options");
    for (const close of [() => tap(page, "Close"), () => page.mouse.click(60, 800)]) {
      await tap(page, "Info and FAQ");
      await shot(page, "03 MFA Information Pop-Out Modal");
      await box(page, ".faq-card", [21, 67, 217, 289]);
      await close();
      await page.waitForTimeout(350);
      assert.ok(!(await page.locator(".faq-card").isVisible()));
      assert.ok(!(await page.locator(".row-small").first().isVisible()));
    }
    await tap(page, /^Push notification/);
    await page.locator(".enter-slide").waitFor({ timeout: 1000 });
    await at(page, "/verify/push");
    await shot(page, "04a Push Notification");
    await box(page, ".approve", [144, 268, 76, 94]);
    await tap(page, "Deny");
    await at(page, "/denied");
    await shot(page, "05a MFA denied");
    await page.waitForTimeout(2200); // it must wait for an answer
    assert.equal(route(page), "/denied");
    await tap(page, "Yes, try another method");
    await at(page, "/verify");
    assert.ok((await storage(page)).pending);
    await page.reload();
    assert.equal(route(page), "/verify");
    await tap(page, /^Push notification/);
    await tap(page, "Deny");
    await tap(page, "No, it wasn’t me");
    await at(page, "/protect");
    await shot(page, "05c Protect your account");
    await tap(page, "‹ Back");
    await at(page, "/denied");
    await tap(page, "No, it wasn’t me");
    await tap(page, "Back to sign in");
    await at(page, "/");
    assert.equal((await storage(page)).all, "{}");
    await page.context().close();
  });

  await step("happy path: push → approve → success → apps → each app → back", async () => {
    const page = await open();
    await login(page);
    await tap(page, /^Push notification/);
    await settle(page);
    await tap(page, "Approve");
    await page.locator(".enter-slide").waitFor({ timeout: 1000 });
    const started = Date.now();
    await shot(page, "05b MFA success");
    await at(page, "/apps");
    const waited = Date.now() - started;
    assert.ok(waited > 1300 && waited < 2000, `success lasted ${waited} ms`);
    const { session, pending } = await storage(page);
    assert.equal(pending, null);
    assert.equal(session.method, "push");
    assert.equal(session.expiresAt - session.verifiedAt, 8 * 3600e3);
    await shot(page, "06 App menu");
    const apps = {
      Canvas: "canvas",
      "Outlook email": "outlook",
      "SF State Gateway": "gateway",
      "Student Center": "student-center",
      Zoom: "zoom",
      Library: "library",
    };
    for (const [name, slug] of Object.entries(apps)) {
      await tap(page, name);
      await at(page, `/apps/${slug}`);
      await shot(page, `07 ${name}`);
      await box(page, ".status-pill", [26, 172, 200, 26]);
      await tap(page, "‹ Apps");
      await at(page, "/apps");
      await settle(page);
    }
    await page.reload();
    assert.equal(route(page), "/apps");
    for (const path of ["/", "/verify", "/verify/push", "/denied"]) {
      await page.goto(`${base}#${path}`);
      await at(page, "/apps");
    }
    await settle(page);

    // Expired session
    await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem("sfsu2fa.session"));
      localStorage.setItem("sfsu2fa.session", JSON.stringify({ ...s, expiresAt: Date.now() - 1 }));
    });
    await page.reload();
    await at(page, "/");
    assert.equal((await storage(page)).session, null);
    await page.context().close();
  });

  const others = [
    ["Text message (SMS)", "sms", "04b Text message (SMS)"],
    ["Authenticator app code", "authenticator", "04c Enter code"],
    ["Email code", "email"],
    ["Backup code", "backup"],
    ["Security key", "security-key", "04d Security key"],
  ];
  for (const [label, method, name] of others) {
    await step(`${label} → success, then ?reset`, async () => {
      const page = await open();
      await login(page);
      if (method !== "sms") await tap(page, "More options");
      await tap(page, label);
      await at(page, method === "sms" ? "/verify/sms" : method === "security-key" ? "/verify/key" : "/verify/code");
      if (name) await shot(page, name);
      if (method === "sms") {
        await tap(page, "Submit");
        assert.deepEqual(await errors(page), ["Enter a 10-digit phone number"]);
        await page.getByLabel("Phone number").fill("(415) 555-0100");
        await tap(page, "Submit");
        await at(page, "/verify/code");
      }
      await settle(page);
      if (method !== "security-key") {
        await page.getByLabel("6-digit code").fill("123");
        await tap(page, "Submit");
        assert.deepEqual(await errors(page), ["Enter all 6 digits"]);
        if (method === "email") await shot(page, "04c Enter code (error)");
        await page.getByLabel("6-digit code").fill("");
        await page.getByLabel("6-digit code").pressSequentially("12345678");
        assert.equal(await page.getByLabel("6-digit code").inputValue(), "123456");
      }
      await tap(page, "Submit");
      await at(page, "/success");
      await settle(page);
      await page.locator(".success").click();
      await at(page, "/apps");
      assert.equal((await storage(page)).session.method, method);
      await page.goto(`${base}?reset`);
      await at(page, "/");
      assert.equal((await storage(page)).all, "{}");
      await page.context().close();
    });
  }

  await step("back: every screen returns to the one before it", async () => {
    const page = await open();
    const back = async (to) => {
      await settle(page);
      await tap(page, "‹ Back");
      await at(page, to);
      await settle(page);
    };
    await login(page);
    await back("/");
    assert.equal(await page.getByRole("button", { name: "‹ Back" }).count(), 0);
    await login(page);
    await tap(page, /^Push notification/);
    await back("/verify");
    await tap(page, /^Push notification/);
    await tap(page, "Deny");
    await at(page, "/denied");
    await back("/verify/push");
    await tap(page, "Approve");
    await at(page, "/success");
    await back("/verify/push");
    await page.waitForTimeout(2200); // the result screens' timers must be cancelled
    assert.equal(route(page), "/verify/push");
    assert.equal((await storage(page)).session, null);
    await back("/verify");
    await tap(page, "Text message (SMS)");
    await back("/verify");
    await tap(page, "Text message (SMS)");
    await at(page, "/verify/sms");
    await settle(page);
    await page.getByLabel("Phone number").fill("4155550100");
    await tap(page, "Submit");
    await at(page, "/verify/code");
    await back("/verify/sms");
    await back("/verify");
    for (const [label, path] of [["Email code", "/verify/code"], ["Security key", "/verify/key"]]) {
      await tap(page, "More options");
      await tap(page, label);
      await at(page, path);
      await back("/verify");
      await tap(page, "More options");
      await tap(page, label);
      await at(page, path);
      await settle(page);
      const fillCode = async () => {
        if (path === "/verify/code") await page.getByLabel("6-digit code").fill("123456");
      };
      await fillCode();
      await tap(page, "Submit");
      await at(page, "/success");
      await back(path);
      await fillCode();
      await tap(page, "Submit");
      await at(page, "/apps");
      await back("/verify");
      assert.equal((await storage(page)).session, null);
    }
    await page.context().close();
  });

  await step("security, log out, default method and account recovery", async () => {
    const page = await open();
    const go = async (name, to) => {
      await tap(page, name);
      await at(page, to);
      await settle(page);
    };
    const signIn = async () => {
      await login(page);
      await page.locator(".row-large").first().click();
      await settle(page);
    };
    await signIn();
    await go("Approve", "/success");
    await at(page, "/apps");
    await settle(page);
    await go("Security", "/security");
    await shot(page, "08 Security");
    assert.ok(await page.getByText("student@sfsu.edu").isVisible());
    await go(/^Default method/, "/security/method");
    await page.getByRole("radio", { name: "Authenticator app code" }).check();
    await shot(page, "08 Default method");
    await go("‹ Back", "/security");
    assert.ok(await page.getByRole("button", { name: "Default method Authenticator" }).isVisible());
    await go(/^Backup codes/, "/security/codes");
    const before = await page.locator(".code").allTextContents();
    await shot(page, "08 Backup codes");
    await tap(page, "Get new codes");
    await page.getByText("Your new codes are ready").waitFor();
    const codes = await page.locator(".code").allTextContents();
    assert.equal(codes.length, 6);
    assert.notDeepEqual(codes, before);
    await page.reload();
    assert.deepEqual(await page.locator(".code").allTextContents(), codes);
    await go("‹ Back", "/security");
    await go("Log out", "/");
    assert.equal((await storage(page)).session, null);
    await page.goBack();
    await at(page, "/");

    // The default survives logging out and comes first.
    await login(page);
    assert.match(await page.locator(".row-large").first().innerText(), /Authenticator app code\s+Your default/);
    await shot(page, "03 MFA options (changed default)");
    await tap(page, "More options");
    await go("Can’t use any of these?", "/recover");
    await shot(page, "03b Account recovery");
    await go("Use a backup code", "/verify/code");
    await go("‹ Back", "/recover");
    await go("‹ Back", "/verify");
    await tap(page, "More options");
    await go("Can’t use any of these?", "/recover");
    await go("Use a backup code", "/verify/code");
    await page.getByLabel("6-digit code").fill(codes[0].replace(" ", ""));
    await tap(page, "Submit");
    await at(page, "/apps");
    await settle(page);
    await go("Security", "/security");
    assert.ok(await page.getByRole("button", { name: "Backup codes 5 left" }).isVisible());
    await page.goto(`${base}?reset`);
    await at(page, "/");
    assert.equal((await storage(page)).all, "{}");
    await page.context().close();
  });

  await step("reduced motion: no transition durations", async () => {
    const page = await open("", { reducedMotion: "reduce" });
    await login(page);
    assert.equal(await page.locator(".more-rows").evaluate((el) => getComputedStyle(el).transitionDuration), "0s, 0s, 0s");
    await page.context().close();
  });

  assert.deepEqual(problems, [], "console warnings or errors");
  console.log("✓ no console warnings or errors");
} finally {
  await browser.close();
  await server.close();
}
