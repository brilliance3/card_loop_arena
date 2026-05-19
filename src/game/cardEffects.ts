/**
 * Pure helpers that compute how damage/block flow between attacker and defender.
 * No state mutation here — the Zustand store applies the results.
 */

export function calculateAttackDamage(
  baseDamage: number,
  strength: number,
  nextAttackBonus: number,
  targetVulnerable: number
): number {
  let dmg = baseDamage + strength + nextAttackBonus;
  if (targetVulnerable > 0) {
    dmg = Math.floor(dmg * 1.5);
  }
  return Math.max(0, dmg);
}

export interface DamageResult {
  hp: number;
  block: number;
  damageTaken: number;
}

export function applyDamageToTarget(
  damage: number,
  currentHp: number,
  currentBlock: number
): DamageResult {
  const remainingBlock = Math.max(0, currentBlock - damage);
  const unblocked = Math.max(0, damage - currentBlock);
  const remainingHp = Math.max(0, currentHp - unblocked);
  return {
    hp: remainingHp,
    block: remainingBlock,
    damageTaken: unblocked,
  };
}
