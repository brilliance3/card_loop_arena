import type { EnemyTemplate } from "../types/enemy";

export const ENEMY_TEMPLATES: EnemyTemplate[] = [
  {
    id: "slime",
    name: "Slime",
    maxHp: 28,
    intents: [
      { type: "attack", value: 6, description: "공격 6" },
      { type: "attack", value: 5, description: "공격 5" },
      { type: "defend", value: 4, description: "방어 4" },
    ],
  },
  {
    id: "goblin",
    name: "Goblin",
    maxHp: 32,
    intents: [
      { type: "attack", value: 4, hits: 2, description: "공격 4 ×2" },
      { type: "attack", value: 7, description: "공격 7" },
      { type: "defend", value: 5, description: "방어 5" },
    ],
  },
  {
    id: "shield_guard",
    name: "Shield Guard",
    maxHp: 40,
    intents: [
      { type: "defend", value: 8, description: "방어 8" },
      { type: "attack", value: 8, description: "공격 8" },
      { type: "attack", value: 7, description: "공격 7 + 방어 4" },
      { type: "defend", value: 4, description: "방어 4" },
    ],
  },
  {
    id: "poison_bug",
    name: "Poison Bug",
    maxHp: 30,
    intents: [
      { type: "debuff", value: 0, poison: 3, description: "독 3 부여" },
      { type: "attack", value: 5, description: "공격 5" },
      { type: "attack", value: 6, poison: 2, description: "공격 6 + 독 2" },
    ],
  },
  {
    id: "wraith",
    name: "Wraith",
    maxHp: 38,
    intents: [
      { type: "attack", value: 9, description: "공격 9" },
      { type: "debuff", value: 0, vulnerable: 2, description: "취약 2 부여" },
      { type: "attack", value: 6, description: "공격 6" },
    ],
  },
  {
    id: "boss",
    name: "Arena Lord",
    maxHp: 85,
    intents: [
      { type: "attack", value: 10, description: "공격 10" },
      { type: "defend", value: 12, description: "방어 12" },
      { type: "debuff", value: 0, vulnerable: 2, description: "취약 2 부여" },
      { type: "attack", value: 18, description: "공격 18" },
    ],
  },
];

export function getEnemyTemplate(id: string): EnemyTemplate | undefined {
  return ENEMY_TEMPLATES.find((enemy) => enemy.id === id);
}

/**
 * Stage-by-stage encounter table. Stage 1..5 are normal, stage 6 is boss.
 */
export const STAGE_ORDER: string[] = [
  "slime",
  "goblin",
  "poison_bug",
  "shield_guard",
  "wraith",
  "boss",
];

export const TOTAL_STAGES = STAGE_ORDER.length;
