import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "./BackButton";
import Field from "./Field";
import Icon, { type IconName } from "./Icon";
import TopBar from "./TopBar";
import { at } from "./at";

type Props = {
  title: string;
  icon: IconName;
  heading: string;
  helper: string;
  field?: {
    label: string;
    input: InputHTMLAttributes<HTMLInputElement>;
    isValid: (value: string) => boolean;
    error: string;
    onValid?: (value: string) => void;
  };
  tip: { question: string; answer: string };
  submitTo: string;
  backTo?: string;
};

/** Shared layout of the SMS, Enter code and Security key screens. */
export default function EntryScreen({
  title,
  icon,
  heading,
  helper,
  field,
  tip,
  submitTo,
  backTo = "/verify",
}: Props) {
  const navigate = useNavigate();
  const [invalid, setInvalid] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = event.currentTarget.querySelector("input");
    if (field && input && !field.isValid(input.value)) {
      setInvalid(true);
      input.focus();
      return;
    }
    if (input) field?.onValid?.(input.value);
    navigate(submitTo);
  }

  return (
    <form className="screen entry" onSubmit={onSubmit} noValidate>
      <TopBar title={title} />
      <BackButton onClick={() => navigate(backTo)} />
      <div className="badge" style={at(94, 52, 64, 64)} />
      <Icon name={icon} strokeWidth={2} style={at(112, 70, 28, 28)} />
      <h2 className="heading center" style={at(0, 130, 252, 17)}>
        {heading}
      </h2>
      <p className="helper" style={at(36, 152, 180, 26)}>
        {helper}
      </p>
      {field && (
        <Field
          {...field.input}
          box={[52, 190, 148, 30]}
          name="entry"
          label={field.label}
          error={invalid ? field.error : undefined}
          onChange={() => setInvalid(false)}
        />
      )}
      <button type="submit" className="primary" style={at(52, field ? 244 : 194, 148, 30)}>
        Submit
      </button>
      <div className="tip" style={at(26, 322, 200, 52)}>
        <strong>{tip.question}</strong>
        <span>{tip.answer}</span>
      </div>
    </form>
  );
}
