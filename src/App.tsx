
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Menu from "./pages/game/Menu.tsx";
//import Game from "./components/Game";
//import Garage from "./components/Garage";
import Statistics from "./components/Statistics";
import Settings from "./components/Settings";

function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Menu />} />
            <Route path="/settings" element={<Settings/>}></Route>
            <Route path="/statistics" element={<Statistics/>}></Route>
        </Routes>
      </BrowserRouter>
  );
}

export default App;