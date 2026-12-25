/**
 * The quick simulation of a youth match: a score drawn from the two sides' strength,
 * extra time and a shootout when a knockout match is level, and who of the named
 * players scored. No minute-by-minute engine and no report: a youth tournament plays
 * dozens of these in a day on a phone, and keeps only the score and the scorers.
 */
import type { Player } from "@/domain/core/types"
import { clamp, type Rng } from "@/domain/core/rng"
import { positionGroup } from "@/domain/players/ability"
import type { YouthMatch } from "./types"

export const YOUTH_SIM = {
  /** Goals a side expects against an equal one. */
  base: 1.3,
  /** How fast expected goals grow with each point of strength over the other side. */
  slope: 0.055,
  /** Strength points a host gains at home. */
  hostEdge: 2.5,
  /** Players who come off the bench in a match. */
  subs: 3,
  /** A penalty in a shootout goes in this often. */
  penalty: 0.76,
}

function poisson(rng: Rng, lambda: number): number {
  const limit = Math.exp(-lambda)
  let k = 0
  let p = rng()
  while (p > limit && k < 12) {
    k++
    p *= rng()
  }
  return k
}

/** Expected goals of a side of strength `own` against `opp`. */
export function expectedGoals(own: number, opp: number): number {
  return clamp(YOUTH_SIM.base * Math.exp((own - opp) * YOUTH_SIM.slope), 0.15, 4.5)
}

function shootout(rng: Rng): [number, number] {
  let h = 0
  let a = 0
  for (let i = 0; i < 5; i++) {
    if (rng() < YOUTH_SIM.penalty) h++
    if (rng() < YOUTH_SIM.penalty) a++
  }
  for (let i = 0; h === a && i < 20; i++) {
    if (rng() < YOUTH_SIM.penalty) h++
    if (rng() < YOUTH_SIM.penalty) a++
  }
  if (h === a) h++
  return [h, a]
}

const SCORING: Record<string, number> = { GK: 0.02, DEF: 1, MID: 3, FWD: 6 }

/** Who takes part: the eleven (listed first in the squad) and a few from the bench. */
function lineup(squad: Player[], rng: Rng): Player[] {
  const xi = squad.slice(0, 11)
  const bench = squad.slice(11)
  for (let i = 0; i < YOUTH_SIM.subs && bench.length; i++)
    xi.push(bench.splice(Math.floor(rng() * bench.length), 1)[0])
  return xi
}

const weight = (pos: Player["pos"], ca: number) =>
  SCORING[positionGroup(pos)] * Math.max(0.2, (ca / 60) ** 2)

/**
 * Who scored each goal. A side short of named youngsters fills its eleven with
 * academy players the game does not follow: their goals have no name.
 */
function scorers(players: Player[], side: YouthSide, goals: number, rng: Rng): string[] {
  const out: string[] = []
  const unnamed = Math.max(0, 11 - Math.min(11, side.squad.length)) * weight("CM", side.filler)
  const named = players.map((p) => weight(p.pos, p.ca))
  const total = unnamed + named.reduce((s, v) => s + v, 0)
  for (let i = 0; i < goals && total > 0; i++) {
    let roll = rng() * total - unnamed
    if (roll < 0) continue
    for (let k = 0; k < players.length; k++) {
      roll -= named[k]
      if (roll < 0 || k === players.length - 1) {
        out.push(players[k].id)
        break
      }
    }
  }
  return out
}

export interface YouthSide {
  /** The named players, the eleven first. */
  squad: Player[]
  power: number
  host: boolean
  /** Ability of the academy players who make up the numbers. */
  filler: number
}

/**
 * Play a youth match: sets its score (and shootout) and scorers, and returns who
 * took part on each side.
 */
export function simYouthMatch(
  m: YouthMatch,
  home: YouthSide,
  away: YouthSide,
  knockout: boolean,
  rng: Rng
): { home: Player[]; away: Player[] } {
  const hp = home.power + (home.host ? YOUTH_SIM.hostEdge : 0)
  const ap = away.power + (away.host ? YOUTH_SIM.hostEdge : 0)
  const lh = expectedGoals(hp, ap)
  const la = expectedGoals(ap, hp)
  let h = poisson(rng, lh)
  let a = poisson(rng, la)
  if (knockout && h === a) {
    h += poisson(rng, lh / 3)
    a += poisson(rng, la / 3)
    if (h === a) m.p = shootout(rng)
  }
  m.r = [h, a]
  const ph = lineup(home.squad, rng)
  const pa = lineup(away.squad, rng)
  m.sh = scorers(ph, home, h, rng)
  m.sa = scorers(pa, away, a, rng)
  return { home: ph, away: pa }
}

/** The side that went through from a knockout match, once played. */
export function youthWinner(m: YouthMatch): string | undefined {
  if (!m.r) return undefined
  if (m.r[0] !== m.r[1]) return m.r[0] > m.r[1] ? m.h : m.a
  if (m.p) return m.p[0] > m.p[1] ? m.h : m.a
  return undefined
}
