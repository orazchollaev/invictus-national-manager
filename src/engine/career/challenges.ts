/**
 * Challenges: a career with one nation, one goal and a deadline, chosen when a
 * new game starts. San Marino to win a competitive match; the lowest-ranked side
 * in the world to reach a finals; Brazil to win the next World Cup.
 *
 * The goal is judged as the career goes — after each of his results and on the
 * first of every month. Leaving the nation, by choice or by the sack, forfeits it.
 * Won or lost, the career carries on as an ordinary one.
 */
import { addDays } from "../calendar/dates"
import type { CompetitionInstance, Fixture } from "../competition/types"
import { msg, nationText } from "../text"
import type { NationDef } from "../types"
import type { World } from "../world/world"

export type ChallengeGoal = "win-match" | "qualify" | "win-title" | "survive"

/** The finals a "qualify" or "win-title" goal is about. */
type FinalsKind = "world-cup" | "continental"

export interface ChallengeDef {
  id: string
  /** A nation id, or "@lowest" for the lowest-ranked FIFA member at the start. */
  nation: string
  years: number
  goal: ChallengeGoal
  finals?: FinalsKind[]
}

export const CHALLENGES: readonly ChallengeDef[] = [
  { id: "minnow", nation: "SMR", years: 5, goal: "win-match" },
  {
    id: "rise",
    nation: "@lowest",
    years: 10,
    goal: "qualify",
    finals: ["continental", "world-cup"],
  },
  { id: "kiwi", nation: "NZL", years: 4, goal: "qualify", finals: ["world-cup"] },
  { id: "history", nation: "BRA", years: 4, goal: "win-title", finals: ["world-cup"] },
  { id: "pressure", nation: "ITA", years: 5, goal: "survive" },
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

function inFinals(inst: CompetitionInstance, me: string): boolean {
  return inst.stages.some(
    (s) =>
      s.groups?.some((g) => g.teams.includes(me)) ||
      s.rounds?.some((r) => r.ties.some((t) => t.home === me || t.away === me))
  )
}

function met(world: World, ch: ChallengeState, def: ChallengeDef, f?: Fixture): boolean {
  const me = ch.nationId
  const startYear = Number(ch.from.slice(0, 4))
  const finals = (inst: CompetitionInstance) =>
    (def.finals ?? []).includes(inst.kind as FinalsKind) && inst.year >= startYear
  switch (def.goal) {
    case "win-match": {
      if (!f?.result || f.importance === "friendly") return false
      const home = f.home === me
      if (!home && f.away !== me) return false
      if (f.result.pens) return f.result.w === (home ? "home" : "away")
      return home ? f.result.h > f.result.a : f.result.a > f.result.h
    }
    case "qualify":
      return Object.values(world.state.competitions).some((i) => finals(i) && inFinals(i, me))
    case "win-title":
      return Object.values(world.state.competitions).some(
        (i) => finals(i) && i.status === "done" && i.outcome.winner === me
      )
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
  else if (world.state.date > ch.until) status = "lost"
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
