import type { Component } from "vue"
import { Flag, HeartPulse, MountainSnow, Shield, Swords, Users } from "@lucide/vue"
import { campOf, type CampFocus, type CampState } from "@/domain/career/camp"
import type { World } from "@/domain/world/world"

/** Each camp focus as it is drawn wherever it shows. */
export const CAMP_ICONS: Record<CampFocus, Component> = {
  attack: Swords,
  defence: Shield,
  setPieces: Flag,
  fitness: HeartPulse,
  spirit: Users,
  climate: MountainSnow,
}

/**
 * The camp as it stands, copied story and all. The engine changes both in place, and a
 * component handed the same story object would not notice that it had been answered.
 */
export function campSnapshot(world: World): CampState | null {
  const camp = campOf(world)
  return camp && { ...camp, story: camp.story && { ...camp.story } }
}
