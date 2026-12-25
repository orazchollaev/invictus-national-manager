import { i18n } from "@/shared/i18n"
import { formatNumber } from "@/shared/i18n/numbers"
import type { Confed } from "@/domain/core/types"
import type { CompetitionInstance } from "@/domain/competition/types"
import { hostLevelOf, type HostLevel } from "@/domain/world/stadiums"

/** What a hosting level means for a nation of this confederation. */
export function levelName(level: HostLevel, confed: Confed): string {
  const t = i18n.global.t
  if (level === "world-cup") return t("stadiums.levelName.world-cup")
  if (level === "continental") return t(`stadiums.levelName.${confed}`)
  return t("stadiums.levelName.regional")
}

export const seats = (n: number) => formatNumber(n)

/** "40,000" → "40k" for tight spots. */
export const seatsShort = (n: number) =>
  n >= 1000 ? `${Math.round(n / 1000)}k` : String(Math.round(n))

/** Upcoming tournaments a nation hosts, at a level. */
export function hostedAt(
  competitions: CompetitionInstance[],
  nationId: string,
  level: HostLevel,
  today: string
): CompetitionInstance[] {
  return competitions
    .filter((c) => c.hosts.includes(nationId) && c.end >= today && hostLevelOf(c.kind) === level)
    .sort((a, b) => (a.start < b.start ? -1 : 1))
}
