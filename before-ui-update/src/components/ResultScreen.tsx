import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "./BackButton";
import { at } from "./at";
import { useIsActive } from "./transition";

type Props = {
  kind: "denied" | "success";
  mark: string;
  title: string;
  titleY: number;
  caption: string;
  captionY: number;
  next: string;
  delayMs: number;
  onBack: () => void;
};

/** Full-color result that moves on by itself, or immediately when tapped. */
export default function ResultScreen({ kind, mark, title, titleY, caption, captionY, next, delayMs, onBack }: Props) {
  const navigate = useNavigate();
  const active = useIsActive();

  // navigate() can change identity between renders, which must not restart the timer.
  const goNext = useRef(() => {});
  goNext.current = () => navigate(next, { replace: true });

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => goNext.current(), delayMs);
    return () => clearTimeout(timer);
  }, [active, delayMs]);

  return (
    <>
      <button type="button" className={`screen result ${kind}`} onClick={() => goNext.current()}>
        <svg style={at(0, 0, 252, 405)} viewBox="0 0 252 405" stroke="#fff" strokeWidth="5" fill="none" aria-hidden="true">
          <path d={mark} />
        </svg>
        <span className="result-title" style={at(0, titleY, 252, 36)}>
          {title}
        </span>
        <span className="result-caption" style={at(0, captionY, 252, 17)}>
          {caption}
        </span>
      </button>
      <BackButton onClick={onBack} />
    </>
  );
}
