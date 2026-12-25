import { i18n } from "@/shared/i18n"
import { resolveText } from "@/shared/i18n/text"
import type { ISODate, Player } from "@/domain/core/types"

/**
 * Why a player cannot be picked right now, or null. A suspension only rules him
 * out of a match: he can still be named in a squad (`forMatch` false) and serve it.
 */
export function unavailability(
  p: Player,
  date: ISODate,
  forMatch = true,
  /** Whether his ban covers the match in question; any ban by default. */
  suspended: (p: Player) => boolean = (x) => !!x.banned
): string | null {
  if (p.injury && p.injury.until > date)
    return i18n.global.t("squad.unavailable.injured", {
      name: `${p.first} ${p.last}`,
      label: resolveText(p.injury.label),
    })
  if (forMatch && suspended(p))
    return i18n.global.t("squad.unavailable.suspended", { name: `${p.first} ${p.last}` })
  return null
}

/** The reasons for every unavailable player in a selection. */
export function unavailableIn(
  players: (Player | undefined)[],
  date: ISODate,
  forMatch = true,
  suspended?: (p: Player) => boolean
): string[] {
  return players
    .map((p) => (p ? unavailability(p, date, forMatch, suspended) : null))
    .filter((r): r is string => !!r)
}
