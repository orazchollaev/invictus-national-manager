/**
 * Stands in for remote.ts under `pnpm dev`, where there is no native Firebase: the same
 * functions over memory, gone on reload. Never part of a production build.
 */
import { PAGE_SIZE, type MarketMod, type MarketSort, type NewMarketMod } from "./types"

const USER = { uid: "dev", name: "Dev User" }
let signedIn = false
const files = new Map<string, Uint8Array>()
let mods: MarketMod[] = Array.from({ length: 25 }, (_, i) => ({
  id: `other${i}_0`,
  key: `k${i}`,
  name: `Sample mod ${i + 1}`,
  description: i % 3 ? "Updated squads and clubs." : "",
  authorUid: `other${i}`,
  authorName: "Alex",
  edited: 40 * i,
  added: i,
  removed: i % 4,
  downloads: (i * 37) % 101,
  createdAt: Date.now() - i * 86_400_000,
}))

export const currentUser = async () => (signedIn ? USER : null)
export async function signIn() {
  signedIn = true
  return USER
}
export async function signOut() {
  signedIn = false
}
export const deleteUser = signOut

export async function listMods(sort: MarketSort, cursor: string | null) {
  const by = sort === "popular" ? "downloads" : "createdAt"
  const all = [...mods].sort((a, b) => b[by] - a[by])
  const from = cursor ? all.findIndex((m) => m.id === cursor) + 1 : 0
  const page = all.slice(from, from + PAGE_SIZE)
  return { mods: page, cursor: page.length === PAGE_SIZE ? page[page.length - 1].id : null }
}

export const listByAuthor = async (uid: string) => mods.filter((m) => m.authorUid === uid)
export const getFile = async (id: string) => files.get(id) ?? null

export async function create(mod: NewMarketMod, file: Uint8Array) {
  files.set(mod.id, file)
  mods.push({ ...mod, downloads: 0, createdAt: Date.now() })
}

export async function remove(ids: string[]) {
  mods = mods.filter((m) => !ids.includes(m.id))
}

export async function countDownload(mod: MarketMod) {
  mods = mods.map((m) => (m.id === mod.id ? { ...m, downloads: m.downloads + 1 } : m))
}

export async function report() {}
