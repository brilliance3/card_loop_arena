import { Routes, Route, Navigate } from "react-router-dom";
import MobileFrame from "./components/layout/MobileFrame";
import HomePage from "./pages/HomePage";
import GamePage from "./pages/GamePage";
import RewardPage from "./pages/RewardPage";
import DeckPage from "./pages/DeckPage";
import ResultPage from "./pages/ResultPage";

function App() {
  return (
    <MobileFrame>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/game" element={<GamePage />} />
        <Route path="/reward" element={<RewardPage />} />
        <Route path="/deck" element={<DeckPage />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MobileFrame>
  );
}

export default App;
