import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { completeMfa, getSession, reopenLogin, type Method } from "../auth";
import BackButton from "../components/BackButton";
import { at } from "../components/at";
import { useIsActive } from "../components/transition";

const methodScreens: Record<Method, string> = {
  push: "/verify/push",
  sms: "/verify/code",
  authenticator: "/verify/code",
  email: "/verify/code",
  backup: "/verify/code",
  "security-key": "/verify/key",
};

/** Moves on to the apps by itself, or immediately when tapped. */
export default function Success() {
  const navigate = useNavigate();
  const active = useIsActive();

  // navigate() can change identity between renders, which must not restart the timer.
  const goNext = useRef(() => {});
  goNext.current = () => navigate("/apps", { replace: true });

  useEffect(() => {
    completeMfa();
  }, []);

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => goNext.current(), 1500);
    return () => clearTimeout(timer);
  }, [active]);

  // Undo the sign-in and return to the screen it was approved on.
  function goBack() {
    const method = getSession()?.method ?? "push";
    reopenLogin();
    navigate(methodScreens[method], { replace: true });
  }

  return (
    <>
      <button type="button" className="screen result success" onClick={() => goNext.current()}>
        <svg style={at(0, 0, 252, 405)} viewBox="0 0 252 405" stroke="#fff" strokeWidth="5" fill="none" aria-hidden="true">
          <path d="M43 166 L95 203 M98 203 L189 86" />
        </svg>
        <span className="result-title" style={at(0, 241, 252, 36)}>
          Success
        </span>
        <span className="result-caption" style={at(0, 288, 252, 17)}>
          You’re signed in
        </span>
      </button>
      <BackButton onClick={goBack} />
    </>
  );
}
