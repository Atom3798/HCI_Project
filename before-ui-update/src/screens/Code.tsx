import { useState } from "react";
import { getPending } from "../auth";
import EntryScreen from "../components/EntryScreen";
import { at } from "../components/at";

export default function Code() {
  // Read once: the pending login is gone by the time this screen animates out.
  const [backTo] = useState(() => (getPending()?.method === "sms" ? "/verify/sms" : "/verify"));
  return (
    <EntryScreen title="Enter code" heading="Enter the 6-digit code" submitTo="/success" backTo={backTo}>
      <div className="field" style={at(52, 146, 148, 29)}>
        <input
          style={at(0, 0, 148, 29)}
          type="text"
          inputMode="numeric"
          maxLength={6}
          autoComplete="off"
          placeholder="•  •  •  •  •  •"
          aria-label="6-digit code"
        />
      </div>
    </EntryScreen>
  );
}
