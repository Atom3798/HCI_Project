import { useNavigate } from "react-router-dom";
import { reopenLogin } from "../auth";
import BackButton from "../components/BackButton";
import Icon from "../components/Icon";
import Row from "../components/Row";
import TopBar from "../components/TopBar";
import { at } from "../components/at";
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
      <button
        type="button"
        className="account"
        style={at(208, 0, 44, 31)}
        onClick={() => navigate("/security")}
        aria-label="Security"
      >
        <Icon name="user" strokeWidth={2.2} style={at(14, 7, 17, 17)} />
      </button>
      {apps.map((app) => (
        <Row
          key={app.slug}
          variant="app"
          y={app.y}
          label={app.name}
          icon={app.icon}
          onClick={() => navigate(`/apps/${app.slug}`)}
        />
      ))}
    </div>
  );
}
