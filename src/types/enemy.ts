export type EnemyIntentType = "attack" | "defend" | "buff" | "debuff";

export interface EnemyIntent {
  type: EnemyIntentType;
  /** Numerical magnitude: damage, block, poison stacks, etc. */
  value: number;
  /** Optional hit count for multi-hit attacks. */
  hits?: number;
  /** Secondary effect (e.g. attack + apply poison) */
  poison?: number;
  vulnerable?: number;
  description: string;
}

export interface Enemy {
  id: string;
  name: string;
  hp: number;
  maxHp: number;
  block: number;
  poison: number;
  vulnerable: number;
  intents: EnemyIntent[];
  currentIntentIndex: number;
}

export interface EnemyTemplate {
  id: string;
  name: string;
  maxHp: number;
  intents: EnemyIntent[];
}
