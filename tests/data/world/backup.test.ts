import { createPinia, setActivePinia } from "pinia"
import { beforeEach, describe, expect, it, vi } from "vitest"
import playerRows from "@/domain/static/players.json"
import { createWorld, WORLD_VERSION, type PlayerRow } from "@/domain/world/create"
import { statics } from "@/shared/lib/statics"

const db = new Map<string, unknown>()
vi.mock("idb-keyval", () => ({
  get: async (key: string) => db.get(key),
  set: async (key: string, value: unknown) => void db.set(key, value),
  del: async (key: string) => void db.delete(key),
}))
vi.mock("@/data/legacy/store", () => ({ useLegacyStore: () => ({ remember: () => undefined }) }))
const showConfirm = vi.fn(async (_message: string) => true)
const showAlert = vi.fn(async (_message: string) => undefined)
vi.mock("@/shared/composables/useDialog", () => ({ showConfirm, showAlert }))

const { useWorldStore } = await import("@/data/world/store")
const { saveSlot } = await import("@/data/world/saves")

const DATA = "ntm:slot:1"
const BACKUP = "ntm:slot:1:backup"
const state = createWorld(
  { seed: 5, start: "2026-09-01", managerName: "T", nationality: "TUR", nationId: "TUR" },
  statics(),
  playerRows as unknown as Record<string, PlayerRow[]>
).state

beforeEach(async () => {
  db.clear()
  setActivePinia(createPinia())
  showConfirm.mockReset().mockResolvedValue(true)
  showAlert.mockClear()
  vi.spyOn(console, "error").mockImplementation(() => undefined)
  await saveSlot(1, state)
})

describe("a slot's backup", () => {
  it("is the save as it last opened, not what is saved over it", async () => {
    const opened = db.get(DATA)
    const store = useWorldStore()
    expect(await store.load(1)).toBe(true)
    store.world!.state.career.managerName = "Later"
    await store.save()
    expect(db.get(DATA)).not.toEqual(opened)
    expect(db.get(BACKUP)).toMatchObject({ data: opened, meta: { managerName: "T" } })
  })

  it("opens in place of a save that cannot be read", async () => {
    const good = db.get(DATA)
    await useWorldStore().load(1)
    db.set(DATA, "{ not json")
    setActivePinia(createPinia())
    const store = useWorldStore()
    expect(await store.load(1)).toBe(true)
    expect(showConfirm).toHaveBeenCalledTimes(1)
    expect(store.world!.state.career.managerName).toBe("T")
    expect(db.get(DATA)).toBe(good)
    expect(db.get("ntm:active")).toBe(1)
  })

  it("leaves everything alone when the player turns it down", async () => {
    await useWorldStore().load(1)
    db.set(DATA, "{ not json")
    showConfirm.mockResolvedValue(false)
    setActivePinia(createPinia())
    expect(await useWorldStore().load(1)).toBe(false)
    expect(showConfirm).toHaveBeenCalledTimes(1)
    expect(db.get(DATA)).toBe("{ not json")
    expect(db.has(BACKUP)).toBe(true)
    expect(db.has("ntm:active")).toBe(false)
  })

  it("that is damaged too ends in the offer to delete, not in a loop", async () => {
    await useWorldStore().load(1)
    db.set(DATA, "{ not json")
    db.set(BACKUP, { ...(db.get(BACKUP) as object), data: "{ nor this" })
    showConfirm.mockResolvedValueOnce(true).mockResolvedValueOnce(false)
    setActivePinia(createPinia())
    expect(await useWorldStore().load(1)).toBe(false)
    expect(showConfirm).toHaveBeenCalledTimes(2)
    expect(db.get(DATA)).toBe("{ not json")
  })
})

describe("a save from a newer version", () => {
  it("is refused with a word on updating, and never offered for deletion", async () => {
    await saveSlot(1, { ...state, version: WORLD_VERSION + 1 })
    const newer = db.get(DATA)
    expect(await useWorldStore().load(1)).toBe(false)
    expect(showAlert).toHaveBeenCalledTimes(1)
    expect(showConfirm).not.toHaveBeenCalled()
    expect(db.get(DATA)).toBe(newer)
    expect(db.has("ntm:active")).toBe(false)
  })
})
