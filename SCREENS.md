# SCREENS.md — exact screen spec

Snapshot of the Figma file on **2026-12-07**. Every screen is a 252 × 405 artboard.

**Notation:**

- `@x,y w×h`: position inside the artboard, in Figma px.
- `r`: corner radius.
- `stroke c/w`: border color and width.
- Shadows reference the names in HANDOFF.md.
- Text: `Inter R|M|SB size color` (R=400, M=500, SB=600), plus `center` when it's a full-width centered box. Text `y` is the top of the text box.

**Shared pieces:**

- **TopBar(title):**
  - bar `@0,0 252×31 #231161`;
  - gold line `@0,31 252×3 #c99700`;
  - title text `@0,8 252×16`, Inter SB 13 white, center.
- **Screen:** `r 20`, overflow hidden, screen shadow. Background white unless stated.

---

## 1. Login — route `/` (Figma "01 Login", "02 Login (filled)")

Background `#fdfdfd`. TopBar("Sign in").

| Element | Spec |
|---|---|
| Avatar | circle `@96,82 60×60`, fill `#d6d0ea`, **outside** stroke `#c99700` 2px, avatar shadow |
| Email field shape | `@53,172 151×26`, r 10, fill `#ece9f5`, stroke `#d6d0ea` 1px |
| Password field shape | `@53,207.5 151×26`, same style |
| Email input | text area starts `@61,179`, width ≈ 137. Inter R 14 `#5b5577`. Placeholder "SF State email". Filled example in Figma: "student@sfsu.edu". `type="email"`, `autocomplete="username"` |
| Password input | `@61,214`, width ≈ 137. Inter R 14 `#5b5577`. Placeholder "Password". `type="password"` (Figma shows "••••••••") |
| Log in button | `@53,248 151×30`, r 12, fill `#231161`, button shadow. Label "Log in" Inter SB 13 white, centered (Figma text box `@110,255`) |

Behavior: enter submits. The button does nothing until both fields are non-empty; show no error UI. On success, `startLogin(email)` → `/verify`.

---

## 2. Verify it's you — route `/verify` (Figma "03 MFA options (collapsed)", "(expanded)")

Background white. TopBar("Verify it’s you").

**Heading:** "Choose Your Preferred MFA Option:" `@17,43 217×38`, Inter SB 14 `#231161`, left aligned, wraps to 2 lines.

**Help button (opens FAQ):** circle `@214,71 20×20` fill `#c99700`, help shadow. Glyph "?" in **Inknut Antiqua** 400, 14px, `#231161`, centered in the circle (Figma text box `@221,63 7×36`).

**Large method rows** (always visible), each a full-width tappable card:

| Row | y | Label | Icon |
|---|---|---|---|
| 1 | 96 | Push notification | bell |
| 2 | 150 | Text message (SMS) | message |

Large row anatomy (offsets from the row's top-left at x=9):

- card `9,y 233×46`, r 12, white, stroke `#e2ddf0` 1px, card shadow;
- icon tile `@19,y+9 28×28`, r 8, fill `#ece9f5`;
- icon 16×16 `@25,y+15`, stroke `#231161` 2;
- label `@57,y+15 150×17`, Inter SB 14 `#231161`;
- chevron "›" `@224,y+11`, Inter M 18 `#8c85ad`.

**More options toggle:**

- circle `@111,204 30×30`, white, stroke `#e2ddf0` 1px, toggle shadow;
- chevron icon 16×16 `@118,211`, stroke `#231161` 2.4. Down when collapsed, up when expanded;
- caption "More options" `@0,237 252×14`, Inter M 10 `#5b5577`, center. **Only visible when collapsed.**

**Small method rows** (only when expanded):

| Row | y | Label | Icon |
|---|---|---|---|
| 3 | 250 | Authenticator app code | shield-check |
| 4 | 286 | Email code | mail |
| 5 | 322 | Security key | key |
| 6 | 358 | Backup code | hash |

Small row anatomy:

- card `9,y 233×30`, r 9, white, stroke `#e2ddf0` 1px, card shadow;
- icon tile `@16,y+5 20×20`, r 6, `#ece9f5`;
- icon 12×12 `@20,y+9`, stroke `#231161` 2.2;
- label `@46,y+8 150×14`, Inter M 11.5 `#231161`;
- chevron "›" `@224,y+6`, Inter M 14 `#8c85ad`.

Taps: Push → `/verify/push` (slide transition); SMS → `/verify/sms`; Authenticator / Email / Backup → `/verify/code`; Security key → `/verify/key`. Call `setMethod(...)` before navigating.

### FAQ overlay (Figma "03 MFA Information Pop-Out Modal")

It sits on top of the **collapsed** Verify screen.

| Element | Spec |
|---|---|
| Backdrop | `@0,0 252×405`, `rgba(0,0,0,.2)` + `backdrop-filter: blur(4px)` (Figma background blur 8). Tap → close |
| Card | `@21,67 217×289`, r 12, white, FAQ-card shadow |
| Close button | circle `@214,73 20×20`, `#231161`. "X" in **Instrument Sans** 400, 14px, white, centered. Tap → close |
| Text block | `@31,73`, width ≈ 197 so it stays inside the card (Figma box is 212 wide), line-height 13px |

Text block content, exact:

```
Info & FAQ about MFA            ← Inter SB 13 #231161, line-height 17

What is MFA?                    ← Inter SB 10.5 #2b2945
A second check after your password. Even if someone steals your password, they can’t sign in without your phone.   ← Inter R 10.5 #5b5577

What if I lose my phone?
Use a backup code, then contact SFSU ITS to reset your methods.

I got a request I didn’t make.
Tap Deny. Someone may know your password, so change it right away.

Which apps does it cover?
Canvas, Outlook, Gateway, Student Center, Zoom and the Library.
```

Closing returns to the collapsed list.

---

## 3. Push approval — route `/verify/push` (Figma "04a Push Notification")

TopBar("Approve sign-in"). Background white.

| Element | Spec |
|---|---|
| Panel | `@8,42 236×353`, r 16, fill `#f4f2fa` |
| Request card | `@39,72 174×109`, r 14, white, stroke `#c99700` 1.5px (inside), request-card shadow |
| "Sign-in request" | `@49,94 154×17`, Inter SB 14 `#231161`, center |
| Details (2 lines) | "Canvas · San Francisco, CA" / "Just now", `@49,120 154×26`, Inter R 11 `#2b2945`, center |
| **deny** button `@39,231 60×88` | circle `0,0 60×60` fill `#da7474` + white X icon 28×28 at circle offset 16,16; pill `0,70 60×18` r 9 fill `#da7474` with "deny" Inter R 14 white, centered. Deny/approve shadow on the whole button |
| **approve** button `@153,231 60×88` | same anatomy, fill `#2ed445`, white check icon, label "approve" |

Taps: approve → `/success` (slide transition); deny → `/denied`.

---

## 4. SMS — route `/verify/sms` (Figma "04b Text message (SMS)")

TopBar("Text message code"). Background white.

| Element | Spec |
|---|---|
| Heading | "Enter your phone number:" `@0,118 252×20`, Inter SB 14 `#231161`, center |
| Field shape | `@52,146 148×29`, r 10, fill `#ece9f5`, stroke `#d6d0ea` 1px |
| Input | centered in the field, Inter SB 14 `#5b5577`, `text-align:center`, placeholder "(123)-456-7890", `type="tel"` |
| submit | pill `@88,190 76×20`, r 10, `#231161`, button shadow, "submit" Inter R 14 white centered |

submit → `/verify/code` (no validation UI).

---

## 5. Enter code — route `/verify/code` (Figma "04c Enter code")

TopBar("Enter code"). Same layout as SMS:

- heading "Enter the 6-digit code";
- field identical;
- input `inputmode="numeric"`, `maxlength=6`, placeholder "•  •  •  •  •  •" (dots separated by two spaces);
- submit identical.

submit → `/success`.

---

## 6. Security key — route `/verify/key` (Figma "04d Security key")

TopBar("Security key").

| Element | Spec |
|---|---|
| Heading | "Tap your security key" `@0,118 252×20`, Inter SB 14 `#231161`, center |
| Helper text | "Hold your key near the top of your phone, or plug it in." `@36,147 180×26`, Inter R 11 `#5b5577`, center (wraps to 2 lines) |
| submit | same pill `@88,190` |

No input field. submit → `/success`.

---

## 7. Denied — route `/denied` (Figma "05a MFA denied")

- Whole artboard fill `#cf8686`; no top bar.
- X drawn as an SVG over the artboard: two white lines, 5px wide, butt caps: `(81,96)→(172,213)` and `(81,213)→(172,96)`.
- "Denied" `@0,242 252×36`, Inter SB 30 white, center.
- "Try another method" `@0,289 252×17`, Inter R 14 white, center.
- After 2 s, or on tap anywhere → `/verify` (replace).

---

## 8. Success — route `/success` (Figma "05b MFA success")

- Whole artboard fill `#6acb77`; no top bar.
- Check drawn as an SVG polyline, white, 5px wide: `(43,166)→(95,203)` and `(98,203)→(189,86)`.
- "Success" `@0,241 252×36`, Inter SB 30 white, center.
- "You’re signed in" `@0,288 252×17`, Inter R 14 white, center.
- On mount: `completeMfa()`. After 1.5 s, or on tap anywhere → `/apps` (replace).

---

## 9. My SFSU apps — route `/apps` (Figma "06 App menu")

TopBar("My SFSU apps"). Background white. Six rows, each card `@9,y 233×31`, r 10, white, stroke `#e2ddf0` 1px, card shadow.

| Row (card y) | Label (label y) | Icon | Route |
|---|---|---|---|
| 49 | Canvas (56) | graduation-cap | `/apps/canvas` |
| 92 | Outlook email (99) | mail | `/apps/outlook` |
| 135 | SF State Gateway (144) | grid | `/apps/gateway` |
| 180 | Student Center (187) | user | `/apps/student-center` |
| 225 | Zoom (232) | video | `/apps/zoom` |
| 268 | Library (275) | book | `/apps/library` |

Row anatomy:

- icon tile `@15,y+5 22×22`, r 6, `#ece9f5`;
- icon 13×13 `@20,y+10`, stroke `#231161` 2.2;
- label `@45` at the label y in the table, `150×16`, Inter M 13 `#231161`;
- chevron "›" `@222,y+5`, Inter M 16 `#8c85ad`.

Use the exact y values in the table. The gaps are slightly uneven in Figma (43/43/45/45/43), and the Gateway label sits 2px lower; keep both.

---

## 10. App screens — routes `/apps/<slug>` (Figma "07 …")

**Shared template** (all six screens):

| Element | Spec |
|---|---|
| TopBar | title = app name |
| Back | "‹ Apps" `@10,9`, Inter M 11 white; hit area `@0,0 56×31` → `/apps` |
| Badge | circle `@94,62 64×64`, fill `#d6d0ea`, outside stroke `#c99700` 2px, avatar shadow; app icon 28×28 `@112,80`, stroke `#231161` 2 |
| App name | `@0,140 252×22`, Inter SB 18 `#2b2945`, center |
| Status pill | `@26,172 200×26`, r 13, fill `#e0f5e3`; text "✓  Signed in with SF State 2FA" (two spaces after ✓) Inter M 11 `#1c8033`, center, vertically centered |
| Section heading | `@16,210`, Inter SB 12 `#2b2945` |

The default card style below is r 10, white, stroke `#e2ddf0` 1px, card shadow.

### Canvas (`/apps/canvas`)

Heading "Your courses". Three cards at `@16,y 220×44`, y = 230 / 280 / 330. Each card has:

- a color stripe `@16,y 5×44` r 2;
- a title at `@30,y+8`, Inter SB 11.5 `#2b2945`;
- a subtitle at `@30,y+25`, Inter R 10 `#5b5577`.

| Stripe | Title | Subtitle |
|---|---|---|
| `#3373d9` | CSC 648 · Software Engineering | Milestone 3 due Fri, Nov 7 |
| `#d97333` | DES 300 · UX Design | 2 new announcements |
| `#33a673` | MATH 226 · Calculus I | Quiz 4 graded: 92% |

### Outlook email (`/apps/outlook`)

Heading "Inbox". Three cards `@16,y 220×44`, y = 230 / 280 / 330. Each card has:

- an unread dot (6×6 circle, `#231161`) `@24,y+12`. **All three show the dot in Figma**; the third one's dot is at y+11;
- sender `@36,y+7`, Inter SB 11.5 `#2b2945` (the third sender is **M** 11.5);
- subject `@36,y+24`, Inter R 10 `#5b5577`;
- time right-aligned to x 224 at y+9, Inter R 10 `#5b5577`.

| Sender | Subject | Time |
|---|---|---|
| SF State ITS | New sign-in approved | 12:14 PM |
| Prof. Nguyen | CSC 648: team meeting moved | 10:02 AM |
| Financial Aid | Your spring aid offer is ready | Yesterday |

### SF State Gateway (`/apps/gateway`)

Heading "Quick links". Four tiles `107×54` in a 2×2 grid at x = 16 / 129, y = 230 / 292. Each tile has:

- a gold accent bar `4×14` r 2 at tile +10,+10;
- a title at tile +17,+10 (the right column's title is at +16), Inter SB 11 `#231161`;
- a subtitle at tile +10,+32, Inter R 10 `#5b5577`.

| Title | Subtitle |
|---|---|
| Class schedule | Spring 2027 |
| Registration | Opens Nov 18 |
| Financial aid | Offer ready |
| Student account | Balance $0.00 |

Under the grid: "Announcement: Spring registration opens Nov 18." `@16,358 220w`, Inter R 10 `#5b5577`.

### Student Center (`/apps/student-center`)

Heading "Spring 2027". Four cards `@16,y 220×32`, y = 230 / 268 / 306 / 344. Each has a label `@28,y+10` (Inter M 11 `#2b2945`) and a value right-aligned to x 224 at y+10 (Inter SB 10.5).

| Label | Value | Value color |
|---|---|---|
| Enrollment appointment *(label box 89px wide with ellipsis → "Enrollment app…")* | Nov 18, 9:00 AM | `#231161` |
| Account balance | $0.00 | `#231161` |
| Holds | None | `#1c8033` |
| Units enrolled | 12 units · 4 classes | `#231161` |

### Zoom (`/apps/zoom`)

Heading "Upcoming meetings". Three cards `@16,y 220×44`, y = 230 / 280 / 330. Each has:

- a title `@28,y+8`, Inter SB 11.5 `#2b2945`;
- a time `@28,y+25`, Inter R 10 `#5b5577`.

The first card also has a **Join** pill `@176,y+11 48×22`, r 11, `#231161`, "Join" Inter SB 10.5 white, centered. It's decorative: in Figma it has no link.

| Title | Time |
|---|---|
| CSC 648 Lecture | Today · 2:00 PM |
| Office hours · Prof. Nguyen | Wed · 11:00 AM |
| UX study group | Thu · 6:00 PM |

### Library (`/apps/library`)

No section heading at 210. Instead:

- **Search bar:** `@16,210 220×30`, r 10, fill `#ece9f5`, stroke `#e2ddf0` 1px.
  - Placeholder "Search J. Paul Leonard Library" `@28,219`, Inter R 10.5 `#5b5577`.
  - It can be a real `<input>` that does nothing.
- Heading "Checked out" `@16,252`, Inter SB 12 `#2b2945`.
- Two cards `@16,y 220×38`, y = 270 / 314. Each has:
  - a title `@28,y+13`, Inter M 11 `#2b2945`;
  - a due date right-aligned to x 224 at y+14, Inter R 10 `#5b5577`.

| Title | Due |
|---|---|
| Don’t Make Me Think | Due Nov 20 |
| The Design of Everyday Things *(box 122px wide with ellipsis → "The Design of Everyd…")* | Due Dec 2 |

Footer: "Study room 245 booked · Fri 3–5 PM" `@16,362`, Inter M 10 `#1c8033`.

---

## Icons (inline SVG)

All icons: `viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"`. Size and stroke width depend on where they're used (see above).

```
bell (push):        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
message (sms):      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
shield-check:       <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>
mail:               <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>
key:                <circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>
hash:               <path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>
graduation-cap:     <path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
grid:               <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
user:               <circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>
video:              <rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-4v12l-6-4z"/>
book:               <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>
chevron-down:       <path d="m6 9 6 6 6-6"/>
chevron-up:         <path d="m18 15-6-6-6 6"/>
```

The deny and approve glyphs use their own 28×28 viewBox, white, stroke 3.5, round caps:

```
deny X:      <svg viewBox="0 0 28 28"><path d="M8 8 L20 20 M20 8 L8 20"/></svg>
approve ✓:   <svg viewBox="0 0 28 28"><path d="M6.5 14.5 L11.5 19.5 L21.5 8.5"/></svg>
```

---

## Figma layers to ignore

These exist in the file but aren't visible in any frame. Don't build them:

- hidden legacy vectors "user log in" and "submit" on 02 Login;
- a gray "Rectangle 18" clipped outside the Verify frames;
- the hidden letter initials ("C", "O", …) inside the app badges;
- the hidden phone field on 04d Security key;
- sticky notes and arrows on the canvas.
