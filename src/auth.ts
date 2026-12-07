// Simulated auth. Everything lives in browser storage; swap this module for a
// real API later. The password is never passed in here and never stored.

import { clearSettings } from "./settings";

// sessionStorage: an in-progress login (password step done, 2FA not done)
const PENDING_KEY = "sfsu2fa.pending";
// localStorage: a verified session (2FA done)
const SESSION_KEY = "sfsu2fa.session";

const SESSION_MS = 8 * 60 * 60 * 1000;

export type Method = "push" | "sms" | "authenticator" | "email" | "security-key" | "backup";
export type Pending = { email: string; method?: Method; startedAt: number };
export type Session = { email: string; method: Method; verifiedAt: number; expiresAt: number };

function read<T>(storage: Storage, key: string): T | null {
  try {
    return JSON.parse(storage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

export function startLogin(email: string): void {
  localStorage.removeItem(SESSION_KEY);
  const pending: Pending = { email, startedAt: Date.now() };
  sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
}

export function getPending(): Pending | null {
  return read<Pending>(sessionStorage, PENDING_KEY);
}

export function setMethod(method: Method): void {
  const pending = getPending();
  if (pending) sessionStorage.setItem(PENDING_KEY, JSON.stringify({ ...pending, method }));
}

/** PENDING → SESSION. Safe to call again once the session exists (reload, StrictMode). */
export function completeMfa(): Session {
  const pending = getPending();
  if (!pending) {
    const session = getSession();
    if (session) return session;
    throw new Error("completeMfa called without a pending login");
  }
  const now = Date.now();
  const session: Session = {
    email: pending.email,
    // Only missing if a /verify/* URL was typed by hand instead of tapping a row.
    method: pending.method ?? "push",
    verifiedAt: now,
    expiresAt: now + SESSION_MS,
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  sessionStorage.removeItem(PENDING_KEY);
  return session;
}

/** SESSION → PENDING, so that going back from a signed-in screen can redo the 2FA step. */
export function reopenLogin(): void {
  const session = getSession();
  if (!session) return;
  startLogin(session.email);
  setMethod(session.method);
}

export function getSession(): Session | null {
  const session = read<Session>(localStorage, SESSION_KEY);
  if (!session) return null;
  if (!(session.expiresAt > Date.now())) {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
  return session;
}

/** Ends the session and any login in progress. Settings are kept. */
export function logOut(): void {
  sessionStorage.removeItem(PENDING_KEY);
  localStorage.removeItem(SESSION_KEY);
}

/** Demo reset (?reset): also puts the settings back to how they started. */
export function resetAll(): void {
  logOut();
  clearSettings();
}
