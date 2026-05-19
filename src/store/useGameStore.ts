import { create } from "zustand";
import type { Card } from "../types/card";
import type { Enemy } from "../types/enemy";
import type {
  FloatingNumber,
  GamePhase,
  GameSnapshot,
  PlayerState,
} from "../types/game";
import { ENEMY_TEMPLATES, STAGE_ORDER, TOTAL_STAGES } from "../data/enemies";
import { getCardById } from "../data/cards";
import { getStarterDeck } from "../data/starterDeck";
import {
  discardHand,
  drawCards,
  instantiateCard,
  instantiateDeck,
} from "../game/deckUtils";
import { applyDamageToTarget, calculateAttackDamage } from "../game/cardEffects";
import {
  advanceIntent,
  currentIntent,
  spawnEnemy,
} from "../game/enemyAI";
import { rollRewardCards } from "../game/rewardUtils";
import { shuffleCards, generateId } from "../utils/random";
import { saveHighScore } from "../utils/storage";

const DEFAULT_PLAYER: PlayerState = {
  hp: 50,
  maxHp: 50,
  block: 0,
  energy: 3,
  maxEnergy: 3,
  poison: 0,
  strength: 0,
  fortify: 0,
  nextAttackBonus: 0,
};

interface GameStoreState extends GameSnapshot {
  startGame: () => void;
  startBattle: () => void;
  playCard: (instanceId: string) => void;
  endTurn: () => void;
  chooseReward: (instanceId: string | null) => void;
  resetGame: () => void;
  clearFloating: (id: string) => void;
}

function emptyState(): GameSnapshot {
  return {
    phase: "home",
    stage: 0,
    turn: 0,
    attackPlaysThisTurn: 0,
    player: { ...DEFAULT_PLAYER },
    enemy: null,
    drawPile: [],
    hand: [],
    discardPile: [],
    exhaustPile: [],
    masterDeck: [],
    rewards: [],
    score: 0,
    floatingNumbers: [],
    log: [],
  };
}

function pushFloating(
  list: FloatingNumber[],
  fn: Omit<FloatingNumber, "id">
): FloatingNumber[] {
  return [...list, { ...fn, id: generateId() }];
}

function appendLog(log: string[], line: string): string[] {
  return [...log, line].slice(-25);
}

export const useGameStore = create<GameStoreState>((set, get) => ({
  ...emptyState(),

  startGame: () => {
    const masterDeck = instantiateDeck(getStarterDeck());
    set({
      ...emptyState(),
      masterDeck,
      stage: 1,
      score: 0,
    });
    get().startBattle();
  },

  resetGame: () => {
    set(emptyState());
  },

  startBattle: () => {
    const { stage, masterDeck } = get();
    const enemyId = STAGE_ORDER[Math.min(stage - 1, TOTAL_STAGES - 1)];
    const template = ENEMY_TEMPLATES.find((e) => e.id === enemyId);
    if (!template) return;
    const enemy: Enemy = spawnEnemy(template);

    const drawPile = shuffleCards(masterDeck);
    const player: PlayerState = {
      ...get().player,
      block: 0,
      energy: get().player.maxEnergy,
      poison: 0,
      strength: 0,
      fortify: 0,
      nextAttackBonus: 0,
    };

    set({
      phase: "battle",
      turn: 1,
      attackPlaysThisTurn: 0,
      enemy,
      player,
      drawPile,
      hand: [],
      discardPile: [],
      exhaustPile: [],
      rewards: [],
      floatingNumbers: [],
      log: appendLog([], `Stage ${stage} — ${enemy.name} 등장!`),
    });

    // Initial draw of 5.
    const drawResult = drawCards(5, {
      drawPile: get().drawPile,
      hand: get().hand,
      discardPile: get().discardPile,
    });
    set({ ...drawResult });
  },

  playCard: (instanceId: string) => {
    const state = get();
    if (state.phase !== "battle" || !state.enemy) return;
    const card = state.hand.find((c) => c.instanceId === instanceId);
    if (!card) return;
    if (state.player.energy < card.cost) return;

    let player = { ...state.player };
    let enemy: Enemy = { ...state.enemy };
    let hand = state.hand.filter((c) => c.instanceId !== instanceId);
    let discardPile = [...state.discardPile];
    let exhaustPile = [...state.exhaustPile];
    let drawPile = [...state.drawPile];
    let floating = [...state.floatingNumbers];
    let log = [...state.log];
    let attackPlaysThisTurn = state.attackPlaysThisTurn;

    player.energy -= card.cost;

    // Attack
    if (card.type === "attack" || card.effect.damage) {
      const effect = card.effect;
      let baseDamage = effect.damage ?? 0;
      if (effect.finisher) {
        baseDamage = (effect.damage ?? 0) * (attackPlaysThisTurn + 1);
      }
      const hits = effect.hits ?? 1;
      let totalDealt = 0;
      for (let i = 0; i < hits; i += 1) {
        const dmg = calculateAttackDamage(
          baseDamage,
          player.strength,
          player.nextAttackBonus,
          enemy.vulnerable
        );
        const result = applyDamageToTarget(dmg, enemy.hp, enemy.block);
        enemy.hp = result.hp;
        enemy.block = result.block;
        totalDealt += result.damageTaken;
        floating = pushFloating(floating, {
          target: "enemy",
          value: result.damageTaken,
          kind: "damage",
        });
        // Consume the bonus only on the first hit of a multi-hit attack.
        if (i === 0) player.nextAttackBonus = 0;
      }
      if (totalDealt > 0) {
        log = appendLog(log, `${card.name} → ${enemy.name}에게 ${totalDealt} 피해.`);
      }
      attackPlaysThisTurn += 1;
      // Apply poison riders on the attack card.
      if (card.effect.poison) {
        enemy.poison += card.effect.poison;
        log = appendLog(log, `${enemy.name}에 독 ${card.effect.poison} 부여.`);
      }
    } else if (card.effect.poison) {
      // Pure poison skill (Poison Cloud).
      enemy.poison += card.effect.poison;
      log = appendLog(log, `${enemy.name}에 독 ${card.effect.poison} 부여.`);
    }

    // Block (defense), boosted by fortify
    if (card.effect.block) {
      const blockGain = card.effect.block + player.fortify;
      player.block += blockGain;
      floating = pushFloating(floating, {
        target: "player",
        value: blockGain,
        kind: "block",
      });
      log = appendLog(log, `${card.name} → 방어 +${blockGain}.`);
    }

    // Heal
    if (card.effect.heal) {
      const before = player.hp;
      player.hp = Math.min(player.maxHp, player.hp + card.effect.heal);
      const healed = player.hp - before;
      if (healed > 0) {
        floating = pushFloating(floating, {
          target: "player",
          value: healed,
          kind: "heal",
        });
        log = appendLog(log, `${card.name} → HP +${healed}.`);
      }
    }

    // Energy gain
    if (card.effect.energyGain) {
      player.energy += card.effect.energyGain;
      log = appendLog(log, `${card.name} → 에너지 +${card.effect.energyGain}.`);
    }

    // Strength buff for next attack (Counter Stance)
    if (card.effect.strength) {
      player.nextAttackBonus += card.effect.strength;
      log = appendLog(log, `${card.name} → 다음 공격 피해 +${card.effect.strength}.`);
    }

    // Vulnerable (debuff)
    if (card.effect.vulnerable) {
      enemy.vulnerable += card.effect.vulnerable;
    }

    // Fortify (combat-long defense buff)
    if (card.effect.fortify) {
      player.fortify += card.effect.fortify;
      log = appendLog(log, `방어 카드 효과가 ${card.effect.fortify} 강화됨.`);
    }

    // Generate cards into hand (Blade Dance)
    if (card.effect.generate) {
      const tpl = getCardById(card.effect.generate.cardId);
      if (tpl) {
        for (let i = 0; i < card.effect.generate.count; i += 1) {
          hand = [...hand, { ...instantiateCard(tpl), cost: 0 }];
        }
      }
    }

    // Card draw — do this last; mutate state via the drawCards helper.
    if (card.effect.draw) {
      const result = drawCards(card.effect.draw, {
        drawPile,
        hand,
        discardPile,
      });
      drawPile = result.drawPile;
      hand = result.hand;
      discardPile = result.discardPile;
    }

    // Send the played card to discard or exhaust.
    if (card.effect.exhaust) {
      exhaustPile.push(card);
    } else {
      discardPile.push(card);
    }

    // Win check?
    if (enemy.hp <= 0) {
      const stageScore = 50 + state.stage * 25 + Math.max(0, player.hp);
      const newScore = state.score + stageScore;
      log = appendLog(log, `${enemy.name} 처치! +${stageScore}점.`);
      // Last stage → victory; otherwise → reward.
      if (state.stage >= TOTAL_STAGES) {
        saveHighScore(newScore);
        set({
          phase: "victory",
          enemy,
          player,
          hand,
          discardPile,
          drawPile,
          exhaustPile,
          attackPlaysThisTurn,
          floatingNumbers: floating,
          log,
          score: newScore,
        });
        return;
      }
      set({
        phase: "reward",
        enemy,
        player,
        hand,
        discardPile,
        drawPile,
        exhaustPile,
        attackPlaysThisTurn,
        floatingNumbers: floating,
        log,
        score: newScore,
        rewards: rollRewardCards(),
      });
      return;
    }

    set({
      enemy,
      player,
      hand,
      discardPile,
      drawPile,
      exhaustPile,
      attackPlaysThisTurn,
      floatingNumbers: floating,
      log,
    });
  },

  endTurn: () => {
    const state = get();
    if (state.phase !== "battle" || !state.enemy) return;

    // 1) End of player turn — apply poison to enemy.
    let enemy = { ...state.enemy };
    let log = [...state.log];
    let floating = [...state.floatingNumbers];

    if (enemy.poison > 0) {
      const before = enemy.hp;
      const result = applyDamageToTarget(enemy.poison, enemy.hp, 0);
      enemy.hp = result.hp;
      const dealt = before - enemy.hp;
      floating = pushFloating(floating, {
        target: "enemy",
        value: dealt,
        kind: "poison",
      });
      log = appendLog(log, `${enemy.name}이(가) 독 피해 ${dealt}을(를) 입음.`);
      enemy.poison = Math.max(0, enemy.poison - 1);
    }

    // Enemy could die from poison.
    if (enemy.hp <= 0) {
      const stageScore = 50 + state.stage * 25 + Math.max(0, state.player.hp);
      const newScore = state.score + stageScore;
      log = appendLog(log, `${enemy.name} 처치! +${stageScore}점.`);
      if (state.stage >= TOTAL_STAGES) {
        saveHighScore(newScore);
        set({
          phase: "victory",
          enemy,
          floatingNumbers: floating,
          log,
          score: newScore,
        });
        return;
      }
      set({
        phase: "reward",
        enemy,
        floatingNumbers: floating,
        log,
        score: newScore,
        rewards: rollRewardCards(),
      });
      return;
    }

    // 2) Discard remaining hand.
    const discarded = discardHand({
      hand: state.hand,
      discardPile: state.discardPile,
    });

    // 3) Enemy acts based on current intent.
    let player = { ...state.player };
    const intent = currentIntent(enemy);
    if (intent.type === "attack") {
      const hits = intent.hits ?? 1;
      for (let i = 0; i < hits; i += 1) {
        const dmg = intent.value; // enemies use raw value
        const result = applyDamageToTarget(dmg, player.hp, player.block);
        player.hp = result.hp;
        player.block = result.block;
        floating = pushFloating(floating, {
          target: "player",
          value: result.damageTaken,
          kind: "damage",
        });
      }
      log = appendLog(
        log,
        `${enemy.name}의 ${intent.description} — 받은 피해 처리됨.`
      );
      if (intent.poison) {
        player.poison += intent.poison;
        log = appendLog(log, `${enemy.name}이(가) 독 ${intent.poison} 부여.`);
      }
      if (intent.vulnerable) {
        // Player vulnerability not modeled — treat as next-attack-bonus loss.
        player.nextAttackBonus = Math.max(0, player.nextAttackBonus - 2);
      }
    } else if (intent.type === "defend") {
      enemy.block += intent.value;
      floating = pushFloating(floating, {
        target: "enemy",
        value: intent.value,
        kind: "block",
      });
      log = appendLog(log, `${enemy.name}이(가) 방어 +${intent.value}.`);
    } else if (intent.type === "debuff") {
      if (intent.poison) {
        player.poison += intent.poison;
        log = appendLog(log, `${enemy.name}이(가) 독 ${intent.poison} 부여.`);
      }
      if (intent.vulnerable) {
        player.nextAttackBonus = Math.max(0, player.nextAttackBonus - 1);
        log = appendLog(log, `${enemy.name}이(가) 취약 부여.`);
      }
    } else if (intent.type === "buff") {
      enemy.block += intent.value;
    }

    // Check player death.
    if (player.hp <= 0) {
      saveHighScore(state.score);
      set({
        phase: "defeat",
        player,
        enemy,
        floatingNumbers: floating,
        log: appendLog(log, "패배..."),
        ...discarded,
      });
      return;
    }

    // 4) Apply poison to player (after enemy attack settles).
    if (player.poison > 0) {
      const before = player.hp;
      const result = applyDamageToTarget(player.poison, player.hp, 0);
      player.hp = result.hp;
      const dealt = before - player.hp;
      if (dealt > 0) {
        floating = pushFloating(floating, {
          target: "player",
          value: dealt,
          kind: "poison",
        });
        log = appendLog(log, `독 피해 ${dealt}을(를) 입음.`);
      }
      player.poison = Math.max(0, player.poison - 1);

      if (player.hp <= 0) {
        saveHighScore(state.score);
        set({
          phase: "defeat",
          player,
          enemy,
          floatingNumbers: floating,
          log: appendLog(log, "패배..."),
          ...discarded,
        });
        return;
      }
    }

    // 5) Advance enemy intent.
    enemy = advanceIntent(enemy);

    // 6) Start of player's next turn: refresh energy, reset block, draw 5.
    player.block = 0;
    player.energy = player.maxEnergy;

    let drawPile = state.drawPile;
    let hand: Card[] = discarded.hand;
    let discardPile = discarded.discardPile;
    const drawResult = drawCards(5, { drawPile, hand, discardPile });
    drawPile = drawResult.drawPile;
    hand = drawResult.hand;
    discardPile = drawResult.discardPile;

    set({
      player,
      enemy,
      drawPile,
      hand,
      discardPile,
      turn: state.turn + 1,
      attackPlaysThisTurn: 0,
      floatingNumbers: floating,
      log,
    });
  },

  chooseReward: (instanceId: string | null) => {
    const state = get();
    let masterDeck = state.masterDeck;
    if (instanceId) {
      const picked = state.rewards.find((c) => c.instanceId === instanceId);
      if (picked) {
        masterDeck = [...masterDeck, picked];
      }
    }
    // Heal a tiny bit between battles.
    const player: PlayerState = {
      ...state.player,
      hp: Math.min(state.player.maxHp, state.player.hp + 5),
      block: 0,
      energy: state.player.maxEnergy,
      poison: 0,
      strength: 0,
      fortify: 0,
      nextAttackBonus: 0,
    };

    set({
      masterDeck,
      rewards: [],
      stage: state.stage + 1,
      player,
    });
    get().startBattle();
  },

  clearFloating: (id: string) => {
    set({
      floatingNumbers: get().floatingNumbers.filter((f) => f.id !== id),
    });
  },
}));

export type { GameStoreState };

export function setPhase(phase: GamePhase) {
  useGameStore.setState({ phase });
}
