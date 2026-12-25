import type { Position } from "../core/types"
import type { LaneShares } from "./lanes"
import type { CampFocus } from "../career/camp"

export type Side = "home" | "away"

/** The side of the pitch an attack came down, from the attacking team's point of view. */
export type Lane = "left" | "centre" | "right"

export type Formation =
  | "4-4-2"
  | "4-3-3"
  | "4-2-3-1"
  | "4-1-4-1"
  | "4-4-1-1"
  | "4-3-1-2"
  | "3-5-2"
  | "3-4-3"
  | "5-3-2"
  | "5-4-1"

/** −2 very defensive … +2 very attacking. */
export type Mentality = -2 | -1 | 0 | 1 | 2
/** 0 low, 1 standard, 2 high. */
export type Level = 0 | 1 | 2

export interface Tactics {
  formation: Formation
  mentality: Mentality
  pressing: Level
  tempo: Level
  /** Defensive line: 0 deep, 1 standard, 2 high. Saves that predate it play standard. */
  line?: Level
  /** Width of the attack: 0 narrow, 1 standard, 2 wide. */
  width?: Level
  /** Sit back and hit the opponent on the break. */
  counter?: boolean
}

/**
 * One player's individual instruction: join the attack, stay behind the ball, shoot
 * whenever he can, or keep his place in the shape.
 */
export type PlayerOrder = "forward" | "back" | "shoot" | "hold"

/** What to do about one opposing player: follow him everywhere, or close him down. */
export interface OppositionOrder {
  playerId: string
  kind: "mark" | "press"
}

/** What a ground's altitude, heat or a long flight takes from a side not used to it. */
export interface Strain {
  /** Ability points lost all over the pitch. */
  points: number
  /** Multiplies how fast the side tires. */
  drain: number
}

export interface SheetSlot {
  playerId: string
  /** The position the slot asks for, which may differ from the player's own. */
  pos: Position
}

export interface TeamSheet {
  nationId: string
  xi: SheetSlot[]
  bench: string[]
  tactics: Tactics
  captainId?: string
  penaltyTakerId?: string
  setPieceTakerId?: string
  /** Individual instructions by player id; a player on the bench takes his on with him. */
  orders?: Record<string, PlayerOrder>
  /** One opposing player to be man-marked or closed down. */
  opposition?: OppositionOrder
}

export type MatchEventKind =
  | "kickoff"
  | "half-time"
  | "second-half"
  | "full-time"
  | "et-start"
  | "et-half-time"
  | "et-second-half"
  | "et-end"
  | "attack"
  | "goal"
  | "own-goal"
  | "pen-goal"
  | "pen-miss"
  | "pen-saved"
  | "penalty-awarded"
  | "shot-saved"
  | "shot-wide"
  | "shot-blocked"
  | "woodwork"
  | "big-chance-missed"
  | "corner"
  | "free-kick"
  | "foul"
  | "yellow"
  | "second-yellow"
  | "red"
  | "offside"
  | "injury"
  | "sub"
  | "tactics"
  | "shootout-goal"
  | "shootout-miss"
  | "shootout-end"

/** Events that change the match state or deserve a line even in the short feed. */
export const KEY_EVENTS: ReadonlySet<MatchEventKind> = new Set([
  "goal",
  "own-goal",
  "pen-goal",
  "pen-miss",
  "pen-saved",
  "red",
  "second-yellow",
  "injury",
])

/**
 * What kind of shot it was, which sets how likely it is to go in, be blocked or hit the
 * target: a speculative effort from distance, a shot from inside the box, a tap-in or
 * cut-back from close range, a header, a one-on-one with the keeper, a direct free kick,
 * or a follow-up after a save.
 */
export type ShotType = "long" | "box" | "close" | "header" | "one-on-one" | "free-kick" | "rebound"

/** How a chance came about, when it was not settled possession. */
export type Move = "counter" | "press" | "set-piece"

/**
 * What makes a moment stand out, for the commentary: how a goal changed the match or
 * who scored it, the stakes at kick-off, a decisive kick in a shootout, a red card for
 * a key man, a big save.
 */
export type Situation =
  | "late-winner"
  | "late-equaliser"
  | "comeback"
  | "hat-trick"
  | "brace"
  | "debut-goal"
  | "rout"
  | "early-goal"
  | "final"
  | "knockout"
  | "derby"
  | "sudden-death"
  | "winning-kick"
  | "losing-kick"
  | "key-player"
  | "great-save"
  | "keeper-heroics"

export interface MatchEvent {
  /** Match clock minute (1–120). Stoppage time repeats the last minute of the half. */
  minute: number
  /** Minutes into stoppage time, when `minute` is 45/90/105/120. */
  added?: number
  kind: MatchEventKind
  side: Side | null
  playerId?: string
  /** Assist provider, fouled player, player going off (on a sub), or the keeper who saved. */
  otherId?: string
  xg?: number
  /** Where the attack came from, on attacks, shots and offsides. */
  lane?: Lane
  /** The kind of shot, on shots and goals from open play and set pieces. */
  shot?: ShotType
  /** A counter-attack, a ball won high up the pitch, or a set piece. */
  move?: Move
  /** Score after the event, for goals. */
  score?: [number, number]
  /** What made it more than the event itself; absent in matches from older saves. */
  ctx?: Situation
}

export interface TeamStats {
  possession: number
  shots: number
  onTarget: number
  xg: number
  corners: number
  fouls: number
  yellows: number
  reds: number
  offsides: number
  saves: number
}

export interface PlayerLine {
  playerId: string
  side: Side
  pos: Position
  started: boolean
  minutes: number
  goals: number
  assists: number
  shots: number
  onTarget: number
  saves: number
  yellow: number
  red: number
  injured: boolean
  rating: number
}

export interface MatchResult {
  home: number
  away: number
  /** Score at half-time. */
  ht: [number, number]
  /** Score after 90 minutes, when the match went to extra time. */
  ft?: [number, number]
  pens?: [number, number]
  /** Winner of a tie that needed one (after aggregate, extra time or penalties). */
  winner?: Side
}

export interface MatchReport {
  result: MatchResult
  events: MatchEvent[]
  stats: [TeamStats, TeamStats]
  lines: PlayerLine[]
  /**
   * Set once an old report is slimmed (world/prune.ts): `events` then holds only the
   * moments worth a line, and the attacks down each flank are kept here as counts.
   */
  slim?: true
  /** What the manager's side had worked on in camp (domain/career/camp.ts). */
  camp?: CampFocus
  lanes?: LaneShares
}
