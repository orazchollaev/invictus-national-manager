import { SQUAD_SHAPE, selectionValue } from "@/domain/ai/squad"
import { positionGroup } from "@/domain/players/ability"
import type { ISODate, Player, PositionGroup } from "@/domain/core/types"

export const SQUAD_MAX = 26
export const GROUPS: PositionGroup[] = ["GK", "DEF", "MID", "FWD"]

/** How many of each line a full squad wants: the staff's own shape. */
export function depthTarget(g: PositionGroup): number {
  return SQUAD_SHAPE[g] ?? 0
}

/**
 * Whether a line has enough players: three keepers exactly, and the outfield lines
 * within two of the staff's shape.
 */
export function depthStatus(g: PositionGroup, n: number): "ok" | "low" | "high" {
  const want = depthTarget(g)
  if (g === "GK") return n < want ? "low" : n > want ? "high" : "ok"
  return n < want - 2 ? "low" : n > want + 2 ? "high" : "ok"
}

/** Players per line in a selection. */
export function depthCounts(ids: Iterable<string>, byId: (id: string) => Player | undefined) {
  const c: Record<PositionGroup, number> = { GK: 0, DEF: 0, MID: 0, FWD: 0 }
  for (const id of ids) {
    const p = byId(id)
    if (p) c[positionGroup(p.pos)]++
  }
  return c
}

/**
 * Fill the squad up to `size` around the players already picked, never dropping one:
 * first each line up to the staff's shape, then the best of the rest (never a fourth
 * keeper). Players promised a place come first.
 */
export function autoFill(
  pool: Player[],
  picked: Iterable<string>,
  date: ISODate,
  canPick: (p: Player) => boolean,
  promised: readonly string[] = [],
  size = SQUAD_MAX
): string[] {
  const chosen = new Set(picked)
  const byId = new Map(pool.map((p) => [p.id, p]))
  const owed = new Set(promised)
  const value = new Map<string, number>()
  const free = pool.filter((p) => !chosen.has(p.id) && canPick(p))
  for (const p of free) value.set(p.id, selectionValue(p, date) + (owed.has(p.id) ? 100 : 0))
  free.sort((a, b) => value.get(b.id)! - value.get(a.id)!)
  const counts = depthCounts(chosen, (id) => byId.get(id))
  for (const g of GROUPS) {
    for (const p of free) {
      if (chosen.size >= size || counts[g] >= depthTarget(g)) break
      if (positionGroup(p.pos) !== g || chosen.has(p.id)) continue
      chosen.add(p.id)
      counts[g]++
    }
  }
  for (const p of free) {
    if (chosen.size >= size) break
    if (chosen.has(p.id) || p.pos === "GK") continue
    chosen.add(p.id)
  }
  return [...chosen]
}
