import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/common/Button";
import { useGameStore } from "../store/useGameStore";
import { loadHighScore, loadRuns } from "../utils/storage";
import { useEffect, useState } from "react";

export default function HomePage() {
  const navigate = useNavigate();
  const startGame = useGameStore((s) => s.startGame);
  const [highScore, setHighScore] = useState(0);
  const [runs, setRuns] = useState(0);

  useEffect(() => {
    setHighScore(loadHighScore());
    setRuns(loadRuns());
  }, []);

  const onStart = () => {
    startGame();
    navigate("/game");
  };

  return (
    <div className="flex flex-col items-center justify-between flex-1 px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center"
      >
        <div className="text-6xl mb-4">⚔️</div>
        <h1 className="font-display text-3xl tracking-[0.3em] text-center text-white">
          CARD LOOP
        </h1>
        <h2 className="font-display text-2xl tracking-[0.3em] text-arena-accent">
          ARENA
        </h2>
        <p className="mt-4 text-center text-sm text-slate-300">
          짧고 강렬한 모바일 덱빌딩 카드 보드게임
        </p>
      </motion.div>

      <div className="w-full flex flex-col gap-3">
        <Button variant="gold" fullWidth onClick={onStart}>
          ▶ Start Game
        </Button>
        <Button variant="ghost" fullWidth onClick={() => navigate("/deck")}>
          내 덱 보기
        </Button>
        <div className="mt-2 flex items-center justify-between text-xs text-slate-400 px-2">
          <span>최고 점수: <span className="text-arena-gold font-bold">{highScore}</span></span>
          <span>플레이 횟수: {runs}</span>
        </div>
      </div>
    </div>
  );
}
