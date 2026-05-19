interface BattleLogProps {
  lines: string[];
}

export default function BattleLog({ lines }: BattleLogProps) {
  const last = lines.slice(-2);
  if (last.length === 0) return null;
  return (
    <div className="px-4 py-1 text-[11px] text-slate-400 truncate">
      {last.map((line, idx) => (
        <div key={idx} className="truncate">
          • {line}
        </div>
      ))}
    </div>
  );
}
