import Icon, { type IconName } from "./Icon";
import { at, atRight } from "./at";

// Offsets from the card's top-left corner. The card is always at x 9, 233 wide.
const variants = {
  large: { h: 46, tile: [10, 9, 28], icon: [16, 15, 16], stroke: 2, label: [48, 15, 150, 17], chevron: [215, 11] },
  small: { h: 30, tile: [7, 5, 20], icon: [11, 9, 12], stroke: 2.2, label: [37, 8, 150, 14], chevron: [215, 6] },
  app: { h: 31, tile: [6, 5, 22], icon: [11, 10, 13], stroke: 2.2, label: [36, 7, 150, 16], chevron: [213, 5] },
} as const;

type Props = {
  variant: keyof typeof variants;
  y: number;
  label: string;
  /** Second line under the label (large rows) */
  note?: string;
  /** Current setting, shown before the chevron */
  value?: string;
  icon: IconName;
  onClick: () => void;
};

export default function Row({ variant, y, label, note, value, icon, onClick }: Props) {
  const v = variants[variant];
  return (
    <button type="button" className={`card row row-${variant}`} style={at(9, y, 233, v.h)} onClick={onClick}>
      <span className="row-tile" style={at(v.tile[0], v.tile[1], v.tile[2], v.tile[2])} />
      <Icon name={icon} strokeWidth={v.stroke} style={at(v.icon[0], v.icon[1], v.icon[2], v.icon[2])} />
      <span className="row-label" style={at(v.label[0], v.label[1] - (note ? 7 : 0), v.label[2], v.label[3])}>
        {label}
      </span>{" "}
      {note && (
        <span className="row-note" style={at(v.label[0], v.label[1] + 11)}>
          {note}
        </span>
      )}
      {value && (
        <span className="row-value" style={atRight(28, v.label[1] + 2)}>
          {value}
        </span>
      )}
      <span className="row-chevron" style={at(v.chevron[0], v.chevron[1])} aria-hidden="true">
        ›
      </span>
    </button>
  );
}
