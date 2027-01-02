import type { Player, Position } from "@/domain/core/types"

/** Numbers each position asks for, in the order its players come. */
const WANTED: Record<Position, number[]> = {
  GK: [1, 12, 23],
  RB: [2, 22],
  LB: [3, 18],
  CB: [4, 5, 14, 15],
  DM: [6, 16],
  CM: [8, 20, 13],
  AM: [10, 21],
  LW: [11, 19],
  RW: [7, 17],
  ST: [9, 24, 25],
}

/**
 * Shirt numbers of a squad. The game keeps none, so they are worked out: the best
 * prospects get the number their position asks for, the rest the lowest one free.
 * Ordered by potential, which hardly moves, so a number stays with its player.
 */
export function squadNumbers(squad: Pick<Player, "id" | "pos" | "pa">[]): Map<string, number> {
  const order = [...squad].sort((a, b) => b.pa - a.pa || (a.id < b.id ? -1 : 1))
  const out = new Map<string, number>()
  const taken = new Set<number>()
  const give = (id: string, n: number) => {
    out.set(id, n)
    taken.add(n)
  }
  for (const p of order) {
    const n = WANTED[p.pos]?.find((x) => !taken.has(x))
    if (n) give(p.id, n)
  }
  let free = 1
  for (const p of order) {
    if (out.has(p.id)) continue
    while (taken.has(free)) free++
    give(p.id, free)
  }
  return out
}
