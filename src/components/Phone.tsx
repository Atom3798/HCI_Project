import { useEffect, useState, type ReactNode } from "react";

const WIDTH = 252;
const HEIGHT = 405;
const MARGIN = 12;
const MAX_SCALE = 2.2;

const fitScale = () =>
  Math.min((innerWidth - 2 * MARGIN) / WIDTH, (innerHeight - 2 * MARGIN) / HEIGHT, MAX_SCALE);

/** The 252×405 Figma artboard, scaled to the viewport. */
export default function Phone({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(fitScale);

  useEffect(() => {
    const onResize = () => setScale(fitScale());
    addEventListener("resize", onResize);
    return () => removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="page">
      <div style={{ width: WIDTH * scale, height: HEIGHT * scale }}>
        <div className="phone" style={{ transform: `scale(${scale})` }}>
          {children}
        </div>
      </div>
    </div>
  );
}
