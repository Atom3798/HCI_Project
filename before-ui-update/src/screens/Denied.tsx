import { useNavigate } from "react-router-dom";
import ResultScreen from "../components/ResultScreen";

export default function Denied() {
  const navigate = useNavigate();
  return (
    <ResultScreen
      kind="denied"
      mark="M81 96 L172 213 M81 213 L172 96"
      title="Denied"
      titleY={242}
      caption="Try another method"
      captionY={289}
      next="/verify"
      delayMs={2000}
      onBack={() => navigate("/verify/push", { replace: true })}
    />
  );
}
