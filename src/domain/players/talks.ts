/**
 * The manager's word with one of his players, away from the press: praise, a nudge
 * to keep going, a promise of a place, a warning, or a plea to come out of
 * international retirement.
 *
 * What a word does depends on who hears it. An ambitious player takes "I am
 * watching you" to heart; a hot-headed one does not take a warning well; a
 * professional answers one by working harder. A promise lifts him at once and is
 * judged when the next squad is named: kept, it is remembered; broken, it hurts
 * far more than it ever helped.
 *
 * One talk per player a month, so words do not lose their weight.
 */
import { addDays, daysBetween } from "../calendar/dates"
import { clamp, streamFor } from "../core/rng"
import { fullName, ageOn } from "./ability"
import { msg, type Msg } from "../core/text"
import type { Player } from "../core/types"
import type { World } from "../world/world"

export type TalkKind = "praise" | "encourage" | "promise" | "warn" | "comeback"

export const TALK_KINDS: readonly TalkKind[] = [
  "praise",
  "encourage",
  "promise",
  "warn",
  "comeback",
]

export const TALK_TUNING = {
  /** Days before the same player can be spoken to again. */
  cooldown: 30,
  /** A plea to come back can be made once a year. */
  comebackCooldown: 365,
  /** Retired players older than this will not come back. */
  comebackMaxAge: 34,
  /** Promises he can have open at once. */
  maxPromises: 3,
  promiseLift: 10,
  promiseKept: 3,
  promiseBroken: -15,
} as const

const T = TALK_TUNING

/** Why a kind of talk is not on offer, or null when it is. */
export type TalkBlock =
  "wait" | "inSquad" | "notInSquad" | "promised" | "tooMany" | "retired" | "notRetired" | "tooOld"

export interface TalkOutcome {
  kind: TalkKind
  /** Change in his morale. */
  morale: number
  /** How he took it: good, ok or bad. */
  mood: "good" | "ok" | "bad"
  reaction: Msg
  /** For a plea to come back: whether he said yes. */
  back?: boolean
}

function talks(world: World) {
  return (world.state.career.talks ??= { last: {}, promises: [] })
}

function inSquad(world: World, p: Player): boolean {
  const me = world.state.career.nationId
  return !!me && world.state.nations[me].squad.includes(p.id)
}

/** When he can next be spoken to, or null if he can be now. */
export function nextTalk(world: World, p: Player): string | null {
  const last = talks(world).last[p.id]
  if (!last) return null
  const wait = p.intlRetired ? T.comebackCooldown : T.cooldown
  const due = addDays(last, wait)
  return due > world.state.date ? due : null
}

/** Whether each kind of talk is open with him, and if not, why. */
export function talkBlock(world: World, p: Player, kind: TalkKind): TalkBlock | null {
  if (nextTalk(world, p)) return "wait"
  if (kind === "comeback") {
    if (!p.intlRetired) return "notRetired"
    if (ageOn(p.born, world.state.date) > T.comebackMaxAge) return "tooOld"
    return null
  }
  if (p.intlRetired) return "retired"
  const t = talks(world)
  switch (kind) {
    case "praise":
      return null
    case "encourage":
      return inSquad(world, p) ? "inSquad" : null
    case "promise":
      if (t.promises.includes(p.id)) return "promised"
      if (t.promises.length >= T.maxPromises) return "tooMany"
      return inSquad(world, p) ? "inSquad" : null
    case "warn":
      return inSquad(world, p) ? null : "notInSquad"
  }
}

/** −1 … +1 from a 1–20 personality trait, 0 for an ordinary one. */
const lean = (v: number) => clamp((v - 11) / 9, -1, 1)

/** Have the word with him. Null when that talk is not open (see talkBlock). */
export function talkTo(world: World, playerId: string, kind: TalkKind): TalkOutcome | null {
  const p = world.state.players[playerId]
  if (!p || talkBlock(world, p, kind)) return null
  const rng = streamFor(world.state.seed, "talk", p.id, world.state.date)
  const { ambition, temperament, professionalism, loyalty } = p.pers
  const t = talks(world)
  let morale = 0
  let back: boolean | undefined
  /** Set where how he took it is not simply how much it moved him. */
  let took: TalkOutcome["mood"] | undefined
  switch (kind) {
    case "praise":
      // Praise for a player out of form rings hollow.
      morale = p.form >= 0 ? 6 + 2 * lean(ambition) : 2
      break
    case "encourage":
      morale = 4 + 4 * lean(ambition)
      break
    case "promise":
      morale = T.promiseLift
      t.promises.push(p.id)
      break
    case "warn": {
      // A professional answers by working harder; a hot head takes it personally.
      const answers = lean(professionalism) - lean(21 - temperament) * 0.5
      morale = answers >= 0 ? -2 : -8 + 4 * answers
      took = answers >= 0 ? "good" : "bad"
      if (answers >= 0) p.form = clamp(p.form + 1, -5, 5)
      break
    }
    case "comeback": {
      const chance = clamp(0.12 + lean(loyalty) * 0.25 + (p.morale - 55) / 200, 0.05, 0.65)
      back = rng() < chance
      took = back ? "good" : "bad"
      if (back) {
        p.intlRetired = false
        morale = 15
        world.news(
          "callup",
          msg("talk.news.backTitle", { name: fullName(p) }),
          msg("talk.news.backBody", { name: fullName(p) }),
          true,
          `/player/${p.id}`
        )
      }
      break
    }
  }
  t.last[p.id] = world.state.date
  morale = Math.round(morale)
  p.morale = Math.round(clamp(p.morale + morale, 0, 100))
  const mood: TalkOutcome["mood"] = took ?? (morale >= 5 ? "good" : morale >= 0 ? "ok" : "bad")
  return {
    kind,
    morale,
    mood,
    back,
    reaction: msg(`talk.react.${kind}.${mood}`, { name: p.first }),
  }
}

/**
 * The squad is named: every promise is judged. Kept, a little more goodwill; broken,
 * a lot less, and the papers hear of it. A player injured or retired since the
 * promise is let off — that was not the manager's choice.
 */
export function judgePromises(world: World, squad: readonly string[]) {
  const t = world.state.career.talks
  if (!t?.promises.length) return
  const named = new Set(squad)
  for (const id of t.promises) {
    const p = world.state.players[id]
    if (!p) continue
    if (named.has(id)) {
      p.morale = Math.round(clamp(p.morale + T.promiseKept, 0, 100))
      continue
    }
    const excused = p.intlRetired || (p.injury && p.injury.until > world.state.date)
    if (excused) continue
    p.morale = Math.round(clamp(p.morale + T.promiseBroken, 0, 100))
    world.news(
      "callup",
      msg("talk.news.brokenTitle", { name: fullName(p) }),
      msg("talk.news.brokenBody", { name: fullName(p) }),
      true,
      `/player/${p.id}`
    )
  }
  t.promises = []
}

/** Days until he can be spoken to again, for the screen. */
export function daysToTalk(world: World, p: Player): number {
  const next = nextTalk(world, p)
  return next ? daysBetween(world.state.date, next) : 0
}
