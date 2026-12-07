import { useNavigate } from "react-router-dom";
import { logOut } from "../auth";
import BackButton from "../components/BackButton";
import Icon from "../components/Icon";
import TopBar from "../components/TopBar";
import { at } from "../components/at";

const steps = [
  "Change your SF State password right away.",
  "Deny any request you didn’t make.",
  "Contact SFSU ITS if you need help.",
];

/** Shown when a denied request wasn't made by the student. */
export default function Protect() {
  const navigate = useNavigate();

  function cancelLogin() {
    logOut();
    navigate("/", { replace: true });
  }

  return (
    <div className="screen protect">
      <TopBar title="Protect your account" />
      <BackButton onClick={() => navigate("/denied")} />
      <div className="badge" style={at(94, 52, 64, 64)} />
      <Icon name="shield-check" strokeWidth={2} style={at(112, 70, 28, 28)} />
      <h2 className="heading center" style={at(0, 130, 252, 17)}>
        Someone may know your password
      </h2>
      <p className="helper" style={at(36, 152, 180, 26)}>
        They can’t get in without your approval. Here’s what to do next:
      </p>
      <ol>
        {steps.map((step, i) => (
          <li key={step} className="card" style={at(16, 192 + i * 42, 220, 34)}>
            <span className="step-number" style={at(9, 8, 18, 18)}>
              {i + 1}
            </span>
            <span className="step-text" style={at(35, 0, 181, 34)}>
              {step}
            </span>
          </li>
        ))}
      </ol>
      <button type="button" className="primary" style={at(52, 338, 148, 30)} onClick={cancelLogin}>
        Back to sign in
      </button>
    </div>
  );
}
