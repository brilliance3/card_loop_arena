import { motion } from "framer-motion";
import type { Card } from "../../types/card";

interface CardViewProps {
  card: Card;
  disabled?: boolean;
  selected?: boolean;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  showCost?: boolean;
}

function typeColor(type: Card["type"]): string {
  switch (type) {
    case "attack":
      return "from-rose-700 via-rose-600 to-red-900";
    case "skill":
      return "from-sky-700 via-blue-600 to-slate-900";
    case "power":
      return "from-fuchsia-700 via-purple-600 to-violet-900";
    case "curse":
      return "from-slate-700 via-slate-600 to-slate-900";
    case "special":
      return "from-emerald-600 via-emerald-700 to-emerald-900";
  }
}

function rarityBorder(rarity: Card["rarity"]): string {
  switch (rarity) {
    case "epic":
      return "border-2 border-arena-gold shadow-[0_0_18px_rgba(250,204,21,0.5)]";
    case "rare":
      return "border-2 border-violet-400 shadow-[0_0_14px_rgba(167,139,250,0.5)]";
    case "common":
      return "border border-slate-400";
    case "basic":
    default:
      return "border border-slate-600";
  }
}

const SIZE_CLASSES: Record<NonNullable<CardViewProps["size"]>, string> = {
  sm: "w-20 h-28 text-[10px]",
  md: "w-24 h-36 text-xs",
  lg: "w-32 h-48 text-sm",
};

export default function CardView({
  card,
  disabled,
  selected,
  onClick,
  size = "md",
  showCost = true,
}: CardViewProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={disabled ? undefined : { scale: 0.95 }}
      animate={selected ? { y: -10 } : { y: 0 }}
      className={`relative shrink-0 rounded-2xl bg-gradient-to-b ${typeColor(
        card.type
      )} ${rarityBorder(card.rarity)} ${SIZE_CLASSES[size]} ${
        disabled ? "opacity-50" : "hover:brightness-110"
      } text-white text-left flex flex-col justify-between p-2 shadow-card`}
    >
      {showCost && (
        <div className="absolute -top-2 -left-2 w-7 h-7 rounded-full bg-slate-900 border border-slate-300 text-white flex items-center justify-center font-bold text-sm shadow">
          {card.cost}
        </div>
      )}
      <div className="font-display font-bold leading-tight pr-1 pt-1 text-shadow">
        {card.name}
      </div>
      <div className="leading-snug text-white/90">{card.description}</div>
      <div className="text-[10px] uppercase tracking-widest opacity-70 self-end">
        {card.type}
      </div>
    </motion.button>
  );
}
