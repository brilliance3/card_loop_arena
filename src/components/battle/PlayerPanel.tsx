import { AnimatePresence, motion } from "framer-motion";
import type { FloatingNumber, PlayerState } from "../../types/game";
import EnergyBar from "./EnergyBar";

interface PlayerPanelProps {
  player: PlayerState;
  floating: FloatingNumber[];
  onFloatingDone: (id: string) => void;
  drawCount: number;
  discardCount: number;
}

const FLOAT_COLOR: Record<FloatingNumber["kind"], string> = {
  damage: "text-rose-300",
  block: "text-sky-300",
  heal: "text-emerald-300",
  poison: "text-emerald-400",
};

export default function PlayerPanel({
  player,
  floating,
  onFloatingDone,
  drawCount,
  discardCount,
}: PlayerPanelProps) {
  const hpPct = Math.max(0, Math.min(1, player.hp / player.maxHp));
  const playerFloating = floating.filter((f) => f.target === "player");

  return (
    <div className="mx-3 mt-2 rounded-2xl bg-arena-panel/70 border border-slate-700 px-3 py-2 backdrop-blur">
      <div className="relative flex items-center justify-between text-xs">
        <div className="flex flex-col gap-1 w-1/2">
          <div className="flex items-center justify-between">
            <span className="font-display tracking-wider">YOU</span>
            <span className="text-slate-300">
              HP {player.hp}/{player.maxHp}
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600"
              style={{ width: `${hpPct * 100}%` }}
            />
          </div>
        </div>

        <div className="flex flex-col items-end gap-1">
          <EnergyBar energy={player.energy} maxEnergy={player.maxEnergy} />
          <div className="flex gap-2 text-[11px] text-slate-300">
            {player.block > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-sky-600/80 text-white">
                🛡 {player.block}
              </span>
            )}
            {player.poison > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-emerald-600/80 text-white">
                ☠ {player.poison}
              </span>
            )}
            {player.fortify > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-violet-600/80 text-white">
                +{player.fortify} 방어
              </span>
            )}
            {player.nextAttackBonus > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-rose-600/80 text-white">
                +{player.nextAttackBonus} 다음 공격
              </span>
            )}
          </div>
        </div>

        <AnimatePresence>
          {playerFloating.map((fn) => (
            <motion.div
              key={fn.id}
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.9 }}
              onAnimationComplete={() => onFloatingDone(fn.id)}
              className={`pointer-events-none absolute left-1/4 top-0 font-bold text-lg ${
                FLOAT_COLOR[fn.kind]
              }`}
            >
              {fn.kind === "heal" ? `+${fn.value}` : `-${fn.value}`}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
        <span>Draw {drawCount}</span>
        <span>Discard {discardCount}</span>
      </div>
    </div>
  );
}
