import type { Card, CardRarity } from "../types/card";
import { getRewardPool } from "../data/cards";
import { randomChoice } from "../utils/random";
import { instantiateCard } from "./deckUtils";

const RARITY_WEIGHTS: Record<Exclude<CardRarity, "basic">, number> = {
  common: 70,
  rare: 25,
  epic: 5,
};

function rollRarity(): Exclude<CardRarity, "basic"> {
  const total = Object.values(RARITY_WEIGHTS).reduce((a, b) => a + b, 0);
  let roll = Math.random() * total;
  for (const [rarity, weight] of Object.entries(RARITY_WEIGHTS)) {
    roll -= weight;
    if (roll <= 0) return rarity as Exclude<CardRarity, "basic">;
  }
  return "common";
}

/**
 * Roll 3 unique reward cards based on rarity weights.
 */
export function rollRewardCards(): Card[] {
  const pool = getRewardPool();
  const picks: Card[] = [];
  const usedIds = new Set<string>();
  // Try up to 30 rolls to find 3 unique cards.
  for (let attempts = 0; picks.length < 3 && attempts < 30; attempts += 1) {
    const rarity = rollRarity();
    const candidates = pool.filter((c) => c.rarity === rarity);
    if (candidates.length === 0) continue;
    const card = randomChoice(candidates);
    if (!usedIds.has(card.id)) {
      usedIds.add(card.id);
      picks.push(card);
    }
  }
  // Fallback: pad from full pool if rarity rolls failed.
  while (picks.length < 3) {
    const card = randomChoice(pool);
    if (!usedIds.has(card.id)) {
      usedIds.add(card.id);
      picks.push(card);
    }
  }
  return picks.map(instantiateCard);
}
