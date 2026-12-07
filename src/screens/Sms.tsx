import EntryScreen from "../components/EntryScreen";

export default function Sms() {
  return (
    <EntryScreen
      title="Text message code"
      icon="message"
      heading="Enter your phone number"
      helper="We’ll text you a 6-digit code to finish signing in."
      field={{
        label: "Phone number",
        input: { type: "tel", autoComplete: "tel", placeholder: "(123)-456-7890" },
        isValid: (value) => value.replace(/\D/g, "").length >= 10,
        error: "Enter a 10-digit phone number",
      }}
      tip={{ question: "Can’t get texts?", answer: "Go back and choose another method." }}
      submitTo="/verify/code"
    />
  );
}
