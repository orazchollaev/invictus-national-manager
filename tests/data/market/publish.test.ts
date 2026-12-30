import { beforeEach, describe, expect, it, vi } from "vitest"

const store = new Map<string, unknown>()
vi.mock("idb-keyval", () => ({
  get: async (k: string) => store.get(k),
  set: async (k: string, v: unknown) => void store.set(k, v),
  del: async (k: string) => void store.delete(k),
}))

import {
  PublishError,
  deleteAccount,
  downloadMod,
  listOwn,
  publishMod,
  signIn,
} from "@/data/market/market"
import { listMods, originalMod } from "@/data/mods/mods"

const info = { author: "Me", description: "Test" }

describe("publishing a mod", () => {
  beforeEach(async () => deleteAccount((await signIn())!))

  it("counts what changed and gives the same mod to whoever downloads it", async () => {
    const user = (await signIn())!
    const mod = await originalMod("Mine")
    mod.players.ESP[0][2] = "Changed"
    mod.players.ESP.splice(1, 1)
    mod.clubs.push(["esp-mod-1", "New Club", "ESP", 3])
    await publishMod(mod, user, info)

    const [listing] = await listOwn(user.uid)
    expect(listing).toMatchObject({
      name: "Mine",
      authorName: "Me",
      edited: 1,
      added: 1,
      removed: 1,
    })

    const got = (await downloadMod(listing, null))!
    expect(got.id).not.toBe(mod.id)
    expect(got.players.ESP[0][2]).toBe("Changed")
    expect((await listMods()).map((m) => m.id)).toContain(got.id)
  })

  it("refuses an unchanged mod", async () => {
    const user = (await signIn())!
    await expect(publishMod(await originalMod("Same"), user, info)).rejects.toThrow("unchanged")
  })

  it("stops at five, and a deleted account frees them all", async () => {
    const user = (await signIn())!
    const mod = await originalMod("Mine")
    mod.players.ESP[0][2] = "Changed"
    for (let i = 0; i < 5; i++) await publishMod(mod, user, info)
    await expect(publishMod(mod, user, info)).rejects.toThrow(PublishError)
    await deleteAccount(user)
    expect(await listOwn(user.uid)).toEqual([])
  })
})
