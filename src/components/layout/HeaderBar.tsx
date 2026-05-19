interface HeaderBarProps {
  stage: number;
  totalStages: number;
  score: number;
}

export default function HeaderBar({
  stage,
  totalStages,
  score,
}: HeaderBarProps) {
  return (
    <div className="flex items-center justify-between px-4 pt-4 pb-2 text-sm">
      <div className="font-display tracking-wider text-arena-accent">
        Stage {stage}/{totalStages}
      </div>
      <div className="text-slate-300">
        Score <span className="text-arena-gold font-bold">{score}</span>
      </div>
    </div>
  );
}
