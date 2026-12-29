/**
 * UEFA: the European Championship and its qualifying, the Nations League, and the
 * Finalissima against South America's champions.
 *
 * Euro 2028 (UK and Ireland, 9 June – 9 July) and Euro 2032 (Italy and Türkiye) are
 * awarded; later hosts are chosen in-game.
 *
 * Euro 2028 qualifying (draw 6 December 2026, Belfast): six groups of four (A–F,
 * September to November 2027) and six of five (G–L, from March), home and away, seeded by
 * the interim Nations League ranking. The Nations League quarter-finals and play-offs are
 * the same March week: a quarter-final's winner goes into a group of four, and a group of
 * five takes at most one team busy then, which rests. As the ties are not played yet, both
 * sides are drawn as placeholders. The group winners and the eight best runners-up
 * qualify. The four hosts (and Northern Ireland) play qualifying in separate groups; the
 * two best ranked hosts who have not qualified that way take two reserved places. The
 * places left go to March play-offs for the four worst runners-up and the 2026–27
 * Nations League group winners still out: two-legged ties for four places, single-match
 * paths of four for two or three. Winter-venue and travel limits are not modelled.
 *
 * From Euro 2032, the European Qualifiers' League 1 and League 2 (uefaQualifiers.ts),
 * with the hosts qualified but playing.
 *
 * Careers on the first calendar (calendar/revision.ts) keep the `FIRST_` definitions.
 */
import { iso, addDays } from "@/domain/calendar/dates"
import { slots, window } from "@/domain/calendar/windows"
import { NATIONS_LEAGUE_2026 } from "@/domain/static/start"
import type { CompContext, CompetitionDef } from "../runtime"
import { finishers, knockoutResult, standingsOf } from "../runtime"
import type { CompetitionInstance } from "../types"
import { fitRounds, restingFirst } from "../draw"
import { isPlaceholder, makePlaceholder, parsePlaceholder } from "../placeholders"
import {
  finalsDef,
  pathOrder,
  qualifierDef,
  type FinalsOptions,
  type QualifierOptions,
} from "./builders"
import { everyNYears, pickHosts } from "./helpers"
import { leagueRanking, leagueShape, nationsLeagueDef } from "./nationsLeague"
import { byEdition, europeanQualifiersDef } from "./uefaQualifiers"

const euroYears = everyNYears(2028, 4)
/** The last edition with the old qualifying format. */
const OLD_QUALIFYING = 2028

function euroHosts(year: number, ctx: CompContext): string[] {
  return (
    ctx.instance(`euro-${year}`)?.hosts ??
    ctx.awardedHosts[`euro-${year}`] ??
    pickHosts(
      ctx,
      `euro-${year}`,
      ctx.ranked((t) => ctx.confedOf(t) === "UEFA"),
      1,
      "continental"
    )
  )
}

/** Hosts qualified before a ball is kicked: none for 2028 (reserved places instead). */
function autoHosts(year: number, ctx: CompContext): string[] {
  if (year <= OLD_QUALIFYING) return []
  return [...euroHosts(year, ctx)].sort((a, b) => ctx.points(b) - ctx.points(a)).slice(0, 2)
}

const euroOptions: FinalsOptions = {
  id: "euro",
  short: "Euro",
  confed: "UEFA",
  kind: "continental",
  name: (y) => `UEFA Euro ${y}`,
  editions: euroYears,
  teams: 24,
  groups: 6,
  perGroup: 2,
  bestThirds: 4,
  thirdPlace: false,
  start: (y) => iso(y, 6, 9),
  final: (y) => (y === 2028 ? "2028-07-09" : undefined),
  // The opening match is in Cardiff; England, the main host, stages the final.
  openers: (y) => (y === 2028 ? ["WAL", "ENG", "SCO", "IRL"] : undefined),
  // December, before the March play-offs: their winners are drawn as placeholders.
  drawDate: (y) => iso(y - 1, 12, 2),
  hosts: euroHosts,
  importance: ["continental", "continental-ko"],
  tiebreak: "h2h",
  eligible: (t, ctx) => ctx.confedOf(t) === "UEFA",
  entrants(inst, ctx) {
    const q = ctx.instance(`euroq-${inst.year}`)
    const known = q ? (euroQualifying.provisional?.(q, ctx) ?? []) : []
    const all = [...new Set([...autoHosts(inst.year, ctx), ...known])]
    // Hosts that are in head the groups; everyone else by ranking.
    const hosts = inst.hosts.filter((h) => all.includes(h))
    const rest = all.filter((t) => !hosts.includes(t))
    return [...hosts, ...rest.sort((a, b) => ctx.points(b) - ctx.points(a))]
  },
}
export const euro: CompetitionDef = finalsDef(euroOptions)
const firstEuro: CompetitionDef = finalsDef({
  ...euroOptions,
  final: undefined,
  openers: undefined,
})

/** Euro 2028: the group winners, the eight best runners-up and up to two hosts. */
function euro2028Direct(inst: CompetitionInstance, ctx: CompContext) {
  const tables = standingsOf(inst, "groups", ctx, "h2h")
  const runners = finishers(tables, 1).map((r) => r.team)
  const direct = [...finishers(tables, 0).map((r) => r.team), ...runners.slice(0, 8)]
  const hosts = euroHosts(inst.year, ctx)
    .filter((h) => !direct.includes(h))
    .sort((a, b) => ctx.points(b) - ctx.points(a))
    .slice(0, 2)
  return { direct: [...direct, ...hosts], runnersOut: runners.slice(8) }
}

function euro2028Paths(inst: CompetitionInstance, ctx: CompContext): number {
  return Math.max(0, 24 - euro2028Direct(inst, ctx).direct.length)
}

/** Ties for the last four places; paths of four when hosts have taken one or two. */
const TWO_LEGGED_PLACES = 4

/**
 * The Nations League teams busy in March 2027, when the groups of five start: the
 * quarter-finals' ties and everyone in the promotion/relegation play-offs.
 */
function busyInMarch(ctx: CompContext) {
  const nl = ctx.instance("unl-2026")
  const ties = (key: string) =>
    (nl?.stages.find((s) => s.key === key)?.rounds?.[0]?.ties ?? []).map((t) =>
      [t.home, t.away].filter((x): x is string => !!x)
    )
  return { quarters: ties("quarter-finals"), playoffs: ties("playoffs").flat() }
}

/** UEFA by the interim Nations League ranking, each quarter-final as two placeholders. */
function euro2028Entrants(ctx: CompContext): string[] {
  const nl = ctx.instance("unl-2026")
  const members = ctx.ranked((t) => ctx.confedOf(t) === "UEFA")
  const list = nl ? leagueRanking(nl, ctx).map((x) => x.team) : []
  const order = [...new Set([...list.filter((t) => members.includes(t)), ...members])]
  const { quarters } = busyInMarch(ctx)
  const placed = new Map<string, string>()
  quarters.forEach((tie, i) => {
    const [high, low] = [...tie].sort((a, b) => order.indexOf(a) - order.indexOf(b))
    placed.set(high, makePlaceholder("unl-2026", i))
    placed.set(low, makePlaceholder("unl-2026", quarters.length + i))
  })
  return order.map((t) => placed.get(t) ?? t)
}

function euro2028Groups(inst: CompetitionInstance, ctx: CompContext) {
  const { quarters, playoffs } = busyInMarch(ctx)
  const apart = [...euroHosts(inst.year, ctx), "NIR"]
  /** The teams a place in the draw may turn out to be. */
  const sides = (t: string) =>
    isPlaceholder(t) ? quarters[parsePlaceholder(t).slot % quarters.length] : [t]
  const isApart = (t: string) => sides(t).some((x) => apart.includes(x))
  const isBusy = (t: string) => isPlaceholder(t) || playoffs.includes(t)
  const isWinner = (t: string) => isPlaceholder(t) && parsePlaceholder(t).slot < quarters.length
  const entrants = euro2028Entrants(ctx)
  // The larger groups come last and start in March; more nations make more of them.
  const small = Math.max(0, 12 * 5 - entrants.length)
  const lastPot = new Set(small < 12 ? entrants.slice(48) : [])
  const dates = slots(inst.year - 1, ["mar", "jun", "sep", "nov"])
  return {
    placeholdersByRank: true,
    allows: (t: string, g: number, held: string[]) => {
      if (isApart(t) && held.some(isApart)) return false
      if (g < small) return !lastPot.has(t) && !(isWinner(t) && held.some(isWinner))
      return !(isWinner(t) && small) && !(isBusy(t) && held.some(isBusy))
    },
    schedule: (teams: string[]) => {
      if (teams.length < 5)
        return { rounds: fitRounds(teams, 2, 6), dates: slots(inst.year - 1, ["sep", "nov"]) }
      const resting = teams.find(isBusy)
      const rounds =
        resting && teams.length === 5
          ? restingFirst(teams, resting)
          : fitRounds(teams, 2, dates.length)
      return { rounds, dates }
    },
  }
}

const euroq2028Options: QualifierOptions & Required<Pick<QualifierOptions, "playoff">> = {
  id: "euroq",
  short: "Euro Qualifying",
  confed: "UEFA",
  name: (y) => `UEFA Euro ${y} Qualifying`,
  editions: euroYears,
  finals: (y) => `euro-${y}`,
  entrants: (_inst, ctx) => euro2028Entrants(ctx),
  groups: () => 12,
  groupSize: 5,
  groupRules: euro2028Groups,
  groupDrawDate: (y) => iso(y - 2, 12, 6),
  groupDates: (y) => slots(y - 1, ["mar", "jun", "sep", "nov"]),
  tiebreak: "h2h",
  qualify: (inst, ctx) => ({
    qualified: [
      ...euro2028Direct(inst, ctx).direct,
      ...knockoutResult(inst, "playoff").finalWinners,
    ],
    interconf: [],
  }),
  playoff: {
    paths: euro2028Paths,
    teamsPerPath: 4,
    /**
     * The four worst runners-up, then the Nations League group winners still out (by
     * the Nations League ranking), then its next best-ranked teams; seeded into paths.
     */
    entrants(inst, ctx) {
      const paths = euro2028Paths(inst, ctx)
      if (paths !== TWO_LEGGED_PLACES) return pathOrder(euro2028Seeds(inst, ctx, paths * 4), paths)
      // The runners-up are at home in the second leg.
      const seeds = euro2028Seeds(inst, ctx, 8)
      return seeds.slice(0, 4).flatMap((t, i) => [seeds[7 - i], t])
    },
    rounds: (y, paths) =>
      paths === TWO_LEGGED_PLACES
        ? [{ name: "Play-offs", dates: slots(y, ["mar"]) }]
        : pathRounds(y),
    drawDate: (y) => iso(y - 1, 11, 24),
  },
}

function pathRounds(y: number) {
  const [semi, final] = slots(y, ["mar"])
  return [
    { name: "Play-off semi-finals", dates: [semi] },
    { name: "Play-off finals", dates: [final] },
  ]
}

function euro2028Seeds(
  inst: CompetitionInstance,
  ctx: CompContext,
  count: number,
  without: string[] = []
) {
  const { direct, runnersOut } = euro2028Direct(inst, ctx)
  const out = new Set([...direct, ...without])
  const nl = ctx.instance(`unl-${inst.year - 2}`)
  const ranking = (nl ? leagueRanking(nl, ctx) : []).filter((x) => !out.has(x.team))
  const pool = [
    ...runnersOut,
    ...ranking.filter((x) => x.pos === 0).map((x) => x.team),
    ...ranking.map((x) => x.team),
  ]
  return [...new Set(pool)].filter((t) => !out.has(t)).slice(0, count)
}

const euroQualifying2028: CompetitionDef = qualifierDef(euroq2028Options)
/** Seeded by the FIFA ranking, a free draw, and every play-off place a path of four. */
const firstEuroQualifying2028: CompetitionDef = qualifierDef({
  ...euroq2028Options,
  entrants: (_inst, ctx) => ctx.ranked((t) => ctx.confedOf(t) === "UEFA"),
  groupRules: undefined,
  separate: euroHosts,
  playoff: {
    ...euroq2028Options.playoff,
    entrants(inst, ctx) {
      const paths = euro2028Paths(inst, ctx)
      return pathOrder(euro2028Seeds(inst, ctx, paths * 4, euroHosts(inst.year, ctx)), paths)
    },
    rounds: pathRounds,
  },
})

const euroQualifyingLeagues: CompetitionDef = europeanQualifiersDef({
  id: "euroq",
  short: "Euro Qualifying",
  name: (y) => `UEFA Euro ${y} Qualifying`,
  editions: euroYears,
  finals: (y) => `euro-${y}`,
  hosts: autoHosts,
  places: (y, ctx) => 24 - autoHosts(y, ctx).length,
  nationsLeague: (y) => `unl-${y - 2}`,
  drawDate: (y) => iso(y - 2, 12, 6),
  groupDates: (y) => slots(y - 1, ["sep", "nov"]),
  playoffDrawDate: (y) => iso(y - 1, 11, 24),
  playoffDates: (y) => slots(y, ["mar"]) as [string, string],
})

export const euroQualifying: CompetitionDef = byEdition(
  OLD_QUALIFYING,
  euroQualifying2028,
  euroQualifyingLeagues
)

const firstEuroQualifying: CompetitionDef = byEdition(
  OLD_QUALIFYING,
  firstEuroQualifying2028,
  euroQualifyingLeagues
)

export const uefaNationsLeague: CompetitionDef = nationsLeagueDef({
  id: "unl",
  short: "Nations League",
  confed: "UEFA",
  name: (y) => `UEFA Nations League ${y}–${String(y + 1).slice(2)}`,
  editions: everyNYears(2026, 2),
  tiers: (y, members) =>
    y === 2026
      ? [
          { letter: "A", size: 16, groups: 4 },
          { letter: "B", size: 16, groups: 4 },
          { letter: "C", size: 16, groups: 4 },
          { letter: "D", size: 6, groups: 2 },
        ]
      : // Three leagues of 18 for the 54 nations of the format; more or fewer, more leagues.
        leagueShape(members),
  leagueDates: (y) => slots(y, ["sep", "nov"]),
  leagueDrawDate: (y) => iso(y, 2, 12),
  finalsDates: (y) => {
    const w = window(y + 1, "jun")
    return { semi: w.slots[0], final: addDays(w.slots[1], 1) }
  },
  springDates: (y) => slots(y + 1, ["mar"]) as [string, string],
  springDrawDate: (y) => iso(y, 11, 26),
  finalsDrawDate: (y) => iso(y + 1, 4, 5),
  fixed: (y) => (y === 2026 ? NATIONS_LEAGUE_2026 : undefined),
})

/** Euro winners against Copa América winners, the March after both. */
export const finalissima: CompetitionDef = {
  id: "finalissima",
  short: "Finalissima",
  confed: "FIFA",
  kind: "super-cup",
  name: (y) => `Finalissima ${y}`,
  editions: everyNYears(2029, 4),
  plan(inst: CompetitionInstance) {
    return [
      {
        key: "final",
        name: "Final",
        drawDate: iso(inst.year, 1, 10),
        importance: "continental-ko",
        entrants: (c: CompContext) => {
          const e = c.instance(`euro-${inst.year - 1}`)?.outcome.winner
          const s = c.instance(`copa-${inst.year - 1}`)?.outcome.winner
          const list = [e, s].filter((t): t is string => !!t)
          return list.length === 2 ? list : c.ranked().slice(0, 2)
        },
        knockout: {
          rounds: [{ name: "Final", dates: [slots(inst.year, ["mar"])[1]] }],
          pairing: "ordered",
          venue: "neutral",
        },
      },
    ]
  },
  finalize(inst) {
    const ko = knockoutResult(inst, "final")
    return { winner: ko.winner, runnerUp: ko.runnerUp }
  },
}

export const EUROPE_DEFS: CompetitionDef[] = [euro, euroQualifying, uefaNationsLeague, finalissima]

export const FIRST_EUROPE_DEFS: CompetitionDef[] = [firstEuro, firstEuroQualifying]
