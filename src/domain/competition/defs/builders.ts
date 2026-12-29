/**
 * Builders for the two shapes almost every competition takes: a finals tournament
 * (groups, then a bracket) and a qualifying competition (an optional preliminary
 * round, groups, optional play-offs).
 */
import type { Confed, ISODate } from "@/domain/core/types"
import { addDays, daysBetween } from "@/domain/calendar/dates"
import { windowBack } from "@/domain/calendar/windows"
import type { CompContext, CompetitionDef, GroupPlan, StagePlan } from "../runtime"
import { finishers, knockoutResult, standingsOf } from "../runtime"
import type { CompetitionInstance, CompetitionKind, CompetitionOutcome, Importance } from "../types"
import type { Tiebreak } from "../tables"
import {
  bracketSeeds,
  fillFromRanking,
  finalsOutcome,
  finalsSchedule,
  hostedSchedule,
  roundNames,
} from "./helpers"
import { makePlaceholder } from "../placeholders"

export interface FinalsOptions {
  id: string
  short: string
  confed: Confed | "FIFA"
  kind: CompetitionKind
  offWindow?: CompetitionDef["offWindow"]
  name(year: number): string
  editions(from: number, to: number): number[]
  teams: number
  groups: number
  /** Qualifiers per group; the rest of the bracket comes from the next position. */
  perGroup: number
  bestThirds: number
  thirdPlace: boolean
  start(year: number): ISODate
  /** The final's day, when it is known; otherwise the spacing of the rounds sets it. */
  final?(year: number): ISODate | undefined
  drawDate(year: number): ISODate
  gap?: number
  legs?: 1 | 2
  /** Groups only (round-robin tournaments like the E-1). */
  noKnockout?: boolean
  hosts?(year: number, ctx: CompContext): string[]
  /** Hosts in the order they head the groups, when the main host does not open. */
  openers?(year: number): string[] | undefined
  /** The rounds of a group (listed by pot) in which not everyone meets. */
  rounds?(teams: string[]): [string, string][][]
  entrants(inst: CompetitionInstance, ctx: CompContext): string[]
  /** Who can be added from the ranking if entrants fall short. */
  eligible(team: string, ctx: CompContext): boolean
  fixedGroups?(year: number): string[][] | undefined
  spreadConfeds?: boolean
  /** The draw's own rule (GroupPlan). */
  allows?(inst: CompetitionInstance, ctx: CompContext): GroupPlan["allows"]
  importance: [Importance, Importance]
  tiebreak?: Tiebreak
  /** Group venues: neutral (a hosted tournament) or home and away. */
  venue?: "neutral" | "home-away"
  koVenue?: "neutral" | "home-away"
  koLegs?: 1 | 2
}

export function finalsDef(o: FinalsOptions): CompetitionDef {
  return {
    id: o.id,
    short: o.short,
    confed: o.confed,
    kind: o.kind,
    offWindow: o.offWindow,
    name: o.name,
    editions: o.editions,
    hosts: o.hosts,
    plan(inst, ctx) {
      const perGroupSize = Math.ceil(o.teams / o.groups)
      const rounds = o.rounds
        ? o.rounds(Array.from({ length: perGroupSize }, (_, i) => String(i))).length
        : (perGroupSize - (perGroupSize % 2 ? 0 : 1)) * (o.legs ?? 1)
      const koTeams = o.groups * o.perGroup + o.bestThirds
      const names = o.noKnockout ? [] : roundNames(koTeams)
      const koLegs = o.koLegs ?? 1
      const venue = o.venue ?? "neutral"
      const koVenue = o.koVenue ?? venue
      // A hosted tournament spreads its matchdays and rounds over several days.
      const hosted = venue === "neutral" && koVenue === "neutral" && koLegs === 1
      const gap = o.gap ?? 4
      const start = o.start(inst.year)
      const spread = hosted
        ? hostedSchedule(start, rounds, o.groups, names.length, koTeams / 2, gap)
        : undefined
      const sched = spread
        ? {
            groups: spread.groups,
            ko: spread.ko.map((k) => k.date),
            final: spread.thirdPlace,
          }
        : finalsSchedule(start, rounds, names.length * koLegs, gap)
      const final = o.final?.(inst.year)
      if (final) {
        sched.ko[sched.ko.length - 1] = final
        sched.final = addDays(final, -1)
      }
      const openers = o.openers?.(inst.year) ?? inst.hosts
      const tiebreak = o.tiebreak ?? "gd"
      const plans: StagePlan[] = [
        {
          key: "groups",
          name: o.groups > 1 ? "Group stage" : "League",
          drawDate: o.drawDate(inst.year),
          importance: o.importance[0],
          entrants: (c, i) =>
            fillFromRanking(c, o.entrants(i, c), o.teams, (t) => o.eligible(t, c)),
          groups: {
            count: o.groups,
            legs: o.legs ?? 1,
            dates: sched.groups,
            fixed: o.fixedGroups?.(inst.year),
            // Hosts head groups A, B, C… and the first of them opens the tournament.
            seeded: openers,
            opening: venue === "neutral" ? openers : undefined,
            spread: spread?.groupSpread,
            spreadConfeds: o.spreadConfeds,
            allows: o.allows?.(inst, ctx),
            schedule: o.rounds && ((list) => ({ rounds: o.rounds!(list), dates: sched.groups })),
            venue,
            tiebreak,
          },
        },
      ]
      if (!o.noKnockout) {
        plans.push({
          key: "knockout",
          name: "Knockout stage",
          drawDate: o.drawDate(inst.year),
          importance: o.importance[1],
          entrants: (c, i) => bracketSeeds(i, "groups", c, o.perGroup, o.bestThirds, tiebreak),
          knockout: {
            rounds: names.map((name, r) => ({
              name,
              dates: sched.ko.slice(r * koLegs, r * koLegs + koLegs),
              spread: spread?.ko[r].spread,
            })),
            pairing: "bracket",
            thirdPlace: o.thirdPlace ? sched.final : undefined,
            venue: koVenue,
          },
        })
      }
      return plans
    },
    finalize(inst, ctx) {
      if (o.noKnockout) {
        const table = standingsOf(inst, "groups", ctx, o.tiebreak ?? "gd")[0] ?? []
        return {
          winner: table[0]?.team,
          runnerUp: table[1]?.team,
          third: table[2]?.team,
          placings: table.map((r) => r.team),
        }
      }
      return finalsOutcome(inst, ctx)
    },
  }
}

export interface QualifierOptions {
  id: string
  short: string
  confed: Confed
  name(year: number): string
  editions(from: number, to: number): number[]
  /** The finals this qualifies for, as an instance id. */
  finals(year: number): string
  /** Teams entering, best ranked first (hosts and the suspended already removed). */
  entrants(inst: CompetitionInstance, ctx: CompContext): string[]
  /** Group winners that qualify (a group per direct place, unless `groups` says otherwise). */
  groups(inst: CompetitionInstance, ctx: CompContext): number
  groupSize: number
  groupDates(year: number): ISODate[]
  groupDrawDate(year: number): ISODate
  groupLegs?: 1 | 2
  groupVenue?: "home-away" | "neutral"
  /** Two-legged preliminary round for the lowest ranked, played on these dates. */
  prelimDates?(year: number): ISODate[]
  prelimDrawDate?(year: number): ISODate
  /** Places decided by play-off paths among the best runners-up. */
  playoff?: {
    paths(inst: CompetitionInstance, ctx: CompContext): number
    /** Round dates: [semi, final] single matches, or a single two-legged tie. */
    rounds: (year: number, paths: number) => { name: string; dates: ISODate[] }[]
    teamsPerPath: 2 | 4
    drawDate(year: number): ISODate
    /** Single-venue play-offs (CAF, OFC); home and away otherwise. */
    venue?: "home-away" | "neutral"
    /** Winners go to the inter-confederation play-off instead of qualifying. */
    toInterconf?: boolean
    /**
     * Who plays the play-offs, path by path in tie order (Nations League routes).
     * Defaults to the best runners-up (then thirds), seeded.
     */
    entrants?(inst: CompetitionInstance, ctx: CompContext): string[]
  }
  /** Most group winners that qualify directly (fewer places than groups). */
  maxDirect?(inst: CompetitionInstance, ctx: CompContext): number
  /** Best runners-up sent straight to the inter-confederation play-off. */
  runnersUpToInterconf?: number
  /** Also qualify the best runners-up directly (Euro qualifying). */
  runnersUpQualify?: boolean
  /** How many finishers after the direct places go to the inter-confederation play-off (CONMEBOL). */
  nextToInterconf?: number
  /** Direct places from the table when there is a single group. */
  direct?(inst: CompetitionInstance, ctx: CompContext): number
  tiebreak?: Tiebreak
  importance?: Importance
  fixedGroups?(year: number): string[][] | undefined
  /** Teams drawn into different groups (hosts playing qualifying). */
  separate?(year: number, ctx: CompContext): string[]
  /** The groups' own draw rule and rounds, instead of a free draw and a round robin. */
  groupRules?(
    inst: CompetitionInstance,
    ctx: CompContext
  ): Pick<GroupPlan, "allows" | "placeholdersByRank" | "schedule">
  /** Custom qualification rule over the final tables. */
  qualify?(inst: CompetitionInstance, ctx: CompContext): CompetitionOutcome
}

/** The most preliminary rounds there are; a field still too large plays on in larger groups. */
export const MAX_PRELIM_ROUNDS = 3

/** The first preliminary round is "prelim", the others "prelim2", "prelim3". */
export const prelimKey = (k: number) => (k ? `prelim${k + 1}` : "prelim")
export const isPrelim = (key: string) => /^prelim\d*$/.test(key)

/**
 * Ties in each preliminary round that bring `n` teams down to `capacity`. A tie takes
 * two teams and leaves one, so a round cuts at most half the field: a larger field
 * needs another round, played in an earlier window.
 */
export function prelimRounds(n: number, capacity: number): number[] {
  const ties: number[] = []
  let left = n
  while (left > capacity && left >= 2 && ties.length < MAX_PRELIM_ROUNDS) {
    const t = Math.min(left - capacity, Math.floor(left / 2))
    ties.push(t)
    left -= t
  }
  return ties
}

export function qualifierDef(o: QualifierOptions): CompetitionDef {
  const importance = o.importance ?? "qualifier"
  const tiebreak = o.tiebreak ?? "gd"
  return {
    id: o.id,
    short: o.short,
    confed: o.confed,
    kind: "qualifier",
    name: o.name,
    editions: o.editions,
    finals: o.finals,
    plan(inst, ctx) {
      const plans: StagePlan[] = []
      const groupCount = o.groups(inst, ctx)
      const fixed = o.fixedGroups?.(inst.year)
      const capacity = groupCount * o.groupSize
      // Decided once, when the edition is created, so the stage list never shifts.
      const rounds = o.prelimDates
        ? inst.stages.length
          ? inst.stages.filter((s) => isPrelim(s.key)).length
          : fixed
            ? 0
            : prelimRounds(o.entrants(inst, ctx).length, capacity).length
        : 0
      /** Who is still in after the first `upTo` preliminary rounds, best ranked first. */
      const alive = (c: CompContext, i: CompetitionInstance, upTo: number) => {
        let list = o.entrants(i, c)
        for (let k = 0; k < upTo; k++) {
          // Read from each round's draw, not from the ranking, which has moved since:
          // a team must neither play twice in a round nor be left out.
          const stageKey = prelimKey(k)
          const played = new Set(
            (i.stages.find((s) => s.key === stageKey)?.rounds?.[0]?.ties ?? []).flatMap((t) => [
              t.home,
              t.away,
            ])
          )
          list = [
            ...list.filter((t) => !played.has(t)),
            ...knockoutResult(i, stageKey).finalWinners,
          ]
        }
        return list
      }
      for (let k = 0; k < rounds; k++) {
        const base = o.prelimDates!(inst.year)
        const back = rounds - 1 - k
        // The last round is where the definition puts it; earlier ones, windows before.
        const dates = back ? windowBack(base[0], back).slots.slice(0, base.length) : base
        const gap = daysBetween(o.prelimDrawDate!(inst.year), base[0])
        const name = k ? `Preliminary round ${k + 1}` : "Preliminary round"
        plans.push({
          key: prelimKey(k),
          name,
          drawDate: back ? addDays(dates[0], -gap) : o.prelimDrawDate!(inst.year),
          importance,
          entrants: (c, i) => {
            const pool = alive(c, i, k)
            const ties = prelimRounds(o.entrants(i, c).length, capacity)[k] ?? 0
            return pool.slice(pool.length - 2 * ties)
          },
          knockout: { rounds: [{ name, dates }], pairing: "pots", venue: "home-away" },
        })
      }
      plans.push({
        key: "groups",
        name: groupCount > 1 ? "Group stage" : "Qualifying",
        drawDate: o.groupDrawDate(inst.year),
        importance,
        // Waits for every preliminary round, so the ones who went through a bye still
        // read as having gone on.
        ...(rounds > 1 ? { after: Array.from({ length: rounds }, (_, k) => prelimKey(k)) } : {}),
        entrants: (c, i) => alive(c, i, rounds),
        groups: {
          count: groupCount,
          legs: o.groupLegs ?? 2,
          dates: o.groupDates(inst.year),
          fixed,
          separate: o.separate?.(inst.year, ctx),
          ...o.groupRules?.(inst, ctx),
          venue: o.groupVenue ?? "home-away",
          tiebreak,
        },
      })
      if (o.playoff) {
        const p = o.playoff
        plans.push({
          key: "playoff",
          name: "Play-offs",
          drawDate: p.drawDate(inst.year),
          importance,
          entrants: (c, i) => {
            if (p.entrants) return p.entrants(i, c)
            const tables = standingsOf(i, "groups", c, tiebreak)
            const want = p.paths(i, c) * p.teamsPerPath
            const winnersIn = o.runnersUpQualify ? 2 : 1
            const pool = [
              ...finishers(tables, winnersIn).map((r) => r.team),
              ...finishers(tables, winnersIn + 1).map((r) => r.team),
            ]
            return pool.slice(0, want)
          },
          knockout: {
            rounds: p.rounds(inst.year, p.paths(inst, ctx)),
            pairing: p.entrants ? "ordered" : "seeded",
            venue: p.venue ?? "home-away",
          },
        })
      }
      return plans
    },
    finalize(inst, ctx) {
      return outcome(inst, ctx, true)
    },
    /**
     * The places known so far — once the groups are over — with a placeholder for
     * each play-off path still to be played.
     */
    provisional(inst, ctx) {
      if (inst.status === "done") return inst.outcome.qualified ?? []
      if (inst.stages.find((st) => st.key === "groups")?.status !== "done") return []
      const known = outcome(inst, ctx, false).qualified ?? []
      if (!o.playoff || o.playoff.toInterconf) return known
      const paths = o.playoff.paths(inst, ctx)
      return [...known, ...Array.from({ length: paths }, (_, i) => makePlaceholder(inst.id, i))]
    },
    placeholderWinner(inst, slot) {
      return knockoutResult(inst, "playoff").finalWinners[slot]
    },
  }

  function outcome(
    inst: CompetitionInstance,
    ctx: CompContext,
    withPlayoff: boolean
  ): CompetitionOutcome {
    if (o.qualify) return o.qualify(inst, ctx)
    const tables = standingsOf(inst, "groups", ctx, tiebreak)
    const out: CompetitionOutcome = { qualified: [], interconf: [] }
    if (tables.length === 1) {
      const table = tables[0]
      const direct = o.direct?.(inst, ctx) ?? 1
      out.qualified = table.slice(0, direct).map((r) => r.team)
      if (o.nextToInterconf)
        out.interconf = table.slice(direct, direct + o.nextToInterconf).map((r) => r.team)
      out.placings = table.map((r) => r.team)
    } else {
      out.qualified = finishers(tables, 0).map((r) => r.team)
      if (o.maxDirect) out.qualified = out.qualified.slice(0, o.maxDirect(inst, ctx))
      if (o.runnersUpQualify) out.qualified.push(...finishers(tables, 1).map((r) => r.team))
      if (o.runnersUpToInterconf)
        out.interconf = finishers(tables, 1)
          .slice(0, o.runnersUpToInterconf)
          .map((r) => r.team)
    }
    if (o.playoff && withPlayoff) {
      const winners = knockoutResult(inst, "playoff").finalWinners
      if (o.playoff.toInterconf) out.interconf!.push(...winners)
      else out.qualified!.push(...winners)
    }
    return out
  }
}

/**
 * Four teams per path in tie order — seed 1 v 4 and 2 v 3, the winners meeting in
 * the path final — from a list ranked best first.
 */
export function pathOrder(ranked: string[], paths: number): string[] {
  const pot = (k: number) => ranked.slice(k * paths, (k + 1) * paths)
  const out: string[] = []
  for (let i = 0; i < paths; i++) {
    const back = paths - 1 - i
    out.push(pot(0)[i], pot(3)[back], pot(1)[back], pot(2)[i])
  }
  return out.filter(Boolean)
}
