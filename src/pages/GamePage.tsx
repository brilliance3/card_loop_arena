import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeaderBar from "../components/layout/HeaderBar";
import PlayerPanel from "../components/battle/PlayerPanel";
import EnemyPanel from "../components/battle/EnemyPanel";
import CardHand from "../components/card/CardHand";
import EndTurnButton from "../components/battle/EndTurnButton";
import BattleLog from "../components/battle/BattleLog";
import { useGameStore } from "../store/useGameStore";
import { TOTAL_STAGES } from "../data/enemies";
import { incrementRuns } from "../utils/storage";

export default function GamePage() {
  const navigate = useNavigate();
  const {
    phase,
    stage,
    score,
    player,
    enemy,
    hand,
    drawPile,
    discardPile,
    floatingNumbers,
    log,
    playCard,
    endTurn,
    clearFloating,
  } = useGameStore();

  // Route changes based on phase.
  useEffect(() => {
    if (phase === "reward") navigate("/reward");
    if (phase === "victory" || phase === "defeat") {
      incrementRuns();
      navigate("/result");
    }
    if (phase === "home") navigate("/");
  }, [phase, navigate]);

  if (!enemy) return null;

  return (
    <div className="flex flex-col flex-1 select-none">
      <HeaderBar stage={stage} totalStages={TOTAL_STAGES} score={score} />
      <EnemyPanel
        enemy={enemy}
        floating={floatingNumbers}
        onFloatingDone={clearFloating}
      />
      <PlayerPanel
        player={player}
        floating={floatingNumbers}
        onFloatingDone={clearFloating}
        drawCount={drawPile.length}
        discardCount={discardPile.length}
      />
      <BattleLog lines={log} />
      <div className="flex-1" />
      <CardHand hand={hand} energy={player.energy} onPlay={playCard} />
      <EndTurnButton onClick={endTurn} />
    </div>
  );
}
