// Simulated account settings. They outlive a log out, and only ?reset clears them.
import type { Method } from "./auth";

const SETTINGS_KEY = "sfsu2fa.settings";

export type Settings = { defaultMethod: Method; backupCodes: string[] };

const initial: Settings = {
  defaultMethod: "push",
  backupCodes: ["482913", "750264", "139587", "604721", "928350", "317846"],
};

export function getSettings(): Settings {
  try {
    return { ...initial, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? "{}") };
  } catch {
    return initial;
  }
}

function save(change: Partial<Settings>): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...getSettings(), ...change }));
}

export function setDefaultMethod(defaultMethod: Method): void {
  save({ defaultMethod });
}

/** Replaces all backup codes and returns the new ones. */
export function renewBackupCodes(): string[] {
  const codes = new Set<string>();
  while (codes.size < initial.backupCodes.length) {
    codes.add(String(Math.floor(100000 + Math.random() * 900000)));
  }
  save({ backupCodes: [...codes] });
  return [...codes];
}

/** Each saved code works once. Other codes are accepted too, since this is a prototype. */
export function spendBackupCode(code: string): void {
  const { backupCodes } = getSettings();
  if (backupCodes.includes(code)) save({ backupCodes: backupCodes.filter((c) => c !== code) });
}

export function clearSettings(): void {
  localStorage.removeItem(SETTINGS_KEY);
}
