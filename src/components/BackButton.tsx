import { at } from "./at";

type Props = { label?: string; onClick: () => void };

export default function BackButton({ label = "Back", onClick }: Props) {
  return (
    <button type="button" className="back" style={at(0, 0, 56, 31)} onClick={onClick}>
      <span style={at(10, 9)}>‹ {label}</span>
    </button>
  );
}
