/**
 * What keeps the football world moving over decades.
 *
 * Generations: now and then a nation's academies turn out a golden generation —
 * three or four intakes in a row a cut above the usual — or a lean one. Each
 * intake used to draw its players on its own, so no year was ever better than
 * another and twenty seasons on every nation looked the same.
 *
 * Eras: a nation's academy level (`youthLevel`) follows its federation's standing
 * and a slow, random football culture of its own (`trend`), within a wide band
 * around where it started. Success can lift a small nation for good, and a
 * giant that stops winning can fade. It moves a point a year at most, so no
 * country is transformed overnight.
 */
import type { NationDef } from "../core/types"
import { clamp, gauss, type Rng } from "../core/rng"
import type { Generation, NationState } from "./types"

export const ERA_TUNING = {
  /** Yearly chance of a golden generation starting, once the last one is over. */
  goldenChance: 0.06,
  /** Yearly chance of a lean one. */
  leanChance: 0.05,
  /** Quiet years after a generation before the next can start. */
  rest: 6,
  /** How far the academy level can move from where the nation started. */
  band: 18,
  /** Most the academy level moves in a year. */
  step: 1,
  /** Academy points the football culture is worth at its strongest. */
  trendWeight: 8,
  /** Generations a nation remembers. */
  history: 8,
} as const

const T = ERA_TUNING

/** The academy level's bounds for a nation: a wide band around where it started. */
export function youthBand(def: Pick<NationDef, "youthLevel">): [number, number] {
  return [Math.max(1, def.youthLevel - T.band), Math.min(100, def.youthLevel + T.band)]
}

/** The generation coming through in `year`, if any. */
export function generationIn(n: NationState, year: number): Generation | null {
  const g = n.generations?.at(-1)
  return g && g.from <= year && year <= g.until ? g : null
}

/** Peak ability added to this year's intake by the generation coming through. */
export function generationBoost(n: NationState, year: number): number {
  return generationIn(n, year)?.boost ?? 0
}

/**
 * At the turn of the year: maybe a new generation starts coming through. Returns
 * it when one does, so the news can tell.
 */
export function rollGeneration(n: NationState, year: number, rng: Rng): Generation | null {
  const last = n.generations?.at(-1)
  // Draw both numbers every year, so one nation's luck does not shift the rest.
  const roll = rng()
  const size = rng()
  if (last && year <= last.until + T.rest) return null
  let g: Generation | null = null
  if (roll < T.goldenChance)
    g = {
      kind: "golden",
      boost: 3 + Math.round(size * 3),
      from: year,
      until: year + 2 + (size < 0.5 ? 0 : 1),
    }
  else if (roll < T.goldenChance + T.leanChance)
    g = {
      kind: "lean",
      boost: -2 - Math.round(size * 2),
      from: year,
      until: year + 1 + (size < 0.5 ? 0 : 1),
    }
  if (!g) return null
  const list = (n.generations ??= [])
  list.push(g)
  if (list.length > T.history) list.shift()
  return g
}

/** The football culture's slow random walk, once a year: −1 … +1. */
export function driftTrend(n: NationState, rng: Rng) {
  n.trend = Math.round(clamp((n.trend ?? 0) * 0.92 + gauss(rng, 0, 0.18), -1, 1) * 100) / 100
}

/** Chance that one of this year's youngsters is a wonderkid: higher in a golden year. */
export function wonderChance(n: NationState, year: number): number {
  return generationIn(n, year)?.kind === "golden" ? 0.1 : 0.04
}
