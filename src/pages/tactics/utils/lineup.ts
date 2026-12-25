import type { Player, Position } from "@/domain/core/types"
import { matchAbility, positionFit, positionGroup } from "@/domain/players/ability"
import type { SheetSlot } from "@/domain/match/types"

/**
 * The eleven for a new shape: each slot keeps its player. Always one entry per slot,
 * empty ones without a player.
 */
export function carryFormation(xi: SheetSlot[], positions: Position[]): SheetSlot[] {
  return positions.map((pos, i) => ({ playerId: xi[i]?.playerId ?? "", pos }))
}

/** Put a player in a slot. If he is already in another, the two swap. */
export function placePlayer(
  xi: SheetSlot[],
  positions: Position[],
  index: number,
  playerId: string
): SheetSlot[] {
  const out = carryFormation(xi, positions)
  const from = out.findIndex((s) => s.playerId === playerId)
  if (from >= 0 && from !== index) out[from].playerId = out[index].playerId
  out[index].playerId = playerId
  return out
}

/** Swap the players of two slots (either may be empty). */
export function swapSlots(
  xi: SheetSlot[],
  positions: Position[],
  a: number,
  b: number
): SheetSlot[] {
  const out = carryFormation(xi, positions)
  const held = out[a].playerId
  out[a].playerId = out[b].playerId
  out[b].playerId = held
  return out
}

export type Line = "GK" | "DEF" | "MID" | "FWD"

export interface LineStrength {
  /** Average match strength of the line's players in their slots, or null when it is empty. */
  value: number | null
  /** Players in the line who are out of their best position. */
  offPosition: number
}

/**
 * How strong each line of the eleven is: every player's match ability, discounted for
 * playing out of position, averaged over his line. The engine weighs the same two things.
 */
export function lineStrength(
  players: (Player | undefined)[],
  positions: Position[]
): Record<Line, LineStrength> {
  const sum: Record<Line, [number, number, number]> = {
    GK: [0, 0, 0],
    DEF: [0, 0, 0],
    MID: [0, 0, 0],
    FWD: [0, 0, 0],
  }
  positions.forEach((pos, i) => {
    const p = players[i]
    if (!p) return
    const fit = positionFit(p, pos)
    const s = sum[positionGroup(pos)]
    s[0] += matchAbility(p) * fit
    s[1]++
    if (fit < 1) s[2]++
  })
  const out = {} as Record<Line, LineStrength>
  for (const k of Object.keys(sum) as Line[]) {
    const [total, n, off] = sum[k]
    out[k] = { value: n ? total / n : null, offPosition: off }
  }
  return out
}

/** What a new eleven changes: who comes in, who drops out, who moves to another slot. */
export function lineupDiff(
  before: SheetSlot[],
  after: SheetSlot[]
): { in: string[]; out: string[]; moved: string[] } {
  const was = new Map(before.filter((s) => s.playerId).map((s) => [s.playerId, s.pos]))
  const now = new Map(after.filter((s) => s.playerId).map((s) => [s.playerId, s.pos]))
  return {
    in: [...now.keys()].filter((id) => !was.has(id)),
    out: [...was.keys()].filter((id) => !now.has(id)),
    moved: [...now.keys()].filter((id) => was.has(id) && was.get(id) !== now.get(id)),
  }
}
