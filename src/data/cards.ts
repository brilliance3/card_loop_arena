import type { Card } from "../types/card";

/**
 * Master pool of all cards. Each card uses a stable `id`; runtime copies will
 * get a unique `instanceId` when added to a deck (see deckUtils).
 */
export const ALL_CARDS: Card[] = [
  // ----- BASIC -----
  {
    id: "strike",
    name: "Strike",
    description: "적에게 6 피해를 줍니다.",
    type: "attack",
    cost: 1,
    rarity: "basic",
    effect: { damage: 6 },
  },
  {
    id: "guard",
    name: "Guard",
    description: "방어 5를 얻습니다.",
    type: "skill",
    cost: 1,
    rarity: "basic",
    effect: { block: 5 },
  },
  {
    id: "focus",
    name: "Focus",
    description: "카드 1장을 뽑습니다.",
    type: "skill",
    cost: 0,
    rarity: "basic",
    effect: { draw: 1 },
  },

  // ----- ATTACK / COMMON -----
  {
    id: "heavy_blow",
    name: "Heavy Blow",
    description: "적에게 14 피해를 줍니다.",
    type: "attack",
    cost: 2,
    rarity: "common",
    effect: { damage: 14 },
  },
  {
    id: "quick_jab",
    name: "Quick Jab",
    description: "적에게 3 피해를 줍니다.",
    type: "attack",
    cost: 0,
    rarity: "common",
    effect: { damage: 3 },
  },
  {
    id: "double_slash",
    name: "Double Slash",
    description: "적에게 4 피해를 2회 입힙니다.",
    type: "attack",
    cost: 1,
    rarity: "common",
    effect: { damage: 4, hits: 2 },
  },
  {
    id: "poison_dagger",
    name: "Poison Dagger",
    description: "적에게 4 피해와 독 3을 부여합니다.",
    type: "attack",
    cost: 1,
    rarity: "common",
    effect: { damage: 4, poison: 3 },
  },

  // ----- ATTACK / RARE -----
  {
    id: "finisher",
    name: "Finisher",
    description: "이번 턴 사용한 공격 카드 수 × 5 피해.",
    type: "attack",
    cost: 2,
    rarity: "rare",
    effect: { damage: 5, finisher: true },
  },
  {
    id: "blade_dance",
    name: "Blade Dance",
    description: "0비용 Quick Jab 2장을 손에 추가합니다.",
    type: "skill",
    cost: 1,
    rarity: "rare",
    effect: { generate: { cardId: "quick_jab", count: 2 } },
  },

  // ----- DEFEND / COMMON -----
  {
    id: "iron_wall",
    name: "Iron Wall",
    description: "방어 14를 얻습니다.",
    type: "skill",
    cost: 2,
    rarity: "common",
    effect: { block: 14 },
  },
  {
    id: "counter_stance",
    name: "Counter Stance",
    description: "방어 6을 얻고 다음 공격 피해 +3.",
    type: "skill",
    cost: 1,
    rarity: "common",
    effect: { block: 6, strength: 3 },
  },
  {
    id: "recover",
    name: "Recover",
    description: "HP 5를 회복합니다.",
    type: "skill",
    cost: 1,
    rarity: "common",
    effect: { heal: 5 },
  },
  {
    id: "calm_mind",
    name: "Calm Mind",
    description: "방어 3을 얻고 카드 1장을 뽑습니다.",
    type: "skill",
    cost: 0,
    rarity: "common",
    effect: { block: 3, draw: 1 },
  },

  // ----- SKILL / COMMON -----
  {
    id: "draw_two",
    name: "Draw Two",
    description: "카드 2장을 뽑습니다.",
    type: "skill",
    cost: 1,
    rarity: "common",
    effect: { draw: 2 },
  },
  {
    id: "energy_surge",
    name: "Energy Surge",
    description: "이번 턴 에너지 +1.",
    type: "skill",
    cost: 0,
    rarity: "rare",
    effect: { energyGain: 1, exhaust: true },
  },
  {
    id: "poison_cloud",
    name: "Poison Cloud",
    description: "적에게 독 6을 부여합니다.",
    type: "skill",
    cost: 2,
    rarity: "common",
    effect: { poison: 6 },
  },
  {
    id: "fortify",
    name: "Fortify",
    description: "이번 전투 동안 방어 카드 효과 +1.",
    type: "power",
    cost: 1,
    rarity: "rare",
    effect: { fortify: 1, exhaust: true },
  },

  // ----- EPIC -----
  {
    id: "executioner",
    name: "Executioner",
    description: "적에게 22 피해를 줍니다.",
    type: "attack",
    cost: 3,
    rarity: "epic",
    effect: { damage: 22 },
  },
  {
    id: "phoenix_shield",
    name: "Phoenix Shield",
    description: "방어 12, HP 6 회복, 카드 1장 드로우.",
    type: "skill",
    cost: 2,
    rarity: "epic",
    effect: { block: 12, heal: 6, draw: 1 },
  },
];

export function getCardById(id: string): Card | undefined {
  return ALL_CARDS.find((card) => card.id === id);
}

/** Reward pool: any non-basic card. */
export function getRewardPool(): Card[] {
  return ALL_CARDS.filter((card) => card.rarity !== "basic");
}
