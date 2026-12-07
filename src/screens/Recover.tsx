import { useNavigate } from "react-router-dom";
import { setMethod } from "../auth";
import BackButton from "../components/BackButton";
import Icon from "../components/Icon";
import Row from "../components/Row";
import TopBar from "../components/TopBar";
import { at } from "../components/at";

const bring = ["Your SF State ID number", "A photo ID", "The email you sign in with"];

/** For students who can't use any of their methods, for example after losing their phone. */
export default function Recover() {
  const navigate = useNavigate();

  function enterBackupCode() {
    setMethod("backup");
    navigate("/verify/code", { state: { backTo: "/recover" } });
  }

  return (
    <div className="screen recover">
      <TopBar title="Account recovery" />
      <BackButton onClick={() => navigate("/verify")} />
      <div className="badge" style={at(94, 52, 64, 64)} />
      <Icon name="key" strokeWidth={2} style={at(112, 70, 28, 28)} />
      <h2 className="heading center" style={at(0, 130, 252, 17)}>
        Lost your phone?
      </h2>
      <p className="helper" style={at(26, 152, 200, 26)}>
        Use a backup code you saved, or ask SFSU ITS to reset your methods.
      </p>
      <Row variant="large" y={192} label="Use a backup code" icon="hash" onClick={enterBackupCode} />
      <section className="card" style={at(9, 250, 233, 128)}>
        <h3 className="heading" style={at(14, 13)}>
          Contact SFSU ITS
        </h3>
        <p className="recover-text" style={at(14, 35, 205)}>
          They’ll check it’s really you. Have these ready:
        </p>
        <ul className="recover-list" style={at(14, 68, 205)}>
          {bring.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
