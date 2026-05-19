import type { Card } from "../types/card";
import { generateId, shuffleCards } from "../utils/random";

/** Wrap a template card with a unique instance id (so duplicates work). */
export function instantiateCard(card: Card): Card {
  return { ...card, instanceId: generateId() };
}

export function instantiateDeck(cards: Card[]): Card[] {
  return cards.map(instantiateCard);
}

export interface DrawResult {
  drawPile: Card[];
  hand: Card[];
  discardPile: Card[];
}

/**
 * Draw `count` cards. If the draw pile runs out, the discard pile is shuffled
 * back into the draw pile (Slay-the-Spire style).
 */
export function drawCards(
  count: number,
  state: { drawPile: Card[]; hand: Card[]; discardPile: Card[] }
): DrawResult {
  let drawPile = [...state.drawPile];
  let hand = [...state.hand];
  let discardPile = [...state.discardPile];

  for (let i = 0; i < count; i += 1) {
    if (drawPile.length === 0) {
      if (discardPile.length === 0) break;
      drawPile = shuffleCards(discardPile);
      discardPile = [];
    }
    const drawn = drawPile.shift();
    if (!drawn) break;
    hand.push(drawn);
  }

  return { drawPile, hand, discardPile };
}

/** Move all cards in `hand` to the discard pile. */
export function discardHand(state: {
  hand: Card[];
  discardPile: Card[];
}): { hand: Card[]; discardPile: Card[] } {
  return {
    hand: [],
    discardPile: [...state.discardPile, ...state.hand],
  };
}
