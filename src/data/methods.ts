import type { Method } from "../auth";
import type { IconName } from "../components/Icon";

export type MethodInfo = { method: Method; label: string; short: string; icon: IconName; to: string };

/** In the order the options list shows them. */
export const methods: MethodInfo[] = [
  { method: "push", label: "Push notification", short: "Push", icon: "bell", to: "/verify/push" },
  { method: "sms", label: "Text message (SMS)", short: "Text message", icon: "message", to: "/verify/sms" },
  {
    method: "authenticator",
    label: "Authenticator app code",
    short: "Authenticator",
    icon: "shield-check",
    to: "/verify/code",
  },
  { method: "email", label: "Email code", short: "Email", icon: "mail", to: "/verify/code" },
  { method: "security-key", label: "Security key", short: "Security key", icon: "key", to: "/verify/key" },
  { method: "backup", label: "Backup code", short: "Backup code", icon: "hash", to: "/verify/code" },
];
