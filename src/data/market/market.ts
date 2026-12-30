import { Capacitor } from "@capacitor/core"
import { NATION_DEFS } from "@/shared/lib/statics"
import { modChanges, normalizeMod, type ModData } from "@/data/mods/format"
import { originalMod, storeMod } from "@/data/mods/mods"
import { packMod, unpackMod } from "./codec"
import {
  MAX_AUTHOR,
  MAX_DESCRIPTION,
  MODS_PER_USER,
  type MarketMod,
  type MarketSort,
  type MarketUser,
  type ReportReason,
} from "./types"

const native = Capacitor.isNativePlatform()
export const marketAvailable = native || import.meta.env.DEV

const remote = () => (import.meta.env.DEV && !native ? import("./devRemote") : import("./remote"))

/** Why a mod cannot be published. */
export class PublishError extends Error {
  constructor(readonly reason: "unchanged" | "limit") {
    super(reason)
  }
}

export const currentUser = async () => (await remote()).currentUser()
export const signIn = async () => (await remote()).signIn()
export const signOut = async () => (await remote()).signOut()

export const listMarket = async (sort: MarketSort, cursor: string | null) =>
  (await remote()).listMods(sort, cursor)

export async function listOwn(uid: string): Promise<MarketMod[]> {
  return (await (await remote()).listByAuthor(uid)).sort((a, b) => b.createdAt - a.createdAt)
}

/** Throws PublishError, or TooLargeError when the mod does not fit. */
export async function publishMod(
  source: ModData,
  user: MarketUser,
  info: { author: string; description: string }
): Promise<void> {
  const mod = normalizeMod(source, NATION_DEFS)
  mod.author = info.author.trim().slice(0, MAX_AUTHOR)
  const changes = modChanges(mod, normalizeMod(await originalMod(), NATION_DEFS))
  if (!changes.edited && !changes.added && !changes.removed) throw new PublishError("unchanged")

  const { listByAuthor, create } = await remote()
  const taken = new Set((await listByAuthor(user.uid)).map((m) => m.id))
  const id = Array.from({ length: MODS_PER_USER }, (_, i) => `${user.uid}_${i}`).find(
    (slot) => !taken.has(slot)
  )
  if (!id) throw new PublishError("limit")
  await create(
    {
      id,
      key: crypto.randomUUID(),
      name: mod.name,
      description: info.description.trim().slice(0, MAX_DESCRIPTION),
      authorUid: user.uid,
      authorName: mod.author,
      ...changes,
    },
    await packMod(JSON.stringify(mod))
  )
}

/** Stores a market mod among the player's own. Null when it is no longer there. */
export async function downloadMod(
  listing: MarketMod,
  user: MarketUser | null
): Promise<ModData | null> {
  const { getFile, countDownload } = await remote()
  const file = await getFile(listing.id)
  if (file === null) return null
  const mod = await storeMod(await unpackMod(file))
  // Refused when already counted; the mod is on the device either way.
  if (user && user.uid !== listing.authorUid) countDownload(listing, user.uid).catch(() => {})
  return mod
}

export const deletePublished = async (mod: MarketMod) => (await remote()).remove([mod.id])

export const reportMod = async (mod: MarketMod, user: MarketUser, reason: ReportReason) =>
  (await remote()).report(mod, user.uid, reason)

/** Everything the user published, then the account itself. */
export async function deleteAccount(user: MarketUser): Promise<void> {
  const { listByAuthor, remove, deleteUser } = await remote()
  await remove((await listByAuthor(user.uid)).map((m) => m.id))
  await deleteUser()
}
