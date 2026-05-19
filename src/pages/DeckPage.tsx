import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import CardView from "../components/card/CardView";
import { useGameStore } from "../store/useGameStore";
import { getStarterDeck } from "../data/starterDeck";
import { instantiateDeck } from "../game/deckUtils";

export default function DeckPage() {
  const navigate = useNavigate();
  const masterDeck = useGameStore((s) => s.masterDeck);
  const phase = useGameStore((s) => s.phase);

  // If the player has never started, show the starter deck preview (memoized
  // so instance ids don't change every render).
  const starterPreview = useMemo(() => instantiateDeck(getStarterDeck()), []);
  const deckToShow = masterDeck.length > 0 ? masterDeck : starterPreview;

  return (
    <div className="flex flex-col flex-1">
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="font-display tracking-widest text-arena-accent">
          나의 덱 ({deckToShow.length})
        </div>
        <Button
          variant="ghost"
          onClick={() => navigate(phase === "battle" ? "/game" : "/")}
        >
          닫기
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="grid grid-cols-3 gap-3">
          {deckToShow.map((card) => (
            <CardView
              key={card.instanceId}
              card={card}
              size="sm"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
