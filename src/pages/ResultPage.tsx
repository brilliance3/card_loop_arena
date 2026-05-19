import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/common/Button";
import { useGameStore } from "../store/useGameStore";
import { loadHighScore } from "../utils/storage";

export default function ResultPage() {
  const navigate = useNavigate();
  const { phase, score, masterDeck, resetGame, startGame } = useGameStore();
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    setHighScore(loadHighScore());
  }, [score]);

  useEffect(() => {
    if (phase === "battle") navigate("/game");
    if (phase === "reward") navigate("/reward");
  }, [phase, navigate]);

  const isVictory = phase === "victory";

  return (
    <div className="flex flex-col flex-1 items-center justify-between px-6 py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mt-6"
      >
        <div className="text-6xl mb-4">{isVictory ? "🏆" : "💀"}</div>
        <h1 className="font-display text-3xl tracking-widest">
          {isVictory ? "VICTORY" : "DEFEAT"}
        </h1>
        <p className="mt-2 text-slate-300 text-sm">
          {isVictory
            ? "Arena Lord를 격파했습니다!"
            : "다시 도전해보세요."}
        </p>
      </motion.div>

      <div className="w-full bg-arena-panel/70 rounded-2xl border border-slate-700 p-4 my-6">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">이번 점수</span>
          <span className="font-display text-arena-gold text-2xl">{score}</span>
        </div>
        <div className="flex items-center justify-between text-sm mt-2">
          <span className="text-slate-400">최고 점수</span>
          <span className="text-white">{highScore}</span>
        </div>
        <div className="flex items-center justify-between text-sm mt-2">
          <span className="text-slate-400">최종 덱 카드</span>
          <span className="text-white">{masterDeck.length}장</span>
        </div>
      </div>

      <div className="w-full flex flex-col gap-3">
        <Button
          variant="gold"
          fullWidth
          onClick={() => {
            startGame();
            navigate("/game");
          }}
        >
          다시 시작
        </Button>
        <Button
          variant="ghost"
          fullWidth
          onClick={() => {
            resetGame();
            navigate("/");
          }}
        >
          홈으로
        </Button>
      </div>
    </div>
  );
}
