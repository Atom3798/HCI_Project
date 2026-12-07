import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { startLogin } from "../auth";
import TopBar from "../components/TopBar";
import { at } from "../components/at";

export default function Login() {
  const navigate = useNavigate();

  // The inputs are uncontrolled so the password never enters React state.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email"));
    if (!email || !data.get("password")) return;
    startLogin(email);
    navigate("/verify");
  }

  return (
    <form className="screen login" onSubmit={onSubmit} noValidate>
      <TopBar title="Sign in" />
      {/* 60×60 circle at 96,82 plus its 2px outside stroke */}
      <div className="badge" style={at(94, 80, 64, 64)} />
      <label className="field" style={at(53, 172, 151, 26)}>
        <input
          style={at(8, 7, 137, 17)}
          name="email"
          type="email"
          autoComplete="username"
          placeholder="SF State email"
          aria-label="SF State email"
        />
      </label>
      <label className="field" style={at(53, 207.5, 151, 26)}>
        <input
          style={at(8, 6.5, 137, 17)}
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Password"
          aria-label="Password"
        />
      </label>
      <button type="submit" className="primary login-button" style={at(53, 248, 151, 30)}>
        Log in
      </button>
    </form>
  );
}
