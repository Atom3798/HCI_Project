import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import TopBar from "../components/TopBar";
import { at } from "../components/at";
import { SLIDE } from "../components/transition";

type DecisionProps = { kind: "deny" | "approve"; x: number; mark: string; onClick: () => void };

function Decision({ kind, x, mark, onClick }: DecisionProps) {
  return (
    <button type="button" className={`decision ${kind}`} style={at(x, 231, 60, 88)} onClick={onClick}>
      <span className="decision-circle" style={at(0, 0, 60, 60)}>
        <svg style={at(16, 16, 28, 28)} viewBox="0 0 28 28" aria-hidden="true">
          <path d={mark} />
        </svg>
      </span>
      <span className="decision-pill" style={at(0, 70, 60, 18)}>
        {kind}
      </span>
    </button>
  );
}

export default function Push() {
  const navigate = useNavigate();
  return (
    <div className="screen push">
      <TopBar title="Approve sign-in" />
      <BackButton onClick={() => navigate("/verify")} />
      <div className="push-panel" style={at(8, 42, 236, 353)} />
      <div className="request-card" style={at(39, 72, 174, 109)} />
      <h2 className="heading center" style={at(49, 94, 154, 17)}>
        Sign-in request
      </h2>
      <p className="request-details" style={at(49, 120, 154, 26)}>
        Canvas · San Francisco, CA
        <br />
        Just now
      </p>
      <Decision kind="deny" x={39} mark="M8 8 L20 20 M20 8 L8 20" onClick={() => navigate("/denied")} />
      <Decision
        kind="approve"
        x={153}
        mark="M6.5 14.5 L11.5 19.5 L21.5 8.5"
        onClick={() => navigate("/success", SLIDE)}
      />
    </div>
  );
}
