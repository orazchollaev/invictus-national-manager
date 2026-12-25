/**
 * The FIFA men's ranking "SUM" method (in use since 2018):
 *
 *   P = P_before + I × (W − W_e),  W_e = 1 / (10^(−dr/600) + 1)
 *
 * I is the match importance; W is 1 for a win, 0.5 for a draw, 0 for a loss. A side
 * knocked out of a final tournament's knockout stage does not lose points.
 *
 * Two departures keep the table from drifting over decades. FIFA scores a shootout 0.75
 * for the winner and 0.5 for the loser, which hands out points from nowhere; here the
 * loser takes 0.25, so a shootout gives as much as it takes. And once a season the table
 * is pulled back to the mean it started from, its spread kept near the starting one
 * (`rebalance`): knockout defeats at finals cost nothing, so points would otherwise climb.
 */
import type { Importance } from "../competition/types"

export const IMPORTANCE_WEIGHT: Record<Importance, number> = {
  friendly: 10,
  regional: 10,
  "nations-league": 15,
  "nations-league-finals": 25,
  qualifier: 25,
  continental: 35,
  "continental-ko": 40,
  "world-cup": 50,
  "world-cup-ko": 60,
}

export function expectedResult(points: number, opponent: number): number {
  return 1 / (Math.pow(10, -(points - opponent) / 600) + 1)
}

export interface RankedResult {
  home: number
  away: number
  /** Winner on penalties, when a draw was settled by a shootout. */
  shootout?: "home" | "away"
}

/** New points for both sides after a match. */
export function rankingUpdate(
  home: number,
  away: number,
  result: RankedResult,
  importance: Importance,
  knockout: boolean
): [number, number] {
  const I = IMPORTANCE_WEIGHT[importance]
  let wh: number
  if (result.home > result.away) wh = 1
  else if (result.home < result.away) wh = 0
  else if (result.shootout) wh = result.shootout === "home" ? 0.75 : 0.25
  else wh = 0.5
  const wa = 1 - wh
  const eh = expectedResult(home, away)
  let dh = I * (wh - eh)
  let da = I * (wa - (1 - eh))
  const finalsKnockout =
    knockout &&
    (importance === "continental-ko" ||
      importance === "world-cup-ko" ||
      importance === "nations-league-finals")
  if (finalsKnockout) {
    dh = Math.max(0, dh)
    da = Math.max(0, da)
  }
  return [Math.round((home + dh) * 100) / 100, Math.round((away + da) * 100) / 100]
}

const meanOf = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length)
const sdOf = (xs: number[], m: number) =>
  Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, xs.length))

/** Most a season's rebalance narrows the spread by. */
const MAX_SQUEEZE = 0.03

/**
 * The season's points with their mean moved back to the starting table's (`start`) and,
 * when they have spread wider than it, narrowed by at most 3%. Order never changes.
 */
export function rebalance(points: number[], start: number[]): number[] {
  if (!points.length || !start.length) return points
  const m = meanOf(points)
  const m0 = meanOf(start)
  const sd = sdOf(points, m)
  const sd0 = sdOf(start, m0)
  const k = sd > sd0 ? Math.max(1 - MAX_SQUEEZE, sd0 / sd) : 1
  return points.map((p) => Math.round((m0 + (p - m) * k) * 100) / 100)
}
