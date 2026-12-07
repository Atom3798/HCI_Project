import EntryScreen from "../components/EntryScreen";
import { at } from "../components/at";

export default function Sms() {
  return (
    <EntryScreen title="Text message code" heading="Enter your phone number:" submitTo="/verify/code">
      <div className="field" style={at(52, 146, 148, 29)}>
        <input style={at(0, 0, 148, 29)} type="tel" placeholder="(123)-456-7890" aria-label="Phone number" />
      </div>
    </EntryScreen>
  );
}
