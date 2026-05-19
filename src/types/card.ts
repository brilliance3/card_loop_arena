export type CardType = "attack" | "skill" | "power" | "curse" | "special";

export type CardRarity = "basic" | "common" | "rare" | "epic";

export interface CardEffect {
  damage?: number;
  hits?: number;
  block?: number;
  heal?: number;
  draw?: number;
  poison?: number;
  energyGain?: number;
  vulnerable?: number;
  strength?: number;
  /** Special flag: damage = attacks played this turn * damage. */
  finisher?: boolean;
  /** Generate temporary 0-cost copies (e.g., Blade Dance). */
  generate?: {
    cardId: string;
    count: number;
  };
  /** Buff all defend cards this combat by +N block. */
  fortify?: number;
  /** Card is exhausted after play. */
  exhaust?: boolean;
}

export interface Card {
  id: string;
  /** Unique runtime instance id. */
  instanceId?: string;
  name: string;
  description: string;
  type: CardType;
  cost: number;
  rarity: CardRarity;
  effect: CardEffect;
  upgraded?: boolean;
}
