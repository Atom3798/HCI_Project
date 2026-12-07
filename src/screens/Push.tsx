import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import TopBar from "../components/TopBar";
import { at } from "../components/at";
import { SLIDE } from "../components/transition";

type DecisionProps = { kind: "deny" | "approve"; label: string; x: number; mark: string; onClick: () => void };

function Decision({ kind, label, x, mark, onClick }: DecisionProps) {
  return (
    <button type="button" className={`decision ${kind}`} style={at(x, 268, 76, 94)} onClick={onClick}>
      <span className="decision-circle" style={at(8, 0, 60, 60)}>
        <svg style={at(16, 16, 28, 28)} viewBox="0 0 28 28" aria-hidden="true">
          <path d={mark} />
        </svg>
      </span>
      <span className="decision-pill" style={at(0, 70, 76, 24)}>
        {label}
      </span>
    </button>
  );
}

export default function Push() {
  const navigate = useNavigate();
  // The request "arrives" when this screen opens, so the time must not change afterwards.
  const [time] = useState(() => new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }));
  const details = [
    ["App", "Canvas"],
    ["Device", "Chrome on Windows"],
    ["Location", "San Francisco, CA"],
    ["Time", `Just now, ${time}`],
  ];

  return (
    <div className="screen push">
      <TopBar title="Approve sign-in" />
      <BackButton onClick={() => navigate("/verify")} />
      <div className="push-panel" style={at(8, 42, 236, 353)} />
      <div className="request-card" style={at(24, 58, 204, 136)}>
        <h2 className="heading center" style={at(0, 14, 204, 17)}>
          Sign-in request
        </h2>
        <dl style={at(14, 44, 176)}>
          {details.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <h2 className="push-question" style={at(0, 210, 252)}>
        Is this you?
      </h2>
      <p className="helper" style={at(24, 233, 204)}>
        Deny it if you aren’t signing in right now.
      </p>
      <Decision kind="deny" label="Deny" x={32} mark="M8 8 L20 20 M20 8 L8 20" onClick={() => navigate("/denied")} />
      <Decision
        kind="approve"
        label="Approve"
        x={144}
        mark="M6.5 14.5 L11.5 19.5 L21.5 8.5"
        onClick={() => navigate("/success", SLIDE)}
      />
    </div>
  );
}
