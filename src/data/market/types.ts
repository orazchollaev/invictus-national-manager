import type { ModChanges } from "@/data/mods/format"

/** What the market list shows: one small document per mod. The mod itself is separate. */
export interface MarketMod extends ModChanges {
  /** `{authorUid}_{0..4}`: the slot the mod is in. */
  id: string
  /** New for every publish, so a slot used again does not inherit reports or downloads. */
  key: string
  name: string
  description: string
  authorUid: string
  authorName: string
  downloads: number
  /** Epoch milliseconds. */
  createdAt: number
}

export type NewMarketMod = Omit<MarketMod, "downloads" | "createdAt">

export interface MarketUser {
  uid: string
  name: string
}

export type MarketSort = "new" | "popular"

export const REPORT_REASONS = ["spam", "copyright", "offensive", "other"] as const
export type ReportReason = (typeof REPORT_REASONS)[number]

export interface MarketPage {
  mods: MarketMod[]
  /** Pass back to get the next page; null when there is none. */
  cursor: string | null
}

// Mirrored by firestore.rules.
export const MODS_PER_USER = 5
export const MAX_DESCRIPTION = 200
export const MAX_AUTHOR = 40
/** The gzipped mod; a Firestore document holds 1 MiB. */
export const MAX_BYTES = 900_000

export const PAGE_SIZE = 20
