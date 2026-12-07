import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { completeMfa, getSession, reopenLogin, type Method } from "../auth";
import ResultScreen from "../components/ResultScreen";

const methodScreens: Record<Method, string> = {
  push: "/verify/push",
  sms: "/verify/code",
  authenticator: "/verify/code",
  email: "/verify/code",
  backup: "/verify/code",
  "security-key": "/verify/key",
};

export default function Success() {
  const navigate = useNavigate();

  useEffect(() => {
    completeMfa();
  }, []);

  // Undo the sign-in and return to the screen it was approved on.
  function goBack() {
    const method = getSession()?.method ?? "push";
    reopenLogin();
    navigate(methodScreens[method], { replace: true });
  }

  return (
    <ResultScreen
      kind="success"
      mark="M43 166 L95 203 M98 203 L189 86"
      title="Success"
      titleY={241}
      caption="You’re signed in"
      captionY={288}
      next="/apps"
      delayMs={1500}
      onBack={goBack}
    />
  );
}
