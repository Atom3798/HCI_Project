import { useEffect, useState } from "react";
import { Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import Guard, { redirectFor } from "./Guard";
import { ActiveContext, TRANSITION_MS } from "./transition";
import Login from "../screens/Login";
import Verify from "../screens/Verify";
import Push from "../screens/Push";
import Sms from "../screens/Sms";
import Code from "../screens/Code";
import SecurityKey from "../screens/SecurityKey";
import Denied from "../screens/Denied";
import Success from "../screens/Success";
import Apps from "../screens/Apps";
import AppScreen from "../screens/AppScreen";

type Layer = { id: number; pathname: string; transition: "none" | "dissolve" | "slide" };

/**
 * Renders the current route, and keeps the previous screen mounted underneath
 * while the new one animates in. Guards apply only to the current location.
 */
export default function ScreenStack() {
  const { pathname, state } = useLocation();
  const navigationType = useNavigationType();
  const [layers, setLayers] = useState<Layer[]>([]);
  const current = layers.at(-1);

  if (current?.pathname !== pathname && !redirectFor(pathname)) {
    const slide = navigationType !== "POP" && state?.transition === "slide";
    const transition = !current ? "none" : slide ? "slide" : "dissolve";
    const next: Layer = { id: (current?.id ?? 0) + 1, pathname, transition };
    setLayers(current ? [current, next] : [next]);
  }

  useEffect(() => {
    const timer = setTimeout(() => setLayers((all) => (all.length > 1 ? all.slice(-1) : all)), TRANSITION_MS + 20);
    return () => clearTimeout(timer);
  }, [current?.id]);

  return (
    <>
      <Guard pathname={pathname} />
      {layers.map((layer) => {
        const active = layer === current;
        const animation = `${active ? "enter" : "exit"}-${current?.transition}`;
        return (
          <div key={layer.id} className={`layer ${animation}`} inert={!active}>
            <ActiveContext value={active}>
              <Routes location={layer.pathname}>
                <Route path="/" element={<Login />} />
                <Route path="/verify" element={<Verify />} />
                <Route path="/verify/push" element={<Push />} />
                <Route path="/verify/sms" element={<Sms />} />
                <Route path="/verify/code" element={<Code />} />
                <Route path="/verify/key" element={<SecurityKey />} />
                <Route path="/denied" element={<Denied />} />
                <Route path="/success" element={<Success />} />
                <Route path="/apps" element={<Apps />} />
                <Route path="/apps/:slug" element={<AppScreen />} />
              </Routes>
            </ActiveContext>
          </div>
        );
      })}
    </>
  );
}
