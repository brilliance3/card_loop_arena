import type { Enemy, EnemyIntent, EnemyTemplate } from "../types/enemy";

export function spawnEnemy(template: EnemyTemplate): Enemy {
  return {
    id: template.id,
    name: template.name,
    hp: template.maxHp,
    maxHp: template.maxHp,
    block: 0,
    poison: 0,
    vulnerable: 0,
    intents: template.intents,
    currentIntentIndex: 0,
  };
}

export function currentIntent(enemy: Enemy): EnemyIntent {
  return enemy.intents[enemy.currentIntentIndex % enemy.intents.length];
}

export function advanceIntent(enemy: Enemy): Enemy {
  return {
    ...enemy,
    currentIntentIndex: (enemy.currentIntentIndex + 1) % enemy.intents.length,
  };
}
