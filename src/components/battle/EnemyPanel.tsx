import { AnimatePresence, motion } from "framer-motion";
import type { Enemy } from "../../types/enemy";
import type { FloatingNumber } from "../../types/game";
import { currentIntent } from "../../game/enemyAI";

interface EnemyPanelProps {
  enemy: Enemy;
  floating: FloatingNumber[];
  onFloatingDone: (id: string) => void;
}

const FLOAT_COLOR: Record<FloatingNumber["kind"], string> = {
  damage: "text-rose-300",
  block: "text-sky-300",
  heal: "text-emerald-300",
  poison: "text-emerald-400",
};

function intentIcon(type: string): string {
  switch (type) {
    case "attack":
      return "⚔️";
    case "defend":
      return "🛡";
    case "debuff":
      return "☠";
    case "buff":
      return "✨";
    default:
      return "?";
  }
}

export default function EnemyPanel({
  enemy,
  floating,
  onFloatingDone,
}: EnemyPanelProps) {
  const hpPct = Math.max(0, Math.min(1, enemy.hp / enemy.maxHp));
  const intent = currentIntent(enemy);
  const enemyFloating = floating.filter((f) => f.target === "enemy");

  return (
    <div className="relative mx-3 mt-3 rounded-2xl border border-slate-700 bg-gradient-to-b from-slate-900/80 to-arena-panel/70 px-3 py-3 backdrop-blur shadow-card">
      <div className="flex items-center justify-between text-sm">
        <div className="font-display tracking-widest">{enemy.name}</div>
        <div className="text-slate-300 text-xs">
          HP {enemy.hp}/{enemy.maxHp}
        </div>
      </div>
      <div className="mt-1 h-2 rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-rose-500 to-rose-700"
          style={{ width: `${hpPct * 100}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-center">
        <div className="w-24 h-24 rounded-full bg-gradient-to-b from-slate-700 to-slate-900 border-4 border-rose-900 flex items-center justify-center text-4xl shadow-card">
          {enemy.id === "boss" ? "👑" : "👹"}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-slate-200">
          <span className="text-lg">{intentIcon(intent.type)}</span>
          <span>{intent.description}</span>
        </div>
        <div className="flex gap-1">
          {enemy.block > 0 && (
            <span className="px-1.5 py-0.5 rounded bg-sky-600/80 text-white">
              🛡 {enemy.block}
            </span>
          )}
          {enemy.poison > 0 && (
            <span className="px-1.5 py-0.5 rounded bg-emerald-600/80 text-white">
              ☠ {enemy.poison}
            </span>
          )}
          {enemy.vulnerable > 0 && (
            <span className="px-1.5 py-0.5 rounded bg-rose-600/80 text-white">
              취약 {enemy.vulnerable}
            </span>
          )}
        </div>
      </div>

      <AnimatePresence>
        {enemyFloating.map((fn) => (
          <motion.div
            key={fn.id}
            initial={{ opacity: 1, y: 0, scale: 1.1 }}
            animate={{ opacity: 0, y: -60, scale: 1 }}
            transition={{ duration: 1.0 }}
            onAnimationComplete={() => onFloatingDone(fn.id)}
            className={`pointer-events-none absolute left-1/2 -translate-x-1/2 top-12 font-bold text-3xl drop-shadow ${
              FLOAT_COLOR[fn.kind]
            }`}
          >
            {fn.kind === "heal" ? `+${fn.value}` : `-${fn.value}`}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
