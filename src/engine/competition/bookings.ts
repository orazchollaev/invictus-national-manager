/**
 * Yellow-card accumulation. Bookings are counted per competition (in its player tallies,
 * so they go when it ends): a second one in different matches costs the next match of
 * that competition. Like the real rules, the slate is wiped before the semi-finals, so
 * nobody misses a final for a booking picked up earlier: after the quarter-finals, or
 * after the group stage where the knockout starts at the semis.
 */
import type { CompetitionInstance, Fixture } from "./types"

/** Bookings, in different matches, that bring a one-match ban. */
export const YELLOW_LIMIT = 2

/** A semi-final, final or third-place match: bookings no longer add up there. */
export function lateRound(inst: CompetitionInstance, f: Fixture): boolean {
  if (!f.knockout) return false
  if (f.knockout.tie.endsWith(":3rd")) return true
  const m = /:r(\d+)t\d+$/.exec(f.knockout.tie)
  const rounds = inst.stages.find((s) => s.key === f.stage)?.rounds?.length ?? 0
  return !!m && rounds - Number(m[1]) <= 2
}
