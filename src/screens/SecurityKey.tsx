import EntryScreen from "../components/EntryScreen";

export default function SecurityKey() {
  return (
    <EntryScreen
      title="Security key"
      icon="key"
      heading="Tap your security key"
      helper="Hold your key near the top of your phone, or plug it in."
      tip={{ question: "Don’t have your key?", answer: "Go back and choose another method." }}
      submitTo="/success"
    />
  );
}
