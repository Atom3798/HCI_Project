import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSession, logOut } from "../auth";
import BackButton from "../components/BackButton";
import Row from "../components/Row";
import TopBar from "../components/TopBar";
import { at, atRight } from "../components/at";
import { methods } from "../data/methods";
import { getSettings } from "../settings";

const earlierSignIns = [
  { device: "Safari on iPhone", detail: "Daly City, CA · Approved", time: "Yesterday" },
  { device: "Chrome on Mac", detail: "Los Angeles, CA · Denied", time: "3 days ago" },
];

export default function Security() {
  const navigate = useNavigate();
  // Read once: the session is gone while this screen animates out after logging out.
  const [session] = useState(getSession);
  const [settings] = useState(getSettings);

  const defaultMethod = methods.find((m) => m.method === settings.defaultMethod);
  const signedInAt = new Date(session?.verifiedAt ?? Date.now());
  const signIns = [
    {
      device: "Chrome on Windows",
      detail: "San Francisco, CA · This device",
      time: signedInAt.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    },
    ...earlierSignIns,
  ];

  function onLogOut() {
    logOut();
    navigate("/", { replace: true });
  }

  return (
    <div className="screen security">
      <TopBar title="Security" />
      <BackButton label="Apps" onClick={() => navigate("/apps")} />
      <p className="security-caption" style={at(16, 44, 220)}>
        Signed in as
      </p>
      <p className="security-email" style={at(16, 58, 220)}>
        {session?.email}
      </p>
      <Row
        variant="app"
        y={86}
        label="Default method"
        value={defaultMethod?.short}
        icon="shield-check"
        onClick={() => navigate("/security/method")}
      />
      <Row
        variant="app"
        y={124}
        label="Backup codes"
        value={`${settings.backupCodes.length} left`}
        icon="hash"
        onClick={() => navigate("/security/codes")}
      />
      <h2 className="section-heading" style={at(16, 168)}>
        Recent sign-ins
      </h2>
      {signIns.map((s, i) => (
        <div key={s.device} className="card" style={at(9, 188 + i * 43, 233, 38)}>
          <div className="item-title" style={at(12, 5)}>{s.device}</div>
          <div className="item-sub" style={at(12, 21)}>{s.detail}</div>
          <div className="item-sub" style={atRight(12, 7)}>{s.time}</div>
        </div>
      ))}
      <p className="helper" style={at(26, 319, 200)}>
        Don’t recognize one? Change your password right away.
      </p>
      <button type="button" className="primary" style={at(52, 357, 148, 30)} onClick={onLogOut}>
        Log out
      </button>
    </div>
  );
}
