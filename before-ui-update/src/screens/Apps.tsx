import { useNavigate } from "react-router-dom";
import { reopenLogin } from "../auth";
import BackButton from "../components/BackButton";
import Row from "../components/Row";
import TopBar from "../components/TopBar";
import { apps } from "../data/apps";

export default function Apps() {
  const navigate = useNavigate();

  // The guards keep signed-in students out of /verify, so undo the sign-in first.
  function goBack() {
    reopenLogin();
    navigate("/verify");
  }

  return (
    <div className="screen apps">
      <TopBar title="My SFSU apps" />
      <BackButton onClick={goBack} />
      {apps.map((app) => (
        <Row
          key={app.slug}
          variant="app"
          y={app.y}
          label={app.name}
          labelOffset={app.labelY - app.y}
          icon={app.icon}
          onClick={() => navigate(`/apps/${app.slug}`)}
        />
      ))}
    </div>
  );
}
