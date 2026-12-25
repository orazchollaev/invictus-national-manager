/**
 * The training camp between naming a squad and playing with it. One camp per squad,
 * one choice: what to work on. It helps for the next few matches and nothing more, so
 * it is a decision to enjoy, not a chore:
 *
 *   - it never stops the calendar; a manager who ignores it has his assistant run it
 *     on the morning of the match, for a smaller effect;
 *   - every focus is worth about the same against an average opponent, and the staff
 *     say which one suits the match ahead;
 *   - a camp has a star, and now and then a decision nobody planned for (a feud, a
 *     club on the phone, a youngster who looks ready).
 */
import { ageOn } from "../players/ability"
import { bondsAmong } from "../players/bonds"
import { ensureClubTies } from "../clubs/dealings"
import { adjust } from "../clubs/ties"
import type { Fixture } from "../competition/types"
import type { MatchReport, Side } from "../match/types"
import { clamp, pick, pickWeighted, streamFor } from "../core/rng"
import type { Player } from "../core/types"
import type { World } from "../world/world"
import { nudgeSupport } from "./support"

export type CampFocus = "attack" | "defence" | "setPieces" | "fitness" | "spirit" | "climate"

/** The focuses always on offer; the climate only when the matches ahead have one. */
export const CAMP_FOCUSES: readonly CampFocus[] = [
  "attack",
  "defence",
  "setPieces",
  "fitness",
  "spirit",
]

export type CampStoryKind = "feud" | "club" | "youngster" | "curfew" | "fans"
export type CampEffectKind = "morale" | "form" | "fans" | "club" | "camp"

export interface CampEffect {
  kind: CampEffectKind
  up: boolean
}

/** A decision the camp throws up: two ways to answer, neither free. */
export interface CampStory {
  kind: CampStoryKind
  /** The players it is about. */
  players: string[]
  clubId?: string
  chosen?: 0 | 1
  /** For a gamble: whether it came off. */
  good?: boolean
  effects?: CampEffect[]
}

export interface CampState {
  nationId: string
  /** The squad it is for (see World.squadKey). */
  key: string
  /** Matches it still helps in. */
  left: number
  focus?: CampFocus
  by?: "manager" | "assistant"
  /** How much of the focus's effect the side gets: 1 is a full camp. */
  power?: number
  /** The player who caught the eye. */
  star?: string
  story?: CampStory
  /** The last camp's story, so the next one tells another. */
  lastStory?: CampStoryKind
}

/** What a camp does to its side in a match. */
export interface CampBoost {
  side: Side
  /** Ability points in attack and in defence. */
  att: number
  def: number
  /** Multiplies how fast the side tires. */
  drain: number
  /** 0–1: how well drilled the side is at corners and free kicks. */
  setPiece: number
  /** 0–1: how much of the harm feuds do is taken away. */
  peace: number
}

export const CAMP_TUNING = {
  matches: 3,
  /** An assistant's camp, next to one the manager planned. */
  assistant: 0.5,
  attack: 1.5,
  defence: 1.5,
  /** Less tiredness in a match. */
  fitness: 0.3,
  /** Spirit lifts the whole side a little, and morale at once. */
  spirit: 0.7,
  spiritMorale: 5,
  /** Share of the strain of altitude, heat and travel a camp takes away. */
  climate: 0.6,
  storyChance: 0.45,
  /** Strength gap from which the staff look to the back or the front. */
  gap: 4,
  lowMorale: 50,
} as const

const T = CAMP_TUNING

/** The squad's players, as they are now. */
function squadOf(world: World, nationId: string): Player[] {
  return world.state.nations[nationId].squad.map((id) => world.state.players[id]).filter(Boolean)
}

/** A squad has been named: its camp is open. */
export function openCamp(world: World, nationId: string, key: string) {
  const old = world.state.camp
  if (old && old.nationId === nationId && old.key === key) return
  world.state.camp = {
    nationId,
    key,
    left: T.matches,
    lastStory: old?.story?.kind ?? old?.lastStory,
  }
}

/** The camp of the manager's current squad, or null when there is none to speak of. */
export function campOf(world: World): CampState | null {
  const camp = world.state.camp
  const me = world.userNation
  if (!camp || !me || camp.nationId !== me || camp.left <= 0) return null
  return campMatches(world, camp).length ? camp : null
}

/** The matches ahead that a camp would help in. */
export function campMatches(world: World, camp: CampState): Fixture[] {
  return world
    .fixturesOf(camp.nationId, world.state.date)
    .filter((f) => !f.result && world.squadKey(f, camp.nationId) === camp.key)
    .slice(0, camp.left)
}

const sideOf = (f: Fixture, me: string): Side => (f.home === me ? "home" : "away")

function strained(world: World, camp: CampState): boolean {
  return campMatches(world, camp).some(
    (f) => (world.conditionsFor(f)[sideOf(f, camp.nationId)]?.points ?? 0) > 0
  )
}

/** What the camp can work on. */
export function campChoices(world: World, camp: CampState): CampFocus[] {
  return strained(world, camp) ? ["climate", ...CAMP_FOCUSES] : [...CAMP_FOCUSES]
}

/** What the staff would work on, from the match ahead and the mood of the squad. */
export function campAdvice(world: World, camp: CampState): CampFocus {
  if (strained(world, camp)) return "climate"
  const squad = squadOf(world, camp.nationId)
  const morale = squad.reduce((a, p) => a + p.morale, 0) / Math.max(1, squad.length)
  if (morale < T.lowMorale) return "spirit"
  const next = campMatches(world, camp)[0]
  if (next) {
    const opp = next.home === camp.nationId ? next.away : next.home
    const gap = world.strengthOf(camp.nationId) - world.strengthOf(opp)
    if (gap < -T.gap) return "defence"
    if (gap > T.gap) return "attack"
  }
  return world.state.competitions[camp.key] ? "fitness" : "setPieces"
}

/** Hold the camp. False when it has been held already or that focus is not on offer. */
export function holdCamp(
  world: World,
  focus: CampFocus,
  by: "manager" | "assistant" = "manager"
): boolean {
  const camp = campOf(world)
  if (!camp || camp.focus || !campChoices(world, camp).includes(focus)) return false
  camp.focus = focus
  camp.by = by
  camp.power = by === "manager" ? 1 : T.assistant
  const squad = squadOf(world, camp.nationId)
  if (focus === "spirit")
    for (const p of squad) lift(p, Math.round(T.spiritMorale * (camp.power ?? 1)))
  // The assistant's camp is a quiet one: the stories are the manager's.
  if (by === "assistant") return true

  const rng = streamFor(world.state.seed, "camp", camp.nationId, camp.key)
  const fit = squad.filter((p) => !p.injury)
  if (fit.length) {
    const star = pickWeighted(rng, fit, (p) => p.pers.professionalism + 2)
    star.form = clamp(star.form + 1, -5, 5)
    camp.star = star.id
  }
  if (rng() < T.storyChance) camp.story = storyFor(world, camp, squad, rng)
  return true
}

/** On the morning of a match, the assistant runs the camp nobody planned. */
export function assistantCamp(world: World) {
  const camp = campOf(world)
  if (camp && !camp.focus && world.userMatchDue())
    holdCamp(world, campAdvice(world, camp), "assistant")
}

// ── Stories ─────────────────────────────────────────────────────────────────

function storyFor(
  world: World,
  camp: CampState,
  squad: Player[],
  rng: () => number
): CampStory | undefined {
  const options: CampStory[] = [{ kind: "fans", players: [] }]
  const feuds = bondsAmong(squad).filter((b) => b.kind === "feud")
  if (feuds.length) {
    const f = pick(rng, feuds)
    options.push({ kind: "feud", players: [f.a, f.b] })
  }
  const best = [...squad].sort((a, b) => b.ca - a.ca)
  const rested = best.slice(0, 5).filter((p) => p.clubId && world.clubs.has(p.clubId))
  if (rested.length) {
    const p = pick(rng, rested)
    options.push({ kind: "club", players: [p.id], clubId: p.clubId })
  }
  const young = squad.filter((p) => ageOn(p.born, world.state.date) <= 21)
  if (young.length) options.push({ kind: "youngster", players: [pick(rng, young).id] })
  const hot = squad.filter((p) => p.pers.temperament >= 14)
  if (hot.length) options.push({ kind: "curfew", players: [pick(rng, hot).id] })
  const fresh = options.filter((o) => o.kind !== camp.lastStory)
  return fresh.length ? pick(rng, fresh) : undefined
}

const lift = (p: Player, by: number) => (p.morale = clamp(p.morale + by, 0, 100))

/** The manager's answer to the camp's story. */
export function answerCamp(world: World, option: 0 | 1): CampStory | null {
  const camp = campOf(world)
  const story = camp?.story
  if (!camp || !story || story.chosen !== undefined) return null
  const s = world.state
  const rng = streamFor(s.seed, "camp-story", camp.key, option)
  const effects: CampEffect[] = []
  const about = story.players.map((id) => s.players[id]).filter(Boolean)
  const morale = (players: Player[], by: number) => {
    for (const p of players) lift(p, by)
    effects.push({ kind: "morale", up: by > 0 })
  }
  const form = (by: number) => {
    for (const p of about) p.form = clamp(p.form + by, -5, 5)
    effects.push({ kind: "form", up: by > 0 })
  }
  const work = (by: number) => {
    camp.power = clamp((camp.power ?? 1) + by, 0.25, 1.5)
    effects.push({ kind: "camp", up: by > 0 })
  }
  const fans = (by: number) => {
    nudgeSupport(world, by)
    effects.push({ kind: "fans", up: by > 0 })
  }
  const club = (by: number) => {
    if (story.clubId) adjust(ensureClubTies(world), story.clubId, by, s.date)
    effects.push({ kind: "club", up: by > 0 })
  }
  const gamble = (chance: number) => (story.good = rng() < chance)

  switch (story.kind) {
    case "feud":
      // Talk it out, or run it out of them.
      if (option === 0) morale(about, gamble(0.65) ? 8 : -6)
      else {
        work(0.15)
        morale(about, -4)
      }
      break
    case "club":
      // Rest him as his club asks, or work him like the rest.
      if (option === 0) {
        club(6)
        work(-0.1)
      } else {
        form(1)
        club(-5)
      }
      break
    case "youngster":
      // With the starters, or one step at a time.
      if (option === 0) {
        if (gamble(0.6)) {
          form(2)
          morale(about, 6)
        } else morale(about, -6)
      } else morale(about, 3)
      break
    case "curfew":
      // Laugh it off, or fine him.
      if (option === 0) morale(squadOf(world, camp.nationId), gamble(0.5) ? 3 : -3)
      else {
        work(0.1)
        morale(about, -8)
      }
      break
    case "fans":
      // Open the gates, or work behind closed doors.
      if (option === 0) {
        fans(2.5)
        work(-0.1)
      } else {
        work(0.2)
        fans(-1.5)
      }
      break
  }
  story.chosen = option
  story.effects = effects
  return story
}

// ── The match ───────────────────────────────────────────────────────────────

/** The camp that counts in a match: held, for this squad, and not worn off. */
function campFor(world: World, f: Fixture): CampState | null {
  const camp = world.state.camp
  const me = world.userNation
  if (!camp?.focus || !me || camp.nationId !== me || camp.left <= 0) return null
  if (f.home !== me && f.away !== me) return null
  return world.squadKey(f, me) === camp.key ? camp : null
}

/** What the camp gives the manager's side in a match, if anything. */
export function campBoost(world: World, f: Fixture): CampBoost | undefined {
  const camp = campFor(world, f)
  if (!camp) return undefined
  const power = camp.power ?? 1
  const on = (focus: CampFocus, value: number) => (camp.focus === focus ? value * power : 0)
  const spirit = on("spirit", T.spirit)
  return {
    side: sideOf(f, camp.nationId),
    att: on("attack", T.attack) + spirit,
    def: on("defence", T.defence) + spirit,
    drain: 1 - on("fitness", T.fitness),
    setPiece: Math.min(1.5, on("setPieces", 1)),
    peace: Math.min(1, on("spirit", 0.5)),
  }
}

/** Share of the climate's strain the manager's side still feels in a match. */
export function campStrain(world: World, f: Fixture): number {
  const camp = campFor(world, f)
  return camp?.focus === "climate" ? 1 - Math.min(1, T.climate * (camp.power ?? 1)) : 1
}

/** After the match: one fewer left, and the report remembers what the side had worked on. */
export function campAfterMatch(world: World, f: Fixture, report: MatchReport) {
  const camp = campFor(world, f)
  if (!camp) return
  report.camp = camp.focus
  camp.left--
}
