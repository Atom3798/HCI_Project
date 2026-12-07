import { useState } from "react";
import { useLocation } from "react-router-dom";
import { getPending, type Method } from "../auth";
import EntryScreen from "../components/EntryScreen";
import type { IconName } from "../components/Icon";
import { spendBackupCode } from "../settings";

const sources: Partial<Record<Method, { icon: IconName; helper: string }>> = {
  sms: { icon: "message", helper: "Check your text messages for the code." },
  authenticator: { icon: "shield-check", helper: "Open your authenticator app to see the code." },
  email: { icon: "mail", helper: "Check your SF State email for the code." },
  backup: { icon: "hash", helper: "Use one of the backup codes you saved." },
};

export default function Code() {
  const { state } = useLocation();
  // Read once: the pending login is gone by the time this screen animates out.
  const [method] = useState(() => getPending()?.method ?? "authenticator");
  const { icon, helper } = sources[method] ?? sources.authenticator!;

  return (
    <EntryScreen
      title="Enter code"
      icon={icon}
      heading="Enter the 6-digit code"
      helper={helper}
      field={{
        label: "6-digit code",
        input: {
          type: "text",
          inputMode: "numeric",
          maxLength: 6,
          autoComplete: "off",
          placeholder: "•  •  •  •  •  •",
        },
        isValid: (value) => /^\d{6}$/.test(value),
        error: "Enter all 6 digits",
        onValid: method === "backup" ? spendBackupCode : undefined,
      }}
      tip={{ question: "Don’t have a code?", answer: "Go back and choose another method." }}
      submitTo="/success"
      backTo={method === "sms" ? "/verify/sms" : state?.backTo}
    />
  );
}
