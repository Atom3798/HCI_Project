import { createContext, useContext } from "react";

/** Keep in sync with --transition in tokens.css. */
export const TRANSITION_MS = 300;

/** Pass to navigate() for the screen changes that slide instead of dissolving. */
export const SLIDE = { state: { transition: "slide" } };

/** False while a screen is only still mounted because it is animating out. */
export const ActiveContext = createContext(true);
export const useIsActive = () => useContext(ActiveContext);
