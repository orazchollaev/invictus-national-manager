import type { Generation } from "@/domain/world/types"

export interface AcademyView {
  level: number
  /** Points gained or lost since the game began. */
  change: number
  /** The generation coming through this year or still ahead in its run. */
  current: Generation | null
  /** The last golden generation that has come and gone. */
  lastGolden: Generation | null
}

/** What the academies look like now, for the nation page and the prospects page. */
export function academyView(
  level: number,
  start: number,
  generations: readonly Generation[] | undefined,
  year: number
): AcademyView {
  const list = generations ?? []
  const current = list.find((g) => g.from <= year && year <= g.until) ?? null
  const lastGolden = [...list].reverse().find((g) => g.kind === "golden" && g.until < year) ?? null
  return {
    level: Math.round(level),
    change: Math.round((level - start) * 10) / 10,
    current,
    lastGolden,
  }
}
