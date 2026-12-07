# SFSU 2FA prototype

A clickable, hi-fi web prototype of the SFSU 2FA mobile app: sign in once with two-factor authentication, then open your SFSU apps. It runs entirely in the browser, with no backend and no real accounts.

## Run it

You need Node.js 22.12 or newer.

```
npm install
npm run dev
```

Open the address it prints, normally http://localhost:5173/.

To present without a dev server, run `npm run build` and open `dist/index.html`.

## Demo path

1. **Sign in.** Type any email and any password, for example `student@sfsu.edu`, then choose **Log in**. Leaving one empty shows an error message.
2. **Verify it's you.** Choose **Push notification**.
3. **Approve sign-in.** Check the request details, then choose **Approve**. The Success screen moves on by itself after 1.5 seconds.
4. **My SFSU apps.** Open any app. **‹ Apps** goes back to the list.

Also worth showing:

- **Denied request:** choose **Deny** on the approval screen. It asks "Was this you?". **Yes** goes back to the options, and **No** explains how to protect the account.
- **More options:** the round arrow button shows the authenticator app, email code, security key and backup code methods. Any 6 digits work as a code, and any 10-digit phone number works for text messages.
- **Lost phone:** choose **More options**, then **Can't use any of these?**. Enter a backup code there, or see what to have ready for SFSU ITS.
- **Security:** the person icon on the apps list opens the default method, backup codes, recent sign-ins and **Log out**. The default method comes first the next time you sign in.
- **Back:** every screen after login has **‹ Back** (**‹ Apps** inside an app). Going back from the apps list or the Success screen undoes the sign-in, so you can show another method without `?reset`.
- **Help:** the **?** button opens the FAQ. Close it with **X** or by clicking outside the card.

## Start over with `?reset`

A sign-in lasts 8 hours, even after a reload. **Log out** ends it but keeps the default method and backup codes. To put everything back to the start, open:

```
http://localhost:5173/?reset
```

This clears the saved sign-in and settings and returns to the login screen. With the built version, add `?reset` after `index.html`.

## How sign-in is simulated

Sign-in is in `src/auth.ts` and the Security settings are in `src/settings.ts`. The password is never stored.

| Browser storage | Key | Holds |
|---|---|---|
| sessionStorage | `sfsu2fa.pending` | A login that still needs 2FA |
| localStorage | `sfsu2fa.session` | A verified sign-in, valid for 8 hours |
| localStorage | `sfsu2fa.settings` | Default method and backup codes |

Opening a page you aren't signed in for, such as `/#/apps`, sends you to login.

## Check it

```
npx playwright install chromium --only-shell   # first time only
npm run check
```

This clicks through every flow, tests the sign-in rules, and saves a 2× screenshot of every screen in `screenshots/`.

The design spec is in `HANDOFF.md` and `SCREENS.md`.

## Differences from the Figma design

- **‹ Back** buttons on every screen after login.
- Error messages for empty login fields, short phone numbers and incomplete codes.
- The sign-in request shows the device and time, and asks "Is this you?".
- The Denied screen asks "Was this you?" instead of moving on after 2 seconds, and there is a new "Protect your account" screen.
- New account recovery, Security, default method and backup codes screens, and a **Log out** button.
- Darker greens and reds, so white text on them is readable.
- An icon, instructions and a tip on the text message, code and security key screens.
- Consistent capitalization and button sizes, a person icon on login, a larger **?** button, and evened-out spacing.

`before-ui-update/` holds the version from before these changes, except that it already has the Back buttons. Open `before-ui-update/dist/index.html` to compare the two.
