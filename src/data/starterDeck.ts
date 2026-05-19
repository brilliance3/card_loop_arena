import type { Card } from "../types/card";
import { getCardById } from "./cards";

/**
 * Returns the starter master deck (10 cards): 5 Strike, 4 Guard, 1 Focus.
 * Note: This returns the raw template cards; deckUtils will assign instanceIds.
 */
export function getStarterDeck(): Card[] {
  const strike = getCardById("strike")!;
  const guard = getCardById("guard")!;
  const focus = getCardById("focus")!;
  return [
    ...Array(5).fill(strike),
    ...Array(4).fill(guard),
    focus,
  ];
}
