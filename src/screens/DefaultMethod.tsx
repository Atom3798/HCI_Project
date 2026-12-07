import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import Icon from "../components/Icon";
import TopBar from "../components/TopBar";
import { at } from "../components/at";
import { methods } from "../data/methods";
import { getSettings, setDefaultMethod } from "../settings";

// Backup codes run out, so they can't be the default.
const choices = methods.filter((m) => m.method !== "backup");

export default function DefaultMethod() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(() => getSettings().defaultMethod);

  return (
    <div className="screen default-method">
      <TopBar title="Default method" />
      <BackButton onClick={() => navigate("/security")} />
      <p className="helper" style={at(26, 50, 200)}>
        We’ll show this method first the next time you sign in.
      </p>
      <div role="radiogroup" aria-label="Default method">
        {choices.map((m, i) => (
          <label key={m.method} className="card method-choice" style={at(9, 92 + i * 46, 233, 38)}>
            <input
              type="radio"
              name="default-method"
              style={at(0, 0, 233, 38)}
              checked={selected === m.method}
              onChange={() => {
                setDefaultMethod(m.method);
                setSelected(m.method);
              }}
            />
            <span className="row-tile" style={at(8, 8, 22, 22)} />
            <Icon name={m.icon} strokeWidth={2.2} style={at(13, 13, 13, 13)} />
            <span className="method-label" style={at(40, 11)}>{m.label}</span>
            <span className="radio-mark" style={at(205, 11, 16, 16)} />
          </label>
        ))}
      </div>
    </div>
  );
}
