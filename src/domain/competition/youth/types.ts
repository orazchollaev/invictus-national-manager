import type { Confed, ISODate } from "@/domain/core/types"

/**
 * One youth match, as little as the screens need: who, when, the score and who scored.
 * Youth matches are quick-simulated (youth/sim.ts), never played minute by minute.
 */
export interface YouthMatch {
  d: ISODate
  h: string
  a: string
  /** Goals for home and away, extra time included. */
  r?: [number, number]
  /** A shootout's score, when a knockout match ended level. */
  p?: [number, number]
  /** Scorers' ids, one entry per goal: home side, away side. */
  sh?: string[]
  sa?: string[]
}

export interface YouthGroup {
  name: string
  teams: string[]
  matches: YouthMatch[]
}

export interface YouthRound {
  /** Stage name ("Quarter-finals"), read with stageText. */
  name: string
  matches: YouthMatch[]
}

/** A player who caught the eye: kept once the tournament is over. */
export interface YouthStar {
  id: string
  nation: string
  apps: number
  goals: number
  /** Named player of the tournament. */
  best?: boolean
}

export interface YouthTournament {
  /** `${defId}-${year}` */
  id: string
  defId: string
  year: number
  confed: Confed | "FIFA"
  /** Oldest age (on the opening day) a player may be. */
  maxAge: number
  hosts: string[]
  drawDate: ISODate
  start: ISODate
  end: ISODate
  status: "upcoming" | "active" | "done"
  groups: YouthGroup[]
  rounds: YouthRound[]
  /** The day of each knockout round, set by the draw. */
  koDates?: ISODate[]
  /** Each team's squad (best eleven first) while it is on; only the user's is kept after. */
  squads?: Record<string, string[]>
  /** Each team's strength, worked out when its squad is named. */
  power?: Record<string, number>
  /** [appearances, goals] per player while it is on; only the user's are kept after. */
  tally?: Record<string, [number, number]>
  stars?: YouthStar[]
  winner?: string
  runnerUp?: string
  /** Best-to-worst finishing order: what qualification for the World Cup reads. */
  placings?: string[]
}

export interface YouthState {
  /** Editions to come, on, and the last few played; oldest first. */
  tournaments: YouthTournament[]
  /** Every winner ever: [defId, year, winner]. */
  roll: [string, number, string][]
}
