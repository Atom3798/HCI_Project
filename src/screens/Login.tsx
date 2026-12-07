import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { startLogin } from "../auth";
import Field from "../components/Field";
import Icon from "../components/Icon";
import TopBar from "../components/TopBar";
import { at } from "../components/at";

export default function Login() {
  const navigate = useNavigate();
  const [missing, setMissing] = useState({ email: false, password: false });

  // The inputs are uncontrolled so the password never enters React state.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email")).trim();
    const next = { email: !email, password: !data.get("password") };
    setMissing(next);
    if (next.email || next.password) {
      form.querySelector<HTMLInputElement>(`input[name=${next.email ? "email" : "password"}]`)?.focus();
      return;
    }
    startLogin(email);
    navigate("/verify");
  }

  return (
    <form className="screen login" onSubmit={onSubmit} noValidate>
      <TopBar title="Sign in" />
      <div className="badge" style={at(94, 76, 64, 64)} />
      <Icon name="user" strokeWidth={2} style={at(110, 92, 32, 32)} />
      <Field
        box={[51, 164, 150, 30]}
        name="email"
        label="SF State email"
        type="email"
        autoComplete="username"
        placeholder="SF State email"
        error={missing.email ? "Enter your SF State email" : undefined}
        onChange={() => setMissing((m) => ({ ...m, email: false }))}
      />
      <Field
        box={[51, 214, 150, 30]}
        name="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        placeholder="Password"
        error={missing.password ? "Enter your password" : undefined}
        onChange={() => setMissing((m) => ({ ...m, password: false }))}
      />
      <button type="submit" className="primary" style={at(51, 266, 150, 30)}>
        Log in
      </button>
    </form>
  );
}
