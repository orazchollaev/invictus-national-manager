import type { World } from "./world"
import { addDays } from "../calendar/dates"
import { competitionDef } from "../competition/defs"
import { groupStandings, toFinal } from "../competition/tables"
import type { CompetitionInstance } from "../competition/types"
import { laneCounts } from "../match/lanes"
import type { MatchEvent, MatchEventKind } from "../match/types"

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

/** How long the user's match reports keep every event of the match. */
export const FULL_REPORT_DAYS = 2 * 366

/** What a slimmed report keeps of its events: the moments the report and feed show. */
const SLIM_KINDS: ReadonlySet<MatchEventKind> = new Set<MatchEventKind>([
  "kickoff",
  "half-time",
  "full-time",
  "et-start",
  "et-end",
  "goal",
  "own-goal",
  "pen-goal",
  "pen-miss",
  "pen-saved",
  "yellow",
  "second-yellow",
  "red",
  "injury",
  "sub",
  "shootout-goal",
  "shootout-miss",
  "shootout-end",
])

/**
 * Slim the reports of the user's matches older than two seasons. Each carried a few
 * hundred events (every attack, shot and foul, with where it came from): tens of KB a
 * match, kept forever. A slimmed one keeps the result, team stats, every player's line
 * and the key moments, and the flank counts the stats panel draws. Returns how many.
 */
export function slimOldReports(world: World): number {
  const s = world.state
  const cutoff = addDays(s.date, -FULL_REPORT_DAYS)
  let slimmed = 0
  for (const [id, r] of Object.entries(s.reports)) {
    if (r.slim) continue
    const f = s.fixtures[id]
    if (f && f.date >= cutoff) continue
    r.lanes = laneCounts(r.events)
    r.events = r.events.filter((e) => SLIM_KINDS.has(e.kind)).map(slimEvent)
    r.slim = true
    slimmed++
  }
  return slimmed
}

function slimEvent(e: MatchEvent): MatchEvent {
  const out: MatchEvent = { minute: e.minute, kind: e.kind, side: e.side }
  if (e.added) out.added = e.added
  if (e.playerId) out.playerId = e.playerId
  if (e.otherId) out.otherId = e.otherId
  if (e.score) out.score = e.score
  return out
}

/** Before its matches go, each group of a finished competition keeps its final table. */
function keepTables(world: World, inst: CompetitionInstance) {
  const ctx = world.ctx()
  for (const stage of inst.stages) {
    if (!stage.groups?.some((g) => !g.final)) continue
    const rule =
      competitionDef(inst.defId, ctx)
        .plan(inst, ctx)
        .find((p) => p.key === stage.key)?.groups?.tiebreak ?? "gd"
    for (const g of stage.groups)
      g.final ??= toFinal(groupStandings(g, ctx.fixture, rule, ctx.points))
  }
}
