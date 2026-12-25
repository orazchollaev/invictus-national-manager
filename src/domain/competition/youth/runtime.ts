/**
 * How a youth tournament runs: its dates, the draw into groups, the tables, the
 * knockout built from them and the finishing order. Pure: the world (world/youth.ts)
 * names the squads, plays the matches and tells the players and the user.
 */
import type { ISODate } from "@/domain/core/types"
import { addDays } from "@/domain/calendar/dates"
import { shuffle, type Rng } from "@/domain/core/rng"
import { roundRobin, seedBracket } from "../draw"
import type { Standing } from "../types"
import { youthDrawDate, type YouthDef } from "./defs"
import { youthWinner } from "./sim"
import type { YouthGroup, YouthMatch, YouthTournament } from "./types"

/** Days between matchdays, and before the knockout and the final. */
const GAP = 3
const BREAK = 4

const ROUND_NAMES: Record<number, string> = {
  16: "Round of 16",
  8: "Quarter-finals",
  4: "Semi-finals",
  2: "Final",
}

/** Matchdays of a group of `n`: a round robin, one rest day for each team when odd. */
const groupRounds = (n: number) => (n % 2 ? n : n - 1)

/** The shape an edition is played in with `n` entrants: fewer groups when few enter. */
export function youthFormat(def: YouthDef, n: number): { groups: number; knockout: number } {
  if (n >= def.teams) return { groups: def.groups, knockout: def.knockout }
  const groups = Math.max(1, Math.min(def.groups, Math.floor(n / 4)))
  let knockout = 2
  while (knockout * 2 <= Math.min(def.knockout, groups * 2)) knockout *= 2
  return { groups, knockout }
}

/** The dates of the knockout rounds that follow the last group matchday. */
function knockoutDates(lastGroupDay: ISODate, size: number): ISODate[] {
  const out: ISODate[] = []
  let d = addDays(lastGroupDay, BREAK)
  for (let n = size; n >= 2; n /= 2) {
    if (n === 2 && out.length) d = addDays(out[out.length - 1], BREAK)
    out.push(d)
    d = addDays(d, GAP)
  }
  return out
}

/** The span of an edition played as its definition says. */
function plannedEnd(def: YouthDef, start: ISODate): ISODate {
  const perGroup = Math.ceil(def.teams / def.groups)
  const last = addDays(start, GAP * (groupRounds(perGroup) - 1))
  const ko = knockoutDates(last, def.knockout)
  return ko[ko.length - 1] ?? last
}

/** A new edition, with its dates and hosts and nothing drawn yet. */
export function createYouthTournament(
  def: YouthDef,
  year: number,
  hosts: string[]
): YouthTournament {
  const start = def.start(year)
  return {
    id: `${def.id}-${year}`,
    defId: def.id,
    year,
    confed: def.confed,
    maxAge: def.maxAge,
    hosts,
    drawDate: youthDrawDate(def, year),
    start,
    end: plannedEnd(def, start),
    status: "upcoming",
    groups: [],
    rounds: [],
  }
}

/**
 * The draw: entrants best first, the first host heading Group A; each pot of
 * equal strength is shared out one team per group. Builds every group match.
 */
export function drawYouthGroups(
  t: YouthTournament,
  def: YouthDef,
  entrants: string[],
  rng: Rng
): void {
  const { groups: count, knockout } = youthFormat(def, entrants.length)
  const groups: string[][] = Array.from({ length: count }, () => [])
  const host = entrants.find((e) => t.hosts.includes(e))
  const order = host ? [host, ...entrants.filter((e) => e !== host)] : entrants
  for (let i = 0; i < order.length; i += count) {
    const pot = order.slice(i, i + count)
    const placed = i === 0 && host ? [host, ...shuffle(rng, pot.slice(1))] : shuffle(rng, pot)
    placed.forEach((team, k) => groups[k].push(team))
  }
  let last = t.start
  t.groups = groups.map((teams, gi) => {
    const matches: YouthMatch[] = []
    roundRobin(teams, 1).forEach((pairs, r) => {
      const d = addDays(t.start, GAP * r)
      if (d > last) last = d
      for (const [h, a] of pairs) matches.push({ d, h, a })
    })
    return { name: String.fromCharCode(65 + gi), teams, matches }
  })
  const ko = knockoutDates(last, knockout)
  t.end = ko[ko.length - 1] ?? last
  t.rounds = ko.map((_, i) => ({ name: ROUND_NAMES[knockout >> i], matches: [] }))
  t.koDates = ko
}

/** A group's table: points, goal difference, goals; then strength. */
export function youthStandings(g: YouthGroup, power: (t: string) => number = () => 0): Standing[] {
  const rows = new Map<string, Standing>(
    g.teams.map((team) => [team, { team, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 }])
  )
  for (const m of g.matches) {
    if (!m.r) continue
    const h = rows.get(m.h)!
    const a = rows.get(m.a)!
    const [hg, ag] = m.r
    h.p++
    a.p++
    h.gf += hg
    h.ga += ag
    a.gf += ag
    a.ga += hg
    if (hg > ag) {
      h.w++
      a.l++
      h.pts += 3
    } else if (hg < ag) {
      a.w++
      h.l++
      a.pts += 3
    } else {
      h.d++
      a.d++
      h.pts++
      a.pts++
    }
  }
  for (const r of rows.values()) r.gd = r.gf - r.ga
  return [...rows.values()].sort(
    (a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf || power(b.team) - power(a.team) || 0
  )
}

const byRecord = (a: Standing, b: Standing) => {
  const pa = a.p ? a.pts / a.p : 0
  const pb = b.p ? b.pts / b.p : 0
  return pb - pa || b.gd - a.gd || b.gf - a.gf
}

export const groupsPlayed = (t: YouthTournament) =>
  t.groups.length > 0 && t.groups.every((g) => g.matches.every((m) => m.r))

/**
 * After the groups: winners, then runners-up, then the best thirds fill the
 * knockout, best meeting worst and teams from one group kept apart.
 */
export function buildYouthKnockout(t: YouthTournament, power: (t: string) => number): string[] {
  const size = 2 ** t.rounds.length
  const tables = t.groups.map((g) => youthStandings(g, power))
  const seeds: string[] = []
  for (let pos = 0; seeds.length < size && pos < 4; pos++) {
    const line = tables
      .map((tb) => tb[pos])
      .filter(Boolean)
      .sort(byRecord)
    seeds.push(...line.slice(0, size - seeds.length).map((r) => r.team))
  }
  const groupOf = new Map<string, string>()
  for (const g of t.groups) for (const team of g.teams) groupOf.set(team, g.name)
  const pairs = seedBracket(seeds, (a, b) => groupOf.get(a) === groupOf.get(b))
  const d = t.koDates?.[0] ?? addDays(t.start, 10)
  t.rounds[0].matches = pairs.map(([h, a]) => ({ d, h, a }))
  return seeds
}

/**
 * Move the knockout on: when a round is played, pair its winners for the next.
 * Returns true once the final is played.
 */
export function advanceYouthKnockout(t: YouthTournament): boolean {
  for (let i = 0; i < t.rounds.length; i++) {
    const round = t.rounds[i]
    if (!round.matches.length) return false
    if (!round.matches.every((m) => youthWinner(m))) return false
    const next = t.rounds[i + 1]
    if (!next) return true
    if (next.matches.length) continue
    const winners = round.matches.map((m) => youthWinner(m)!)
    const d = t.koDates?.[i + 1] ?? addDays(round.matches[0].d, GAP)
    for (let k = 0; k < winners.length; k += 2)
      next.matches.push({ d, h: winners[k], a: winners[k + 1] })
    return false
  }
  return false
}

/** How far each team went: knockout rounds won (+1 for having reached it), 0 out in the groups. */
export function youthDepth(t: YouthTournament): Map<string, number> {
  const depth = new Map<string, number>()
  for (const g of t.groups) for (const team of g.teams) depth.set(team, 0)
  t.rounds.forEach((r, i) => {
    for (const m of r.matches) {
      depth.set(m.h, Math.max(depth.get(m.h) ?? 0, i + 1))
      depth.set(m.a, Math.max(depth.get(m.a) ?? 0, i + 1))
      const w = youthWinner(m)
      if (w && i === t.rounds.length - 1) depth.set(w, i + 2)
    }
  })
  return depth
}

/** Best-to-worst: how far each went, then the group record, then strength. */
export function youthPlacings(t: YouthTournament, power: (t: string) => number): string[] {
  const depth = youthDepth(t)
  const record = new Map<string, Standing>()
  for (const g of t.groups) for (const r of youthStandings(g, power)) record.set(r.team, r)
  return [...depth.keys()].sort(
    (a, b) =>
      depth.get(b)! - depth.get(a)! ||
      byRecord(record.get(a)!, record.get(b)!) ||
      power(b) - power(a)
  )
}

/** Every match of an edition, groups first. */
export function youthMatches(t: YouthTournament): YouthMatch[] {
  return [...t.groups.flatMap((g) => g.matches), ...t.rounds.flatMap((r) => r.matches)]
}
