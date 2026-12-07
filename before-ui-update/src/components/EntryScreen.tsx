import type { FormEvent, ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "./BackButton";
import TopBar from "./TopBar";
import { at } from "./at";

type Props = { title: string; heading: string; submitTo: string; backTo?: string; children: ReactNode };

/** Shared layout of the SMS, Enter code and Security key screens. */
export default function EntryScreen({ title, heading, submitTo, backTo = "/verify", children }: Props) {
  const navigate = useNavigate();

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    navigate(submitTo);
  }

  return (
    <form className="screen entry" onSubmit={onSubmit} noValidate>
      <TopBar title={title} />
      <BackButton onClick={() => navigate(backTo)} />
      <h2 className="heading center" style={at(0, 118, 252, 20)}>
        {heading}
      </h2>
      {children}
      <button type="submit" className="primary submit" style={at(88, 190, 76, 20)}>
        submit
      </button>
    </form>
  );
}
