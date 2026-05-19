import type { Card } from "../../types/card";
import CardView from "./CardView";

interface CardHandProps {
  hand: Card[];
  energy: number;
  onPlay: (instanceId: string) => void;
}

export default function CardHand({ hand, energy, onPlay }: CardHandProps) {
  if (hand.length === 0) {
    return (
      <div className="px-4 py-6 text-center text-slate-400 text-sm">
        손에 카드가 없습니다.
      </div>
    );
  }
  return (
    <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-2 pt-3">
      {hand.map((card) => {
        const disabled = card.cost > energy;
        return (
          <CardView
            key={card.instanceId}
            card={card}
            size="md"
            disabled={disabled}
            onClick={() => {
              if (!disabled && card.instanceId) onPlay(card.instanceId);
            }}
          />
        );
      })}
    </div>
  );
}
