interface EnergyBarProps {
  energy: number;
  maxEnergy: number;
}

export default function EnergyBar({ energy, maxEnergy }: EnergyBarProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs uppercase tracking-widest text-arena-accent">
        Energy
      </span>
      <div className="flex gap-1">
        {Array.from({ length: Math.max(maxEnergy, energy) }).map((_, i) => (
          <div
            key={i}
            className={`w-4 h-4 rounded-full border-2 ${
              i < energy
                ? "bg-arena-gold border-arena-gold shadow-[0_0_8px_rgba(250,204,21,0.6)]"
                : "bg-transparent border-slate-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
