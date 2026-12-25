/**
 * The backroom staff the federation pays for: an assistant coach, a goalkeeping
 * coach, a fitness coach and a scout. Each is rated one to five stars and does
 * one thing a manager can feel:
 *
 *   assistant  lifts the morale of every player he calls up
 *   gk         develops the goalkeepers faster, and slows their decline
 *   fitness    gets players injured on international duty back sooner
 *   scout      narrows the guess at a player's potential
 *
 * Their stars together cannot pass the federation's budget, which grows with its
 * standing. Each role has three candidates a year to choose from. The staff are
 * the federation's: a new job starts with an empty room.
 */
import { addDays, daysBetween } from "../calendar/dates"
import { cultureOf, nameFrom } from "../players/lifecycle"
import { clamp, streamFor } from "../core/rng"
import type { Player } from "../core/types"
import type { World } from "../world/world"

export type StaffRole = "assistant" | "gk" | "fitness" | "scout"

export const STAFF_ROLES: readonly StaffRole[] = ["assistant", "gk", "fitness", "scout"]

export interface StaffMember {
  id: string
  role: StaffRole
  first: string
  last: string
  nationId: string
  /** Key the face is drawn from. */
  face: string
  /** 1–5 stars. */
  quality: number
}

export const STAFF_TUNING = {
  candidates: 3,
  /** Development boost per star of the goalkeeping coach. */
  gkGrowth: 0.04,
  /** Share of an injury's remaining time saved per star of the fitness coach. */
  healPerStar: 0.06,
} as const

const T = STAFF_TUNING

function staffOf(world: World) {
  return (world.state.career.staff ??= {})
}

/** The member in a role, if the post is filled. */
export function staffIn(world: World, role: StaffRole): StaffMember | undefined {
  return world.state.career.staff?.[role]
}

/** Stars of the member in a role, 0 when the post is empty. */
export function staffStars(world: World, role: StaffRole): number {
  return staffIn(world, role)?.quality ?? 0
}

/** Stars the federation will pay for: more for a federation of standing. */
export function staffBudget(world: World): number {
  const me = world.state.career.nationId
  if (!me) return 0
  return clamp(3 + Math.round(world.state.nations[me].reputation), 4, 13)
}

/** Stars already spent, leaving `except` out (the post about to change hands). */
export function staffSpent(world: World, except?: StaffRole): number {
  return STAFF_ROLES.filter((r) => r !== except).reduce((n, r) => n + staffStars(world, r), 0)
}

/** This year's three candidates for a role: the same all year, new each January. */
export function staffCandidates(world: World, role: StaffRole): StaffMember[] {
  const me = world.state.career.nationId
  if (!me) return []
  const year = world.state.date.slice(0, 4)
  const rng = streamFor(world.state.seed, "staff", me, role, year)
  const cultures = world.def(me).cultures
  const out: StaffMember[] = []
  for (let i = 0; i < T.candidates; i++) {
    const [first, last] = nameFrom(cultures.length ? cultureOf(cultures, rng) : "english", rng)
    // One affordable name, one solid, one the best the market has — rarely a five.
    const base = [1, 3, 4][i]
    const quality = clamp(base + (rng() < 0.3 ? 1 : 0) - (rng() < 0.2 ? 1 : 0), 1, 5)
    out.push({
      id: `${me}:${role}:${year}:${i}`,
      role,
      first,
      last,
      nationId: me,
      face: `staff:${world.state.seed}:${me}:${role}:${year}:${i}`,
      quality,
    })
  }
  return out
}

/** Why a candidate cannot be hired, or null when he can. */
export function hireBlock(world: World, member: StaffMember): "budget" | "same" | null {
  if (staffIn(world, member.role)?.id === member.id) return "same"
  return staffSpent(world, member.role) + member.quality > staffBudget(world) ? "budget" : null
}

export function hireStaff(world: World, member: StaffMember): boolean {
  if (hireBlock(world, member)) return false
  staffOf(world)[member.role] = member
  return true
}

export function releaseStaff(world: World, role: StaffRole) {
  const staff = world.state.career.staff
  if (staff) delete staff[role]
}

// ── What they do ─────────────────────────────────────────────────────────────

/** The squad is named: the assistant's word lifts everyone called. */
export function assistantOnCallup(world: World, squad: readonly string[]) {
  const stars = staffStars(world, "assistant")
  if (!stars) return
  for (const id of squad) {
    const p = world.state.players[id]
    if (p) p.morale = Math.round(clamp(p.morale + stars, 0, 100))
  }
}

/** The goalkeeping coach's boost to a keeper's season of development. */
export function gkGrowthBoost(world: World, p: Player): number {
  if (p.pos !== "GK" || p.nationId !== world.state.career.nationId) return 0
  return staffStars(world, "gk") * T.gkGrowth
}

/** The fitness coach takes days off an injury picked up on international duty. */
export function fitnessOnInjury(world: World, p: Player) {
  const stars = staffStars(world, "fitness")
  if (!stars || !p.injury || p.nationId !== world.state.career.nationId) return
  const left = daysBetween(world.state.date, p.injury.until)
  const saved = Math.floor(left * stars * T.healPerStar)
  if (saved > 0) p.injury.until = addDays(p.injury.until, -saved)
}

/** How much the scout narrows a potential estimate, in points either side. */
export function scoutNarrowing(world: World): number {
  return staffStars(world, "scout")
}
