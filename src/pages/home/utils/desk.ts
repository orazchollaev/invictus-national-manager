import type { World } from "@/domain/world/world"
import { STAFF_ROLES, staffIn } from "@/domain/career/staff"
import { nextTalk, TALK_TUNING } from "@/domain/players/talks"
import { eligibleFor, nextApproach } from "@/domain/players/heritage"
import { ageOn, fullName } from "@/domain/players/ability"
import { addDays } from "@/domain/calendar/dates"
import { compText, msg, stageText, type Text } from "@/domain/core/text"
import { youthTeams } from "@/domain/world/youth"
import { youthProgress } from "@/features/competitions/utils/youth"

export type DeskKind =
  "staff" | "talk" | "comeback" | "eligible" | "promises" | "youth" | "youthDone"

export interface DeskItem {
  kind: DeskKind
  key: string
  /** Where tapping it goes. */
  to: string
  params: Record<string, string | number>
  /** Parameters that are engine text, put into words by the panel. */
  texts?: Record<string, Text>
}

/** A finished youth tournament stays on the desk this long. */
const YOUTH_DONE_DAYS = 21

/** Below this morale a player who has been called up is worth a word. */
const LOW_MORALE = 40
/** Players spoken of at once, so the desk stays short. */
const MOST_TALKS = 2
/** A squad's worth: who is good enough to matter is judged against its last place. */
const SQUAD = 23

/**
 * The things a manager can do between matches that the game will not stop for:
 * an empty post in the backroom, a player whose head is down, a retired star who
 * might come back, dual nationals who could still choose his side, promises to
 * keep. Each shows only while it is worth doing, so the desk is a short list of
 * what he can act on now — and how he learns those parts of the game exist.
 */
export function deskItems(w: World): DeskItem[] {
  const me = w.state.career.nationId
  if (!me) return []
  const s = w.state
  const out: DeskItem[] = []

  const vacant = STAFF_ROLES.filter((r) => !staffIn(w, r)).length
  if (vacant) out.push({ kind: "staff", key: "staff", to: "/staff", params: { n: vacant } })

  const pool = w.pool(me)
  const active = pool.filter((p) => !p.intlRetired).sort((a, b) => b.ca - a.ca)
  const bar = active[Math.min(SQUAD, active.length) - 1]?.ca ?? 0
  const lastYear = addDays(s.date, -365)
  const squad = new Set(s.nations[me].squad)

  pool
    .filter(
      (p) =>
        !p.intlRetired &&
        p.morale < LOW_MORALE &&
        (squad.has(p.id) || (p.lastCall ?? "") >= lastYear) &&
        !nextTalk(w, p)
    )
    .sort((a, b) => a.morale - b.morale)
    .slice(0, MOST_TALKS)
    .forEach((p) =>
      out.push({
        kind: "talk",
        key: `talk-${p.id}`,
        to: `/player/${p.id}`,
        params: { name: fullName(p) },
      })
    )

  const back = pool
    .filter(
      (p) =>
        p.intlRetired &&
        p.ca >= bar &&
        ageOn(p.born, s.date) <= TALK_TUNING.comebackMaxAge &&
        !nextTalk(w, p)
    )
    .sort((a, b) => b.ca - a.ca)[0]
  if (back)
    out.push({
      kind: "comeback",
      key: `back-${back.id}`,
      to: `/player/${back.id}`,
      params: { name: fullName(back) },
    })

  const eligible = eligibleFor(w, me).filter((p) => p.ca >= bar - 3 && !nextApproach(w, p))
  if (eligible.length)
    out.push({
      kind: "eligible",
      key: "eligible",
      to: "/squad/eligible",
      params: { n: eligible.length, name: fullName(eligible[0]) },
    })

  youthItem(w, me, out)

  const promises = s.career.talks?.promises.length ?? 0
  if (promises && s.pendingCallup)
    out.push({ kind: "promises", key: "promises", to: "/squad/callup", params: { n: promises } })

  return out
}

/**
 * The user's youngsters at a youth tournament: drawn in and on their way, or just
 * finished — with the names worth a look, so he can call them up.
 */
function youthItem(w: World, me: string, out: DeskItem[]) {
  const s = w.state
  const recent = addDays(s.date, -YOUTH_DONE_DAYS)
  const t = (s.youth?.tournaments ?? []).find(
    (y) => (y.status !== "done" || y.end >= recent) && youthTeams(y).includes(me)
  )
  if (!t) return
  const tally = t.tally ?? {}
  const squad = t.squads?.[me]
  const players = squad
    ? squad.map((id) => s.players[id]).filter(Boolean)
    : w.pool(me).filter((p) => !p.intlRetired && ageOn(p.born, t.start) <= t.maxAge)
  const names = players
    .sort(
      (a, b) =>
        (tally[b.id]?.[1] ?? 0) - (tally[a.id]?.[1] ?? 0) ||
        (tally[b.id]?.[0] ?? 0) - (tally[a.id]?.[0] ?? 0) ||
        b.ca - a.ca
    )
    .slice(0, 2)
    .map((p) => fullName(p))
    .join(", ")
  const progress = youthProgress(t, me)
  const status: Text = progress.champion
    ? msg("youth.champions")
    : progress.out
      ? msg("youth.outAt", { stage: stageText(progress.stage) })
      : s.date < t.start
        ? msg("youth.startsOn", { date: t.start })
        : stageText(progress.stage)
  out.push({
    kind: t.status === "done" ? "youthDone" : "youth",
    key: `youth-${t.id}`,
    to: `/youth/${t.id}`,
    params: { names: names || "—" },
    texts: { comp: compText(t.defId, t.year), status },
  })
}
