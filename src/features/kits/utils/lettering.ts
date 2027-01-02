import type { Player } from "@/domain/core/types"

/** Scripts drawn as wide as they are high: no condensed face covers them. */
const WIDE = /[^\u0000-\u052F\u1E00-\u1EFF]/
/** Chinese characters, kana and Hangul fill a whole square each. */
const SQUARE = /[\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF]/

/**
 * The size at which a name fills `share` percent of the box around it, up to `max` px.
 * The box needs `container-type: inline-size`.
 */
export function fitSize(text: string, share: number, max: number): string {
  const em = SQUARE.test(text) ? 1 : WIDE.test(text) ? 0.8 : 0.45
  return `min(${max}px, ${(share / (Math.max(text.length, 3) * em)).toFixed(1)}cqw)`
}

/** The name on a shirt's back. Only Turkic names have a dotted capital İ. */
export function backName(p: Pick<Player, "last" | "nationId">): string {
  return p.last.toLocaleUpperCase(p.nationId === "TUR" || p.nationId === "AZE" ? "tr" : "en")
}
