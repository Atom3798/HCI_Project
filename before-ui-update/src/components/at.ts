import type { CSSProperties } from "react";

/** Absolute position in artboard px, in the same order as SCREENS.md: x, y, w, h. */
export const at = (x: number, y: number, w?: number, h?: number): CSSProperties => ({
  position: "absolute",
  left: x,
  top: y,
  width: w,
  height: h,
});

/** Same, for right-aligned text that ends `right` px from its parent's right edge. */
export const atRight = (right: number, y: number): CSSProperties => ({ position: "absolute", right, top: y });
