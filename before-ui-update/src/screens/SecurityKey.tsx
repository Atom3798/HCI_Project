import EntryScreen from "../components/EntryScreen";
import { at } from "../components/at";

export default function SecurityKey() {
  return (
    <EntryScreen title="Security key" heading="Tap your security key" submitTo="/success">
      <p className="key-helper" style={at(36, 147, 180, 26)}>
        Hold your key near the top of your phone, or plug it in.
      </p>
    </EntryScreen>
  );
}
