import type { FixtureEvent } from "@/domain/competition/types"
import type { MatchEvent, MatchEventKind } from "@/domain/match/types"

/** How much each kind of event says about who is on top. */
const WEIGHT: Partial<Record<MatchEventKind, number>> = {
  attack: 1,
  corner: 1,
  "free-kick": 0.5,
  "shot-wide": 1.5,
  "shot-blocked": 1.5,
  "shot-saved": 2,
  "big-chance-missed": 3,
  woodwork: 3,
  "penalty-awarded": 3,
  goal: 4,
  "pen-goal": 4,
}

/** Minutes of play the bar looks back over. */
const WINDOW = 10

/**
 * Who is on top over the last ten minutes, from −1 (all away) to 1 (all home): attacks,
 * shots and goals, the newest counting most. 0 when nothing has happened.
 */
export function momentum(events: readonly MatchEvent[]): number {
  let home = 0
  let away = 0
  const now = events.length ? events[events.length - 1].minute : 0
  for (let i = events.length - 1; i >= 0; i--) {
    const e = events[i]
    const age = now - e.minute
    if (age >= WINDOW) break
    const w = WEIGHT[e.kind]
    if (!w || !e.side) continue
    const v = w * (1 - age / WINDOW)
    if (e.side === "home") home += v
    else away += v
  }
  const total = home + away
  return total ? (home - away) / Math.max(total, 4) : 0
}

/** The score of a match played elsewhere as it stood at `minute`. */
export function scoreAt(
  events: readonly FixtureEvent[] | undefined,
  minute: number
): [number, number] {
  const score: [number, number] = [0, 0]
  for (const e of events ?? []) {
    if (e.m > minute || (e.k !== "g" && e.k !== "pg" && e.k !== "og")) continue
    score[e.s]++
  }
  return score
}
