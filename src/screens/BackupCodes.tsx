import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import TopBar from "../components/TopBar";
import { at } from "../components/at";
import { getSettings, renewBackupCodes } from "../settings";

export default function BackupCodes() {
  const navigate = useNavigate();
  const [codes, setCodes] = useState(() => getSettings().backupCodes);
  const [renewed, setRenewed] = useState(false);

  function renew() {
    setCodes(renewBackupCodes());
    setRenewed(true);
  }

  return (
    <div className="screen backup-codes">
      <TopBar title="Backup codes" />
      <BackButton onClick={() => navigate("/security")} />
      <h2 className="heading center" style={at(0, 54, 252, 17)}>
        {codes.length ? "Save these codes" : "No codes left"}
      </h2>
      <p className="helper" style={at(26, 77, 200)}>
        Use one to sign in if you lose your phone. Each code works once.
      </p>
      <ul>
        {codes.map((code, i) => (
          <li key={code} className="card code" style={at(16 + (i % 2) * 113, 122 + Math.floor(i / 2) * 46, 107, 38)}>
            {code.slice(0, 3)} {code.slice(3)}
          </li>
        ))}
      </ul>
      <p className="codes-status" role="status" style={at(0, 266, 252)}>
        {renewed && "Your new codes are ready"}
      </p>
      <button type="button" className="primary" style={at(52, 290, 148, 30)} onClick={renew}>
        Get new codes
      </button>
      <p className="helper" style={at(26, 330, 200)}>
        Your old codes will stop working.
      </p>
    </div>
  );
}
