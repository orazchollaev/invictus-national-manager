/**
 * Challenges: a career with one nation, one goal and a deadline, chosen when a
 * new game starts. San Marino to win a competitive match; the lowest-ranked side
 * in the world to reach a finals; Brazil to win the next World Cup.
 *
 * Winning one earns its stars, which the manager's legacy keeps across careers
 * (domain/career/legacy.ts); stars open the harder challenges.
 *
 * The goal is judged as the career goes — after each of his results and on the
 * first of every month. Leaving the nation, by choice or by the sack, forfeits it.
 * Won or lost, the career carries on as an ordinary one.
 */
import { addDays } from "../calendar/dates"
import type { CompetitionInstance, Fixture } from "../competition/types"
import { msg, nationText } from "../core/text"
import type { NationDef } from "../core/types"
import type { World } from "../world/world"

export type ChallengeGoal =
  | "win-match"
  | "qualify"
  | "win-title"
  | "survive"
  /** Win one named competition (`comp`), or reach its finals. */
  | "win-comp"
  | "reach-comp"
  /** Climb to place `count` of the FIFA ranking. */
  | "ranking"
  /** Go `count` competitive matches without defeat. */
  | "unbeaten"
  /** Beat a side ranked in the top `count` in a competitive match. */
  | "beat-top"
  /** Win `count` trophies. */
  | "trophies"

/** The finals a "qualify" or "win-title" goal is about. */
type FinalsKind = "world-cup" | "continental"

export interface ChallengeDef {
  id: string
  /** A nation id, or "@lowest" for the lowest-ranked FIFA member at the start. */
  nation: string
  years: number
  goal: ChallengeGoal
  finals?: FinalsKind[]
  /** For a goal about one competition. */
  comp?: { defId: string; year: number }
  count?: number
  /** What winning it earns: 1 to 3. */
  stars: 1 | 2 | 3
  /** Stars the manager needs before it opens. */
  needs?: number
}

export const CHALLENGES: readonly ChallengeDef[] = [
  { id: "minnow", nation: "SMR", years: 5, goal: "win-match", stars: 1 },
  {
    id: "rise",
    nation: "@lowest",
    years: 10,
    goal: "qualify",
    finals: ["continental", "world-cup"],
    stars: 3,
  },
  { id: "kiwi", nation: "NZL", years: 4, goal: "qualify", finals: ["world-cup"], stars: 1 },
  { id: "history", nation: "BRA", years: 4, goal: "win-title", finals: ["world-cup"], stars: 3 },
  { id: "pressure", nation: "ITA", years: 5, goal: "survive", stars: 2 },
  // Short ones: over within a game year.
  {
    id: "homeSoil",
    nation: "KSA",
    // The final is on 21 January 2028.
    years: 2,
    goal: "win-comp",
    comp: { defId: "asian-cup", year: 2027 },
    stars: 3,
  },
  {
    id: "teranga",
    nation: "SEN",
    years: 1,
    goal: "win-comp",
    comp: { defId: "afcon", year: 2027 },
    stars: 2,
  },
  {
    id: "oranje",
    nation: "NED",
    years: 1,
    goal: "win-comp",
    comp: { defId: "unl", year: 2026 },
    stars: 2,
  },
  {
    id: "elTri",
    nation: "MEX",
    years: 1,
    goal: "win-comp",
    comp: { defId: "gold-cup", year: 2027 },
    stars: 1,
  },
  { id: "tigers", nation: "IND", years: 4, goal: "ranking", count: 100, stars: 1 },
  // Three stars open these.
  {
    id: "geyser",
    nation: "ISL",
    years: 2,
    goal: "reach-comp",
    comp: { defId: "euro", year: 2028 },
    stars: 2,
    needs: 3,
  },
  {
    id: "vinotinto",
    nation: "VEN",
    years: 4,
    goal: "reach-comp",
    comp: { defId: "wc", year: 2030 },
    stars: 1,
    needs: 3,
  },
  {
    id: "wall",
    nation: "CHN",
    years: 4,
    goal: "reach-comp",
    comp: { defId: "wc", year: 2030 },
    stars: 2,
    needs: 3,
  },
  { id: "fortress", nation: "URU", years: 3, goal: "unbeaten", count: 12, stars: 2, needs: 3 },
  { id: "giantKiller", nation: "LUX", years: 4, goal: "beat-top", count: 20, stars: 2, needs: 3 },
  // Eight stars open the hardest.
  {
    id: "comingHome",
    nation: "ENG",
    years: 2,
    goal: "win-comp",
    comp: { defId: "euro", year: 2028 },
    stars: 2,
    needs: 8,
  },
  { id: "blueWave", nation: "CUW", years: 6, goal: "ranking", count: 40, stars: 3, needs: 8 },
  { id: "dream", nation: "USA", years: 8, goal: "ranking", count: 1, stars: 3, needs: 8 },
  { id: "dynasty", nation: "ESP", years: 6, goal: "trophies", count: 3, stars: 3, needs: 8 },
  { id: "invincible", nation: "MAR", years: 6, goal: "unbeaten", count: 25, stars: 3, needs: 8 },
]

export interface ChallengeState {
  id: string
  nationId: string
  from: string
  until: string
  status: "open" | "won" | "lost"
  resolved?: string
}

export function challengeDef(id: string): ChallengeDef | undefined {
  return CHALLENGES.find((c) => c.id === id)
}

/** The nation a challenge is played with, among the nations of this game's dataset. */
export function challengeNation(def: ChallengeDef, nations: readonly NationDef[]): string | null {
  if (def.nation !== "@lowest") return nations.some((n) => n.id === def.nation) ? def.nation : null
  const fifa = nations.filter((n) => !n.nonFifa && !n.banned)
  if (!fifa.length) return null
  return fifa.reduce((low, n) => (n.points < low.points ? n : low)).id
}

/** A goal about one competition cannot be met any more: it is over and somebody else won it. */
function gone(world: World, ch: ChallengeState, def: ChallengeDef): boolean {
  if (def.goal !== "win-comp") return false
  const inst = named(world, def)
  return inst?.status === "done" && inst.outcome.winner !== ch.nationId
}

/** Begin a challenge with the nation he has just taken over. */
export function startChallenge(world: World, id: string) {
  const def = challengeDef(id)
  const me = world.state.career.nationId
  if (!def || !me) return
  const date = world.state.date
  world.state.career.challenge = {
    id,
    nationId: me,
    from: date,
    until: addDays(date, def.years * 365),
    status: "open",
  }
}

/** The edition a challenge is about, while the world still holds it. */
function named(world: World, def: ChallengeDef): CompetitionInstance | undefined {
  return def.comp && world.state.competitions[`${def.comp.defId}-${def.comp.year}`]
}

function inFinals(inst: CompetitionInstance, me: string): boolean {
  return inst.stages.some(
    (s) =>
      s.groups?.some((g) => g.teams.includes(me)) ||
      s.rounds?.some((r) => r.ties.some((t) => t.home === me || t.away === me))
  )
}

/** His side won: on the night, or on penalties. */
function wonIt(f: Fixture | undefined, me: string): f is Fixture {
  if (!f?.result || f.importance === "friendly") return false
  const home = f.home === me
  if (!home && f.away !== me) return false
  if (f.result.pens) return f.result.w === (home ? "home" : "away")
  return home ? f.result.h > f.result.a : f.result.a > f.result.h
}

/** Whether the manager's stars open a challenge. */
export function challengeOpen(def: ChallengeDef, stars: number): boolean {
  return stars >= (def.needs ?? 0)
}

function met(world: World, ch: ChallengeState, def: ChallengeDef, f?: Fixture): boolean {
  const me = ch.nationId
  const startYear = Number(ch.from.slice(0, 4))
  const finals = (inst: CompetitionInstance) =>
    (def.finals ?? []).includes(inst.kind as FinalsKind) && inst.year >= startYear
  switch (def.goal) {
    case "win-match":
      return wonIt(f, me)
    case "qualify":
      return Object.values(world.state.competitions).some((i) => finals(i) && inFinals(i, me))
    case "win-title":
      return Object.values(world.state.competitions).some(
        (i) => finals(i) && i.status === "done" && i.outcome.winner === me
      )
    case "win-comp":
      return named(world, def)?.outcome.winner === me
    case "reach-comp": {
      const inst = named(world, def)
      return !!inst && inFinals(inst, me)
    }
    case "ranking": {
      const rank = world.fifaRank(me)
      return rank > 0 && rank <= (def.count ?? 0)
    }
    case "unbeaten":
      return (world.state.career.unbeaten ?? 0) >= (def.count ?? Infinity)
    case "beat-top": {
      if (!wonIt(f, me)) return false
      const rank = world.fifaRank(f.home === me ? f.away : f.home)
      return rank > 0 && rank <= (def.count ?? 0)
    }
    case "trophies": {
      const job = world.state.career.history.at(-1)
      return job?.nationId === me && job.trophies.length >= (def.count ?? Infinity)
    }
    case "survive":
      return world.state.date >= ch.until
  }
}

/**
 * Judge the open challenge: after one of his results (`f`), and on the first of
 * every month. Won, lost or still open; a decision makes the news.
 */
export function checkChallenge(world: World, f?: Fixture) {
  const ch = world.state.career.challenge
  if (!ch || ch.status !== "open") return
  const def = challengeDef(ch.id)
  if (!def) return
  let status: ChallengeState["status"] = "open"
  if (world.state.career.nationId !== ch.nationId) status = "lost"
  else if (met(world, ch, def, f)) status = "won"
  else if (world.state.date > ch.until || gone(world, ch, def)) status = "lost"
  if (status === "open") return
  ch.status = status
  ch.resolved = world.state.date
  const nation = nationText(ch.nationId)
  world.news(
    "career",
    msg(`challenge.news.${status}Title`),
    msg(`challenge.news.${status}Body`, { nation }),
    true,
    "/home"
  )
}
