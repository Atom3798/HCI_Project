import { HashRouter } from "react-router-dom";
import Phone from "./components/Phone";
import ScreenStack from "./components/ScreenStack";

export default function App() {
  return (
    <HashRouter>
      <Phone>
        <ScreenStack />
      </Phone>
    </HashRouter>
  );
}
