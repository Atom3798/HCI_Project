import type { InputHTMLAttributes } from "react";
import { at } from "./at";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  box: [x: number, y: number, w: number, h: number];
  name: string;
  label: string;
  error?: string;
};

/** Input with an error line under it. The space for the line is always reserved by the layout. */
export default function Field({ box: [x, y, w, h], name, label, error, ...input }: Props) {
  const errorId = `${name}-error`;
  return (
    <>
      <label className={`field ${error ? "invalid" : ""}`} style={at(x, y, w, h)}>
        <input
          {...input}
          style={at(8, 0, w - 16, h)}
          name={name}
          aria-label={label}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
        />
      </label>
      {error && (
        <p className="field-error" id={errorId} role="alert" style={at(0, y + h + 3, 252)}>
          {error}
        </p>
      )}
    </>
  );
}
