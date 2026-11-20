import type { World } from "./world"
import { addDays } from "../calendar/dates"
import { competitionDef } from "../competition/defs"
import { groupStandings, toFinal } from "../competition/tables"
import type { CompetitionInstance } from "../competition/types"

/** How long the match-by-match record of a finished tournament is kept. */
export const KEEP_DAYS = 4 * 366

/**
 * Forget the individual matches of tournaments that ended long ago. A game left running
 * for decades would otherwise carry every fixture ever played, and every save, load and
 * scan would grow with it. What stays: the tournaments themselves (stages, outcomes,
 * hosts, each group's final table), honours, each nation's totals, player careers, and every match of the user's
 * own nation. Returns how many fixtures went.
 */
export function pruneOldFixtures(world: World): number {
  const s = world.state
  const cutoff = addDays(s.date, -KEEP_DAYS)
  const me = s.career.nationId
  let removed = 0
  for (const f of Object.values(s.fixtures)) {
    if (!f.result || f.date >= cutoff) continue
    if (f.home === me || f.away === me) continue
    const inst = s.competitions[f.compId]
    if (inst && inst.status !== "done") continue
    if (inst) keepTables(world, inst)
    delete s.fixtures[f.id]
    delete s.reports[f.id]
    removed++
  }
  if (removed) world.reindex()
  return removed
}

/** Before its matches go, each group of a finished competition keeps its final table. */
function keepTables(world: World, inst: CompetitionInstance) {
  const ctx = world.ctx()
  for (const stage of inst.stages) {
    if (!stage.groups?.some((g) => !g.final)) continue
    const rule =
      competitionDef(inst.defId)
        .plan(inst, ctx)
        .find((p) => p.key === stage.key)?.groups?.tiebreak ?? "gd"
    for (const g of stage.groups)
      g.final ??= toFinal(groupStandings(g, ctx.fixture, rule, ctx.points))
  }
}
