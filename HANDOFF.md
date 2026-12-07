# SFSU 2FA — Claude Code handoff

**Read this whole file first, then `SCREENS.md`.** Together they are the complete spec.

## What to build

A working, clickable, hi-fi **web prototype** of the "SFSU 2FA" mobile app. It must match the Figma design exactly. The app is one place for SF State students to sign in with two-factor authentication (2FA) and reach their connected SFSU apps (Canvas, Outlook, Gateway, Student Center, Zoom, Library).

- **No database, no backend, no deployment.** Everything runs in the browser with `npm run dev`.
- Real inputs and real navigation. Login state is simulated in browser storage (see **Auth simulation**).
- **Follow the design. Do not change anything:**
  - no new screens, buttons, copy, colors, error states or "improvements";
  - no back buttons other than the ones listed;
  - where the design is quirky, keep the quirk (see **Kept on purpose**).
- Source of truth: Figma file `w0dlpVr2NrtAApY2WNfAkH`, page "Page 1". It was snapshotted on 2026-12-07 into `SCREENS.md`.

## Tech stack (keep it small)

- Vite + React + TypeScript.
- `react-router-dom` with **HashRouter**, so it works from `npm run dev` or a static build opened anywhere.
- Plain CSS (one `tokens.css` + per-screen CSS, or CSS modules). **No UI kits, no Tailwind component libraries.**
- Fonts, self-hosted via npm so no network is needed at runtime:
  - `@fontsource/inter` (400, 500, 600) for almost everything.
  - `@fontsource/inknut-antiqua` (400) only for the "?" on the help button.
  - `@fontsource/instrument-sans` (400) only for the "X" on the FAQ close button.
- Icons: inline SVG components. Exact paths are in `SCREENS.md`. **No icon libraries.**
- No animation library is needed; CSS transitions are enough.

## Layout approach (this is what guarantees "exactly like Figma")

Every Figma screen is a **252 × 405 px artboard**. `SCREENS.md` gives each element as `x, y, w, h` in those artboard pixels.

1. Build a `<Phone>` wrapper that renders a 252×405 artboard:
   - `position: relative; overflow: hidden; border-radius: 20px;`
   - `box-shadow: 0 10px 28px rgba(0,0,0,.14);`
   - Background per screen.
2. Scale the artboard to the viewport with `transform: scale(s)` and `transform-origin: top left`, inside a container sized `252*s × 405*s`:
   - `s = min(innerWidth / 252, innerHeight / 405)` minus a little margin, capped at 2.2.
   - Recompute on resize.
   - Center it on a page background of `#e5e5e5`.
3. Inside the artboard, **position elements absolutely using the numbers in `SCREENS.md`.**
   - Text boxes: `y` is the top of the text box. Use `line-height: normal` (Inter ≈ 1.21).
   - Centered text: a full-width box (`x 0, w 252`) with `text-align: center`.
4. Inputs are real `<input>` elements placed exactly where the Figma field text sits:
   - transparent background (the field shape is drawn behind them);
   - same font and color as the Figma text;
   - Figma's text becomes the `placeholder`.

## Design tokens

| Token | Value | Used for |
|---|---|---|
| purple | `#231161` | top bars, buttons, headings, row labels, icons |
| gold | `#c99700` | 3px accent under top bars, help button, avatar ring, request-card border, Gateway accents |
| white | `#ffffff` | screens, cards |
| login-bg | `#fdfdfd` | login screen background |
| tint | `#ece9f5` | input fields, icon tiles, search bar |
| field-stroke | `#d6d0ea` | input borders, avatar fill |
| card-stroke | `#e2ddf0` | card / row borders (1px) |
| panel | `#f4f2fa` | push-approval panel |
| ink | `#2b2945` | body titles on app screens, request details |
| muted | `#5b5577` | field text, captions, secondary text |
| chevron | `#8c85ad` | "›" on rows |
| green-text | `#1c8033` | "Signed in…" status, positive values |
| green-pill | `#e0f5e3` | status pill background |
| approve | `#2ed445` | approve circle and pill |
| deny | `#da7474` | deny circle and pill |
| denied-bg | `#cf8686` | Denied screen |
| success-bg | `#6acb77` | Success screen |

Shadows (Figma → CSS):

| Element | CSS |
|---|---|
| screen | `0 10px 28px rgba(0,0,0,.14)` |
| card / row | `0 2px 6px rgba(35,17,97,.08)` |
| primary button / submit pill | `0 4px 10px rgba(35,17,97,.28)` |
| avatar / app badge | `0 4px 10px rgba(35,17,97,.15)` |
| sign-in request card | `0 6px 16px rgba(35,17,97,.14)` |
| deny / approve buttons | `0 4px 10px rgba(0,0,0,.18)` |
| help "?" button | `0 2px 4px rgba(35,17,97,.20)` |
| more-options toggle | `0 2px 6px rgba(35,17,97,.12)` |
| FAQ card | `0 6px 16px rgba(0,0,0,.25)` |

Type: Inter.

| Figma style | CSS weight |
|---|---|
| R | 400 |
| M | 500 |
| SB | 600 |

Sizes are in `SCREENS.md`; use them as px in artboard space.

Every screen except Denied and Success has the same **top bar**:

- a `#231161` bar at `0,0 252×31`;
- a `#c99700` line at `0,31 252×3`;
- a title centered at y 8, Inter SB 13, white.

## Routes and flow

| Route | Figma frame | Notes |
|---|---|---|
| `/` | 01 Login + 02 Login (filled) | One screen. 01 is the empty state and 02 the filled state of the same form. |
| `/verify` | 03 MFA options (collapsed) and (expanded) | One screen with local `expanded` state. The FAQ is an overlay on this screen (frame "03 MFA Information Pop-Out Modal"). |
| `/verify/push` | 04a Push Notification | |
| `/verify/sms` | 04b Text message (SMS) | |
| `/verify/code` | 04c Enter code | |
| `/verify/key` | 04d Security key | |
| `/denied` | 05a MFA denied | |
| `/success` | 05b MFA success | |
| `/apps` | 06 App menu | |
| `/apps/canvas` | 07 Canvas | |
| `/apps/outlook` | 07 Outlook email | |
| `/apps/gateway` | 07 SF State Gateway | |
| `/apps/student-center` | 07 Student Center | |
| `/apps/zoom` | 07 Zoom | |
| `/apps/library` | 07 Library | |

Navigation, exactly as wired in the Figma prototype:

**Login (`/`)**
- **Log in** → `/verify`.

**Verify it's you (`/verify`)**
- Push notification → `/verify/push`.
- Text message (SMS) → `/verify/sms`.
- Authenticator app code → `/verify/code`.
- Email code → `/verify/code`.
- Backup code → `/verify/code`.
- Security key → `/verify/key`.
- **More options** toggle: expands and collapses the four extra rows, animated (see **Transitions**).
- **"?"** help button opens the FAQ overlay. **Close (X)** or a tap on the blurred backdrop closes it and leaves the list **collapsed**.

**Push approval (`/verify/push`)**
- **approve** → `/success`.
- **deny** → `/denied`.

**SMS (`/verify/sms`)**
- **submit** → `/verify/code`.

**Enter code (`/verify/code`)**
- **submit** → `/success`.

**Security key (`/verify/key`)**
- **submit** → `/success`.

**Denied (`/denied`)**
- Auto-navigates to `/verify` after **2 s**; a tap anywhere does it immediately.

**Success (`/success`)**
- Auto-navigates to `/apps` after **1.5 s**; a tap anywhere does it immediately.

**My SFSU apps (`/apps`)**
- Each row → its `/apps/<slug>`.

**App screens (`/apps/<slug>`)**
- **‹ Apps** (top-left, hit area `0,0 56×31`) → `/apps`.

Navigate with `replace: true` for the Denied and Success timers so the back button doesn't loop.

## Transitions

| Interaction | Transition |
|---|---|
| Default screen change | Crossfade ("dissolve"): 300 ms, ease-out. |
| Push notification row and the **approve** button | Slide ("push", new screen enters from the right): 300 ms, ease-out. |
| More options expand / collapse | 300 ms ease-out: rows 3–6 fade in and slide down 8px (reverse on collapse); the chevron cross-fades down ↔ up; the "More options" caption fades out when expanded. |
| FAQ open / close | Fade the backdrop and card in and out over 200 ms. |

Respect `prefers-reduced-motion` by cutting the durations to 0. This is invisible otherwise.

## Auth simulation (browser storage, no backend)

Use **sessionStorage + localStorage**, not cookies:

- There is no server, so nothing would ever read a cookie.
- Storage is simpler, survives reloads and is easy to inspect in DevTools.

Put all of it in one module, `src/auth.ts`, so it could be swapped for a real API later.

```ts
// sessionStorage — an in-progress login (password step done, 2FA not done)
const PENDING_KEY = "sfsu2fa.pending"; // { email: string, method?: Method, startedAt: number }

// localStorage — a verified session (2FA done)
const SESSION_KEY = "sfsu2fa.session"; // { email: string, method: Method, verifiedAt: number, expiresAt: number }

type Method = "push" | "sms" | "authenticator" | "email" | "security-key" | "backup";

export function startLogin(email: string): void;   // writes PENDING, clears any SESSION
export function getPending(): Pending | null;
export function setMethod(m: Method): void;        // updates PENDING.method when a method row is tapped
export function completeMfa(): Session;            // PENDING → SESSION, expiresAt = now + 8h, clears PENDING
export function getSession(): Session | null;      // null if missing or expired (expired → delete it)
export function resetAll(): void;                  // clears both keys
```

Rules:

- **Credentials:** Log in works when both fields are non-empty.
  - Any email and password are accepted; it's a prototype.
  - Never store the password, not even in state after submit.
  - The design has no error states, so don't add any.
- `startLogin` runs on **Log in**.
- `setMethod` runs when a method row is tapped. The code screen can be reached from authenticator, email or backup, so remember which one.
- `completeMfa` runs when `/success` mounts.
  - Denied keeps the pending login, so the student can pick another method.

Route guards (a small `<Guard>` component):

| Route | Guard |
|---|---|
| `/` | If a valid session exists → redirect to `/apps`. |
| `/verify*`, `/denied` | Need a pending login → otherwise `/`. If a valid session exists → `/apps`. |
| `/success` | Needs a pending login **or** a session (so the 1.5 s timer works after `completeMfa`). Otherwise `/`. |
| `/apps*` | Needs a valid session → otherwise `/`. |

Other session behavior:

- **Expiry:** sessions last 8 hours, then the student lands on login again.
- **Demo reset (no visible UI):** if the URL contains `?reset` (for example `http://localhost:5173/?reset`), call `resetAll()` on load and go to `/`.
  - The design has no log-out button, so this is how a presenter restarts the demo.
  - Put this in the README.

## Kept on purpose (do NOT "fix")

- The SMS screen's top bar says "Text message code", while its heading says "Enter your phone number:".
- Submitting the phone number goes to the **Enter code** screen.
- Denied says "Try another method" and returns to the options list. There is no account-security flow.
- Lowercase button labels: "deny", "approve", "submit".
- The push approval card always shows "Canvas · San Francisco, CA / Just now".
- The FAQ close button is a plain "X" in Instrument Sans, and the help glyph is "?" in Inknut Antiqua.
- There is no back button on the verify screens (browser back still works within the guard rules).
- App content is static sample data (courses, emails, dates). Hard-code it exactly as in `SCREENS.md`.
- Two labels are cut short with an ellipsis in Figma. Render the full text and let CSS truncate it:
  - "Enrollment appointment" in a box 89px wide → shows "Enrollment app…".
  - "The Design of Everyday Things" in a box 122px wide.
  - Use `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`.

## Not part of the app

The Figma page also has sticky notes and arrows that explain the flow. Don't render them. For context, they say:

- **Goal:** one 2FA app for every SFSU platform, instead of a different authenticator app for each.
- **Feature 1:** a menu of ways to verify.
- **Feature 2:** clear feedback on the result.
- **Feature 3:** one menu with all the student's SFSU apps.
- **Feature 4:** a denied or timed-out request goes back to the options.

## Project structure (suggested)

```
src/
  main.tsx, App.tsx (HashRouter + routes + guards + ?reset handling)
  auth.ts
  styles/tokens.css, styles/base.css
  components/Phone.tsx (artboard + scaling), TopBar.tsx, Row.tsx, Icon.tsx (all SVGs)
  screens/Login.tsx, Verify.tsx (incl. FAQ overlay), Push.tsx, Sms.tsx, Code.tsx, SecurityKey.tsx,
          Denied.tsx, Success.tsx, Apps.tsx, AppScreen.tsx (+ per-app content in data/apps.ts)
README.md (how to run, demo path, ?reset)
```

## Definition of done

- [ ] `npm install && npm run dev` works with no errors and no console warnings.
- [ ] Every route above renders. Side by side with the Figma frame, it matches positions, sizes, colors, fonts, radii, borders and shadows.
- [ ] The full happy path works: login → push → approve → success (auto) → apps → each app → back.
- [ ] Every other method works:
  - SMS → code → success;
  - authenticator, email and backup → code → success;
  - security key → success.
- [ ] deny → Denied → back to options after 2 s.
- [ ] More options expands and collapses with animation, and every revealed row is tappable.
- [ ] The FAQ opens from "?" and closes via X or the backdrop.
- [ ] Reloading the page keeps you where the guard rules allow. A reload on `/apps` stays signed in; after 8h or `?reset` you're sent back to login.
- [ ] Guards block deep links: opening `/#/apps` in a fresh browser lands on login.
- [ ] Run a quick Playwright check:
  - screenshot every route at artboard scale 2;
  - compare against the Figma exports in `design/screens/`, if present;
  - fix any visible differences.
- [ ] `README.md` explains how to run the prototype, the demo path and `?reset`.

## Optional: reference images

If `design/screens/` contains PNG exports of the Figma frames, use them for visual comparison. Export at 2× from Figma (select the frames → Export → PNG 2x), one per frame, using the Figma frame names. Don't rely on the Figma MCP for this: the team's Starter plan allows only a handful of MCP calls per month.
