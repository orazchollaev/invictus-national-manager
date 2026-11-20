/**
 * What makes a moment more than its event: a late winner, a hat-trick, a goal on a
 * debut, a red card for the side's best player, a keeper's night. Read from the match
 * as it stands when the event happens, drawing nothing from the random stream, and
 * stored on the event so the commentary can say it and a saved report reads the same.
 */
import type { MatchEvent, Side, Situation } from "./types"
import type { LivePlayer, LiveSide, MatchState } from "./state"

// Kept local: state.ts calls in here from emit, so nothing is imported back from it.
const other = (s: Side): Side => (s === "home" ? "away" : "home")
const sideOf = (state: MatchState, s: Side): LiveSide => (s === "home" ? state.home : state.away)

const GOALS = new Set(["goal", "pen-goal", "own-goal"])

/** Whether a side has been behind at any point before this goal. */
function trailedBefore(state: MatchState, s: Side, upTo: MatchEvent): boolean {
  for (const e of state.events) {
    if (e === upTo) break
    if (!e.score) continue
    const [h, a] = e.score
    if (s === "home" ? h < a : a < h) return true
  }
  return false
}

function findPlayer(state: MatchState, s: Side, id: string | undefined): LivePlayer | undefined {
  return id ? sideOf(state, s).appeared.find((p) => p.id === id) : undefined
}

/** The side's most important player on the pitch: his captain, or the best of them. */
function isKeyMan(state: MatchState, s: Side, p: LivePlayer): boolean {
  const side = sideOf(state, s)
  if (side.sheet.captainId === p.id) return true
  const best = [...side.pitch, p].sort((a, b) => b.base - a.base).slice(0, 2)
  return best.includes(p)
}

function goalSituation(state: MatchState, ev: MatchEvent): Situation | undefined {
  const s = ev.side!
  const [h, a] = ev.score ?? [state.home.goals, state.away.goals]
  const mine = s === "home" ? h : a
  const theirs = s === "home" ? a : h
  const late = (ev.minute >= 85 && ev.minute <= 90) || ev.minute >= 115
  const scorer = ev.kind === "own-goal" ? undefined : findPlayer(state, s, ev.playerId)
  if (scorer && scorer.goals === 3) return "hat-trick"
  if (late && mine === theirs + 1) return "late-winner"
  if (late && mine === theirs) return "late-equaliser"
  if (mine === theirs + 1 && trailedBefore(state, s, ev)) return "comeback"
  if (scorer && state.setup.player(scorer.id).caps === 0) return "debut-goal"
  if (scorer && scorer.goals === 2) return "brace"
  if (mine - theirs >= 4) return "rout"
  if (ev.minute <= 2 && !ev.added && state.phase === "first-half") return "early-goal"
  return undefined
}

/** The situation an event happens in, if it is out of the ordinary. */
export function situationOf(state: MatchState, ev: MatchEvent): Situation | undefined {
  if (!ev.side) return undefined
  if (GOALS.has(ev.kind)) return goalSituation(state, ev)
  if (ev.kind === "red" || ev.kind === "second-yellow") {
    const p = findPlayer(state, ev.side, ev.playerId)
    return p && isKeyMan(state, ev.side, p) ? "key-player" : undefined
  }
  if (ev.kind === "shot-saved" || ev.kind === "pen-saved") {
    const gk = findPlayer(state, other(ev.side), ev.otherId)
    if (ev.kind === "pen-saved" || (ev.xg ?? 0) >= 0.3) return "great-save"
    return gk && gk.saves === 6 ? "keeper-heroics" : undefined
  }
  return undefined
}
