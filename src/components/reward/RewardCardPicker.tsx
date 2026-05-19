import { useState } from "react";
import type { Card } from "../../types/card";
import CardView from "../card/CardView";
import Button from "../common/Button";

interface RewardCardPickerProps {
  cards: Card[];
  onPick: (instanceId: string | null) => void;
}

export default function RewardCardPicker({
  cards,
  onPick,
}: RewardCardPickerProps) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center gap-6 px-4">
      <div className="font-display text-xl text-arena-gold tracking-widest">
        보상 카드
      </div>
      <div className="flex gap-3 justify-center">
        {cards.map((card) => (
          <CardView
            key={card.instanceId}
            card={card}
            size="md"
            selected={selected === card.instanceId}
            onClick={() => setSelected(card.instanceId ?? null)}
          />
        ))}
      </div>
      <div className="w-full flex flex-col gap-3">
        <Button
          variant="gold"
          fullWidth
          disabled={!selected}
          onClick={() => onPick(selected)}
        >
          이 카드를 덱에 추가
        </Button>
        <Button variant="ghost" fullWidth onClick={() => onPick(null)}>
          건너뛰기
        </Button>
      </div>
    </div>
  );
}
