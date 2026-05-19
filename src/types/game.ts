import type { Card } from "./card";
import type { Enemy } from "./enemy";

export type GamePhase =
  | "home"
  | "battle"
  | "reward"
  | "deck"
  | "victory"
  | "defeat";

export interface PlayerState {
  hp: number;
  maxHp: number;
  block: number;
  energy: number;
  maxEnergy: number;
  poison: number;
  strength: number;
  /** Bonus block added to every defend card this combat. */
  fortify: number;
  /** Damage bonus on next attack (Counter Stance etc.). */
  nextAttackBonus: number;
}

export interface FloatingNumber {
  id: string;
  target: "player" | "enemy";
  value: number;
  kind: "damage" | "block" | "heal" | "poison";
}

export interface GameSnapshot {
  phase: GamePhase;
  stage: number;
  turn: number;
  attackPlaysThisTurn: number;
  player: PlayerState;
  enemy: Enemy | null;
  drawPile: Card[];
  hand: Card[];
  discardPile: Card[];
  exhaustPile: Card[];
  masterDeck: Card[];
  rewards: Card[];
  score: number;
  floatingNumbers: FloatingNumber[];
  log: string[];
}
