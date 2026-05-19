import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeaderBar from "../components/layout/HeaderBar";
import RewardCardPicker from "../components/reward/RewardCardPicker";
import { useGameStore } from "../store/useGameStore";
import { TOTAL_STAGES } from "../data/enemies";

export default function RewardPage() {
  const navigate = useNavigate();
  const { phase, stage, score, rewards, chooseReward } = useGameStore();

  useEffect(() => {
    if (phase === "battle") navigate("/game");
    if (phase === "home") navigate("/");
  }, [phase, navigate]);

  const handlePick = (instanceId: string | null) => {
    chooseReward(instanceId);
    navigate("/game");
  };

  return (
    <div className="flex flex-col flex-1">
      <HeaderBar stage={stage} totalStages={TOTAL_STAGES} score={score} />
      <div className="flex-1 flex items-center justify-center py-6">
        <RewardCardPicker cards={rewards} onPick={handlePick} />
      </div>
    </div>
  );
}
