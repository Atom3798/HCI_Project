import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inknut-antiqua/latin-400.css";
import "@fontsource/instrument-sans/latin-400.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/screens.css";
import { resetAll } from "./auth";
import App from "./App";

// Demo reset: ?reset works before or after the "#". It is removed from the URL
// afterwards so that a later reload doesn't reset again.
const hashQuery = location.hash.split("?")[1] ?? "";
if (new URLSearchParams(location.search).has("reset") || new URLSearchParams(hashQuery).has("reset")) {
  resetAll();
  history.replaceState(null, "", `${location.pathname}#/`);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
