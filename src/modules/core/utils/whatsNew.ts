/**
 * What a player coming from an older version should hear about once: shown from
 * "On your desk" until the sheet is closed. To add a feature, add an entry here
 * (and `core.whatsNew.items.<key>` in every language); to show the list again after a
 * release, raise `WHATS_NEW_RELEASE`.
 */

/** The release the list was last brought up to date for. */
export const WHATS_NEW_RELEASE = "0.5"

export type WhatsNewIcon =
  | "plans"
  | "opposition"
  | "moments"
  | "ratings"
  | "climate"
  | "cards"
  | "youth"
  | "subs"
  | "tactics"
  | "callup"
  | "camp"
  | "legacy"

export interface WhatsNewItem {
  key: string
  /** The version it came in. */
  since: string
  icon: WhatsNewIcon
}

/** Newest first. */
export const WHATS_NEW: readonly WhatsNewItem[] = [
  { key: "camp", since: "0.5", icon: "camp" },
  { key: "legacy", since: "0.5", icon: "legacy" },
  { key: "subs", since: "0.4", icon: "subs" },
  { key: "tactics", since: "0.4", icon: "tactics" },
  { key: "callup", since: "0.4", icon: "callup" },
  { key: "youth", since: "0.4", icon: "youth" },
  { key: "bookings", since: "0.4", icon: "cards" },
  { key: "plans", since: "0.3", icon: "plans" },
  { key: "opposition", since: "0.3", icon: "opposition" },
  { key: "moments", since: "0.3", icon: "moments" },
  { key: "ratings", since: "0.3", icon: "ratings" },
  { key: "climate", since: "0.3", icon: "climate" },
]

/** Whether the desk should offer the list: the guide has been through, this list not yet. */
export function whatsNewDue(guideSeen: boolean, seen: string): boolean {
  return guideSeen && seen !== WHATS_NEW_RELEASE
}
