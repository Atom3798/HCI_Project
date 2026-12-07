import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import { at } from "../components/at";

export default function Denied() {
  const navigate = useNavigate();
  return (
    <div className="screen result denied">
      <BackButton onClick={() => navigate("/verify/push")} />
      <svg style={at(92, 58, 68, 82)} viewBox="92 58 68 82" stroke="#fff" strokeWidth="5" fill="none" aria-hidden="true">
        <path d="M97 62 L155 136 M97 136 L155 62" />
      </svg>
      <h1 className="result-title" style={at(0, 154, 252, 36)}>
        Denied
      </h1>
      <p className="result-caption" style={at(0, 194, 252, 17)}>
        This sign-in was blocked.
      </p>
      <h2 className="denied-question" style={at(0, 240, 252)}>
        Was this you?
      </h2>
      <button type="button" className="choice solid" style={at(26, 270, 200, 34)} onClick={() => navigate("/verify")}>
        Yes, try another method
      </button>
      <button type="button" className="choice" style={at(26, 314, 200, 34)} onClick={() => navigate("/protect")}>
        No, it wasn’t me
      </button>
    </div>
  );
}
