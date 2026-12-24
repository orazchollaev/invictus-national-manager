import type { CampFocus } from "@/engine/career/camp"
import type { MatchReport, Side } from "@/engine/match/types"

const GOALS = new Set(["goal", "pen-goal", "own-goal"])
const LATE = 75

/**
 * What the side had worked on in camp, when the match bears it out: a goal from a set
 * piece, a clean sheet, a late goal on fresh legs. Null when there is nothing to show.
 */
export function campPaidOff(report: MatchReport, side: Side): CampFocus | null {
  const focus = report.camp
  if (!focus) return null
  const { home, away, ht, winner } = report.result
  const [gf, ga] = side === "home" ? [home, away] : [away, home]
  const [htFor, htAgainst] = side === "home" ? ht : [ht[1], ht[0]]
  const won = gf > ga || winner === side
  const goals = report.events.filter((e) => GOALS.has(e.kind) && e.side === side)
  const seen: Record<CampFocus, boolean> = {
    attack: gf >= 2,
    defence: ga === 0,
    setPieces: goals.some((e) => e.move === "set-piece"),
    fitness: goals.some((e) => e.minute >= LATE),
    // Behind at the break and not beaten, or a win.
    spirit: won || (htFor < htAgainst && gf >= ga),
    climate: won,
  }
  return seen[focus] ? focus : null
}
