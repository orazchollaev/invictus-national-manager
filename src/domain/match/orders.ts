/**
 * Individual instructions and the opposition instruction. Each one moves a player's share
 * of the work, never his ability: a man told to get forward adds to the attack what he
 * takes from the defence and tires sooner, one told to stay back does the opposite. The
 * shifts are small, so an order fits the player to the plan rather than winning the match.
 */
import type { Modifiers } from "../players/style"
import type { OppositionOrder, PlayerOrder } from "./types"

interface OrderEffect {
  /** Multiplies his share of the side's defence, midfield and attack. */
  unit: [number, number, number]
  /** Multiplies his chance of being the shooter. */
  score: number
  /** Multiplies his chance of setting a shot up. */
  assist: number
  /** Multiplies his chance of winning the ball back. */
  tackle: number
  /** Finishing, in ability points: snatched shots are poorer ones. */
  finish: number
  /** Multiplies how fast he tires. */
  drain: number
}

export const ORDER_EFFECTS: Readonly<Record<PlayerOrder, OrderEffect>> = {
  forward: {
    unit: [0.88, 1, 1.12],
    score: 1.35,
    assist: 1.15,
    tackle: 0.85,
    finish: 0,
    drain: 1.12,
  },
  back: { unit: [1.12, 1, 0.85], score: 0.55, assist: 0.85, tackle: 1.15, finish: 0, drain: 0.95 },
  shoot: { unit: [1, 1, 1], score: 1.6, assist: 0.8, tackle: 1, finish: -2, drain: 1 },
  hold: {
    unit: [1.04, 1.04, 0.92],
    score: 0.85,
    assist: 0.95,
    tackle: 1.05,
    finish: 0,
    drain: 0.88,
  },
}

/** How much more often a side shoots from distance for each man told to shoot on sight. */
export const LONG_SHOT_PER_SHOOTER = 0.25

/** What the opposition instruction takes from its target, and what it costs. */
export const OPPOSITION = {
  /** Multiplies the target's strength while he is on the pitch. */
  eff: { mark: 0.92, press: 0.95 },
  /** Multiplies the target's chance of being the shooter. */
  score: { mark: 0.7, press: 0.85 },
  /** Marking a man takes a player out of the midfield. */
  mid: { mark: 0.985, press: 1 },
  /** Closing a man down costs legs. */
  drain: { mark: 1, press: 1.05 },
} as const

/** A player's modifiers with his order applied, as a new object (styles are shared). */
export function withOrder(mod: Modifiers, order: PlayerOrder | undefined): Modifiers {
  if (!order) return mod
  const e = ORDER_EFFECTS[order]
  return {
    ...mod,
    unit: [mod.unit[0] * e.unit[0], mod.unit[1] * e.unit[1], mod.unit[2] * e.unit[2]],
    score: mod.score * e.score,
    assist: mod.assist * e.assist,
    tackle: mod.tackle * e.tackle,
    finish: mod.finish + e.finish,
    drain: mod.drain * e.drain,
  }
}

/** The target's modifiers once he is marked or closed down. */
export function withMarking(mod: Modifiers, kind: OppositionOrder["kind"]): Modifiers {
  return { ...mod, score: mod.score * OPPOSITION.score[kind] }
}
