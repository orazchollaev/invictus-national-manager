import type { World } from "@/engine/world/world"
import { STAFF_ROLES, staffIn } from "@/engine/career/staff"
import { nextTalk, TALK_TUNING } from "@/engine/players/talks"
import { eligibleFor, nextApproach } from "@/engine/players/heritage"
import { ageOn, fullName } from "@/engine/players/ability"
import { addDays } from "@/engine/calendar/dates"

export type DeskKind = "staff" | "talk" | "comeback" | "eligible" | "promises"

export interface DeskItem {
  kind: DeskKind
  key: string
  /** Where tapping it goes. */
  to: string
  params: Record<string, string | number>
}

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

  const promises = s.career.talks?.promises.length ?? 0
  if (promises && s.pendingCallup)
    out.push({ kind: "promises", key: "promises", to: "/squad/callup", params: { n: promises } })

  return out
}
