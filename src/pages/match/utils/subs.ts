import type { LivePlayer, LiveSide } from "@/domain/match/engine"
import { positionFit } from "@/domain/players/ability"
import type { Position } from "@/domain/core/types"

export type SubReason = "injured" | "tired" | "booked" | "poor"

export interface SubSuggestion {
  outId: string
  inId: string
  reason: SubReason
}

/** Temperament (1–20) from which a booked player is a real risk of a second yellow. */
const HOT = 12

/** What a bench player would give in a slot. */
export function benchValue(p: LivePlayer, slot: Position): number {
  return p.base * positionFit({ pos: p.natural, alt: p.alt }, slot)
}

/** How badly a player on the pitch needs taking off, and why; null when he is fine. */
function concern(
  p: LivePlayer,
  rating: number | undefined,
  minute: number
): { score: number; reason: SubReason } | null {
  if (p.injured) return { score: 100, reason: "injured" }
  if (p.stamina < 60) return { score: 70 - p.stamina, reason: "tired" }
  if (p.yellow > 0 && minute >= 50 && p.temperament >= HOT)
    return { score: 12 + (p.temperament - HOT) * 2, reason: "booked" }
  if (rating !== undefined && rating < 6.2 && minute >= 45)
    return { score: (6.2 - rating) * 20, reason: "poor" }
  return null
}

/**
 * The changes the staff would make now: the injured, the tired, the booked hothead and
 * the player having a poor game, each for the bench player who would do best in his
 * slot. A change is only suggested when the replacement is not clearly weaker than the
 * man as he is playing now (an injured player always goes). Keepers only for an injury.
 */
export function suggestSubs(
  side: LiveSide,
  ratings: Record<string, number>,
  minute: number,
  left: number,
  max = 3
): SubSuggestion[] {
  if (left <= 0 || !side.bench.length) return []
  const worries = side.pitch
    .map((p) => ({ p, c: concern(p, ratings[p.id], minute) }))
    .filter(
      (x): x is { p: LivePlayer; c: NonNullable<typeof x.c> } =>
        !!x.c && (x.p.slot !== "GK" || x.c.reason === "injured")
    )
    .sort((a, b) => b.c.score - a.c.score)
  const used = new Set<string>()
  const out: SubSuggestion[] = []
  for (const { p, c } of worries) {
    if (out.length >= Math.min(left, max)) break
    let best: LivePlayer | null = null
    let bestValue = -1
    for (const b of side.bench) {
      if (used.has(b.id)) continue
      if ((b.natural === "GK") !== (p.slot === "GK")) continue
      const v = benchValue(b, p.slot)
      if (v > bestValue) {
        best = b
        bestValue = v
      }
    }
    if (!best) continue
    if (c.reason !== "injured" && bestValue < p.eff * 0.95) continue
    used.add(best.id)
    out.push({ outId: p.id, inId: best.id, reason: c.reason })
  }
  return out
}
