/**
 * The other confederations' championships and their qualifying:
 *  - Africa Cup of Nations: 2027 (Kenya, Tanzania, Uganda; 19 June – 17 July), then 2028,
 *    2031 and 2033 and every two years after (CAF, October 2026: the four-year cycle was
 *    dropped, no edition in a World Cup year). 2027 qualifying is the real draw.
 *    Hosts play qualifying too; a group with a host sends only its best other team.
 *  - AFC Asian Cup: 2027 in Saudi Arabia (23 December 2027 – 21 January 2028, real
 *    groups), then 2032 and every four years, two years after each World Cup (AFC, 2026;
 *    the month of 2032 is not known: January, as in the past). The top two of each World Cup qualifying second-round group
 *    qualify; everyone else plays Asian Cup qualifying: first-round losers in a
 *    play-off round, then a third round with the second round's third- and
 *    fourth-placed teams, whose group winners take the last places.
 *  - Copa América: every four years from 2028 (United States, 9 June – 9 July), CONMEBOL
 *    plus the six best CONCACAF teams of the last Gold Cup.
 *    CONCACAF's own competitions are in concacaf.ts.
 *  - OFC Nations Cup: every four years from 2028 (3–16 July). The qualifying tournament for
 *    its eighth place has no dates yet: the eight best ranked play.
 *
 * Careers on the first calendar (calendar/revision.ts) keep the `FIRST_` definitions.
 */
import type { CompContext, CompetitionDef } from "../runtime"
import { finishers, knockoutResult, standingsOf } from "../runtime"
import type { CompetitionInstance } from "../types"
import { iso } from "@/domain/calendar/dates"
import { slots, window } from "@/domain/calendar/windows"
import { AFCON_2027_QUALIFYING, ASIAN_CUP_2027 } from "@/domain/static/start"
import { revised, type OnCalendar } from "@/domain/calendar/revision"
import { finalsDef, qualifierDef, type FinalsOptions } from "./builders"
import { afconYears, bracketSeeds, everyNYears, pickHosts } from "./helpers"
import { afcFirstRoundLosers, afcSecondRound } from "./fifa"

function hostsOf(key: string, ctx: CompContext, pool: string[], count = 1) {
  return ctx.awardedHosts[key] ?? pickHosts(ctx, key, pool, count, "continental")
}

// ── Africa ──────────────────────────────────────────────────────────────────

/**
 * Qualifying is played in the autumn two years before the finals; the 2028 edition
 * follows 2027 at once (autumn 2027), and the one after a World Cup year (2027, 2031,
 * 2035) is qualified for in that autumn and the March after the World Cup.
 */
const afconAfterWorldCup = (y: number) => y % 4 === 3
const afconQualYear = (y: number) => (y === 2028 ? 2027 : afconAfterWorldCup(y) ? y - 1 : y - 2)
const caf = (ctx: CompContext) =>
  ctx.ranked((t) => ctx.confedMember(t) && ctx.confedOf(t) === "CAF")

export const afcon: CompetitionDef = finalsDef({
  id: "afcon",
  short: "AFCON",
  confed: "CAF",
  kind: "continental",
  name: (y) => `Africa Cup of Nations ${y}`,
  editions: afconYears,
  teams: 24,
  groups: 6,
  perGroup: 2,
  bestThirds: 4,
  thirdPlace: true,
  start: (y) => iso(y, 6, 19),
  drawDate: (y) => iso(y, 4, 20),
  hosts: (y, ctx) => hostsOf(`afcon-${y}`, ctx, caf(ctx)),
  importance: ["continental", "continental-ko"],
  eligible: (t, ctx) => ctx.confedMember(t) && ctx.confedOf(t) === "CAF",
  entrants(inst, ctx) {
    const q = ctx.instance(`afconq-${inst.year}`)?.outcome.qualified ?? []
    return [
      ...inst.hosts,
      ...q.filter((t) => !inst.hosts.includes(t)).sort((a, b) => ctx.points(b) - ctx.points(a)),
    ]
  },
})

const afconHosts = (year: number, ctx: CompContext) =>
  ctx.instance(`afcon-${year}`)?.hosts ?? ctx.awardedHosts[`afcon-${year}`] ?? []

/**
 * The top two of each group qualify, but a group with a host sends only its best
 * other team: the host already has that place (as for Kenya, Tanzania and Uganda).
 */
function afconQualify(inst: CompetitionInstance, ctx: CompContext) {
  const hosts = afconHosts(inst.year, ctx)
  const qualified: string[] = []
  for (const table of standingsOf(inst, "groups", ctx)) {
    const hosted = table.some((r) => hosts.includes(r.team))
    const others = table.filter((r) => !hosts.includes(r.team))
    qualified.push(...others.slice(0, hosted ? 1 : 2).map((r) => r.team))
  }
  return { qualified: qualified.slice(0, 24 - hosts.length) }
}

/** Every CAF member, hosts included, best ranked first — hosts spared the preliminary round. */
function afconEntrants(inst: CompetitionInstance, ctx: CompContext) {
  const ranked = caf(ctx)
  const hosts = afconHosts(inst.year, ctx).filter((h) => ranked.includes(h))
  // With 48 group places, the rest of the lowest ranked play off first.
  const spared = Math.min(ranked.length, 96 - ranked.length)
  const out = ranked.filter((t) => !hosts.includes(t))
  for (const h of hosts) out.splice(Math.min(ranked.indexOf(h), spared - 1), 0, h)
  return out
}

export const afconQualifying: CompetitionDef = qualifierDef({
  id: "afconq",
  short: "AFCON Qualifying",
  confed: "CAF",
  name: (y) => `Africa Cup of Nations ${y} Qualifying`,
  editions: afconYears,
  finals: (y) => `afcon-${y}`,
  entrants: afconEntrants,
  groups: () => 12,
  groupSize: 4,
  fixedGroups: (y) => (y === 2027 ? AFCON_2027_QUALIFYING : undefined),
  // The lowest ranked play two-legged ties before the groups: in June, or after a World
  // Cup year in March (the World Cup fills June, and its qualifying the windows before).
  prelimDates: (y) =>
    afconAfterWorldCup(y) ? slots(y - 1, ["mar"]) : slots(afconQualYear(y), ["jun"]),
  prelimDrawDate: (y) => (afconAfterWorldCup(y) ? iso(y - 1, 1, 15) : iso(afconQualYear(y), 3, 1)),
  groupDrawDate: (y) =>
    y === 2027
      ? "2026-07-01"
      : afconAfterWorldCup(y)
        ? iso(y - 1, 7, 20)
        : iso(afconQualYear(y), 7, 15),
  groupDates: (y) => {
    if (afconAfterWorldCup(y)) {
      const sep = window(y - 1, "sep").slots
      return [sep[0], sep[1], ...slots(y - 1, ["nov"]), ...slots(y, ["mar"])]
    }
    return slots(afconQualYear(y), ["sep", "nov"])
  },
  qualify: afconQualify,
})

// ── Asia ────────────────────────────────────────────────────────────────────

const afc = (ctx: CompContext) =>
  ctx.ranked((t) => ctx.confedMember(t) && ctx.confedOf(t) === "AFC")

/** Years from a World Cup to the Asian Cup its qualifying also decides. */
export const asianCupLag = (of: OnCalendar) => (revised(of) ? 2 : 1)

const asianCupYears = (from: number, to: number) => [
  ...(from <= 2027 && to >= 2027 ? [2027] : []),
  ...everyNYears(2032, 4)(from, to),
]

const asianCupOptions: FinalsOptions = {
  id: "asian-cup",
  short: "Asian Cup",
  confed: "AFC",
  kind: "continental",
  name: (y) => `AFC Asian Cup ${y}`,
  editions: asianCupYears,
  teams: 24,
  groups: 6,
  perGroup: 2,
  bestThirds: 4,
  thirdPlace: false,
  start: (y) => (y === 2027 ? "2027-12-23" : iso(y, 1, 7)),
  final: (y) => (y === 2027 ? "2028-01-21" : undefined),
  drawDate: (y) => (y === 2027 ? "2026-05-09" : iso(y - 1, 5, 10)),
  hosts: (y, ctx) => hostsOf(`asian-cup-${y}`, ctx, afc(ctx)),
  fixedGroups: (y) => (y === 2027 ? ASIAN_CUP_2027 : undefined),
  importance: ["continental", "continental-ko"],
  eligible: (t, ctx) => ctx.confedMember(t) && ctx.confedOf(t) === "AFC",
  entrants(inst, ctx) {
    const wcq = ctx.instance(`wcq-afc-${inst.year - asianCupLag(ctx)}`)
    const q = ctx.instance(`asian-cupq-${inst.year}`)
    const earned = [
      ...(wcq ? afcSecondRound(wcq, ctx).top : []),
      ...(q?.outcome.qualified ?? []),
    ].filter((t) => !inst.hosts.includes(t))
    const list = [
      ...inst.hosts,
      ...[...new Set(earned)].sort((a, b) => ctx.points(b) - ctx.points(a)),
    ]
    return list.slice(0, 24)
  },
}
export const asianCup: CompetitionDef = finalsDef(asianCupOptions)
const firstAsianCup: CompetitionDef = finalsDef({
  ...asianCupOptions,
  editions: everyNYears(2027, 4),
  start: (y) => iso(y, 1, 7),
  final: undefined,
})

/** Places left for Asian Cup qualifying: 24, less the hosts and the second round's top two. */
function asianCupDirect(year: number, ctx: CompContext): string[] {
  const hosts =
    ctx.instance(`asian-cup-${year}`)?.hosts ?? ctx.awardedHosts[`asian-cup-${year}`] ?? []
  const wcq = ctx.instance(`wcq-afc-${year - asianCupLag(ctx)}`)
  return [...new Set([...hosts, ...(wcq ? afcSecondRound(wcq, ctx).top : [])])]
}

/**
 * Asian Cup qualifying for everyone the World Cup's second round left behind, as for
 * 2027: a two-legged play-off round for the first-round losers (September, two years
 * before the World Cup), then a third round of groups of four, home and away, from March
 * to the next March. The group winners qualify.
 */
export const asianCupQualifying: CompetitionDef = {
  id: "asian-cupq",
  short: "Asian Cup Qualifying",
  confed: "AFC",
  kind: "qualifier",
  name: (y) => `AFC Asian Cup ${y} Qualifying`,
  editions: everyNYears(2032, 4),
  finals: (y) => `asian-cup-${y}`,
  plan(inst, ctx) {
    const y = inst.year
    /** The World Cup whose qualifying feeds this one. */
    const wc = y - asianCupLag(ctx)
    const wcq = (c: CompContext) => c.instance(`wcq-afc-${wc}`)
    // The third round of World Cup qualifying is played on the same autumn days.
    const autumn = window(wc - 2, "sep").slots
    const playoffDates = revised(ctx) ? autumn.slice(2) : autumn.slice(0, 2)
    const [, , oct1, oct2] = window(wc - 1, "sep").slots
    return [
      {
        key: "playoff",
        name: "Play-off round",
        drawDate: iso(wc - 2, 7, 20),
        importance: "qualifier",
        entrants: (c) => {
          const w = wcq(c)
          const direct = asianCupDirect(y, c)
          return (w ? afcFirstRoundLosers(w) : [])
            .filter((t) => !direct.includes(t))
            .sort((a, b) => c.points(b) - c.points(a))
        },
        knockout: {
          rounds: [{ name: "Play-off round", dates: playoffDates }],
          pairing: "pots",
          venue: "home-away",
        },
      },
      {
        key: "groups",
        name: "Third round",
        drawDate: iso(wc - 2, 12, 10),
        importance: "qualifier",
        entrants: (c, i) => {
          const w = wcq(c)
          const direct = asianCupDirect(y, c)
          // A third-placed team that took a host's place in the World Cup's third round
          // is playing for that place, not for the Asian Cup's.
          const inThird = new Set(
            w?.stages.find((s) => s.key === "r3")?.groups?.flatMap((g) => g.teams) ?? []
          )
          const list = [
            ...(w ? afcSecondRound(w, c).rest : []),
            ...knockoutResult(i, "playoff").finalWinners,
          ].filter((t) => !direct.includes(t) && !inThird.has(t))
          return [...new Set(list)].sort((a, b) => c.points(b) - c.points(a))
        },
        groups: {
          // A group per place left.
          count: Math.max(1, 24 - asianCupDirect(y, ctx).length),
          legs: 2,
          dates: [
            slots(wc - 1, ["mar"])[1],
            slots(wc - 1, ["jun"])[1],
            oct1,
            oct2,
            slots(wc - 1, ["nov"])[1],
            slots(wc, ["mar"])[1],
          ],
          venue: "home-away",
          tiebreak: "gd",
        },
      },
    ]
  },
  finalize(inst, ctx) {
    const tables = standingsOf(inst, "groups", ctx)
    return { qualified: finishers(tables, 0).map((r) => r.team) }
  },
}
const firstAsianCupQualifying: CompetitionDef = {
  ...asianCupQualifying,
  editions: everyNYears(2031, 4),
}

// ── The Americas ────────────────────────────────────────────────────────────

// Copa América guests are invited FIFA members.
const concacaf = (ctx: CompContext) =>
  ctx.ranked((t) => ctx.fifa(t) && ctx.confedOf(t) === "CONCACAF")
const conmebol = (ctx: CompContext) => ctx.ranked((t) => ctx.confedOf(t) === "CONMEBOL")

/**
 * The last Gold Cup's best from CONCACAF: its semi-finalists, then the losing
 * quarter-finalists by their group record, then whoever comes next in the ranking.
 */
function goldCupBest(inst: CompetitionInstance, ctx: CompContext): string[] {
  const cup = ctx.instance(`gold-cup-${inst.year - 1}`)
  const ko = cup?.stages.find((s) => s.key === "knockout")
  const semi = ko?.rounds?.[1]?.ties.flatMap((t) => [t.home, t.away]) ?? []
  const quarter = cup?.status === "done" ? bracketSeeds(cup, "groups", ctx, 4, 0) : []
  const earned = [...semi, ...quarter].filter((t): t is string => !!t)
  const all = concacaf(ctx)
  return [...new Set([...earned.filter((t) => all.includes(t)), ...all])]
}

const copaOptions: FinalsOptions = {
  id: "copa",
  short: "Copa América",
  confed: "CONMEBOL",
  kind: "continental",
  name: (y) => `Copa América ${y}`,
  editions: everyNYears(2028, 4),
  teams: 16,
  groups: 4,
  perGroup: 2,
  bestThirds: 0,
  thirdPlace: true,
  start: (y) => iso(y, 6, 9),
  final: (y) => iso(y, 7, 9),
  gap: 5,
  drawDate: (y) => iso(y, 3, 5),
  hosts: (y, ctx) => hostsOf(`copa-${y}`, ctx, conmebol(ctx)),
  importance: ["continental", "continental-ko"],
  eligible: (t, ctx) =>
    ctx.fifa(t) && (ctx.confedOf(t) === "CONMEBOL" || ctx.confedOf(t) === "CONCACAF"),
  entrants: (inst, ctx) => {
    // A host from CONCACAF takes one of its six places.
    const hosts = inst.hosts.filter((h) => ctx.confedOf(h) === "CONCACAF")
    const guests = [...new Set([...hosts, ...goldCupBest(inst, ctx)])].slice(0, 6)
    return copaField(inst, ctx, guests)
  },
}
/** CONMEBOL's ten and the guests, hosts first, then by ranking. */
function copaField(inst: CompetitionInstance, ctx: CompContext, guests: string[]) {
  const all = [...conmebol(ctx), ...guests].sort((a, b) => ctx.points(b) - ctx.points(a))
  return [...inst.hosts, ...all.filter((t) => !inst.hosts.includes(t))]
}
export const copaAmerica: CompetitionDef = finalsDef(copaOptions)
const firstCopaAmerica: CompetitionDef = finalsDef({
  ...copaOptions,
  start: (y) => iso(y, 6, 20),
  final: undefined,
  gap: undefined,
  entrants: (inst, ctx) => copaField(inst, ctx, concacaf(ctx).slice(0, 6)),
})

// ── Oceania ─────────────────────────────────────────────────────────────────

const ofcCupOptions: FinalsOptions = {
  id: "ofc-cup",
  short: "OFC Nations Cup",
  confed: "OFC",
  kind: "continental",
  name: (y) => `OFC Nations Cup ${y}`,
  editions: everyNYears(2028, 4),
  teams: 8,
  groups: 2,
  perGroup: 2,
  bestThirds: 0,
  thirdPlace: true,
  start: (y) => iso(y, 7, 3),
  gap: 3,
  drawDate: (y) => iso(y, 3, 1),
  hosts: (y, ctx) =>
    hostsOf(
      `ofc-cup-${y}`,
      ctx,
      ctx.ranked((t) => ctx.confedMember(t) && ctx.confedOf(t) === "OFC")
    ),
  importance: ["continental", "continental-ko"],
  eligible: (t, ctx) => ctx.confedMember(t) && ctx.confedOf(t) === "OFC",
  entrants: (inst, ctx) => [
    ...inst.hosts,
    ...ctx.ranked(
      (t) => ctx.confedMember(t) && ctx.confedOf(t) === "OFC" && !inst.hosts.includes(t)
    ),
  ],
}
export const ofcNationsCup: CompetitionDef = finalsDef(ofcCupOptions)
const firstOfcNationsCup: CompetitionDef = finalsDef({
  ...ofcCupOptions,
  start: (y) => iso(y, 6, 14),
  gap: undefined,
})

export const CONTINENT_DEFS: CompetitionDef[] = [
  afcon,
  afconQualifying,
  asianCup,
  asianCupQualifying,
  copaAmerica,
  ofcNationsCup,
]

export const FIRST_CONTINENT_DEFS: CompetitionDef[] = [
  firstAsianCup,
  firstAsianCupQualifying,
  firstCopaAmerica,
  firstOfcNationsCup,
]
