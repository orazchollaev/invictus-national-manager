import { beforeEach, describe, expect, it, vi } from "vitest"
import type { WorldState } from "@/domain/world/types"

const db = new Map<string, unknown>()
vi.mock("idb-keyval", () => ({
  get: vi.fn(async (key: string) => db.get(key)),
  set: vi.fn(async (key: string, value: unknown) => {
    db.set(key, value)
  }),
  del: vi.fn(async (key: string) => {
    db.delete(key)
  }),
}))

const {
  activeSlot,
  backupMeta,
  deleteSlot,
  exportSlot,
  importSlot,
  keepBackup,
  loadSlot,
  pack,
  saveSlot,
  serialize,
  unpack,
} = await import("@/data/world/saves")

const state = {
  version: 1,
  date: "2027-03-01",
  career: { managerName: "Ana Lima", nationId: "BRA" },
  nations: {},
  players: { p1: { id: "p1", first: "Jôão", last: "Müller-Çelik" } },
} as unknown as WorldState

beforeEach(() => db.clear())

describe("save slots", () => {
  it("stores the world gzipped and reads it back unchanged", async () => {
    await saveSlot(1, state)
    const raw = db.get("ntm:slot:1")
    expect(raw).toBeInstanceOf(Uint8Array)
    expect([(raw as Uint8Array)[0], (raw as Uint8Array)[1]]).toEqual([0x1f, 0x8b])
    expect(await loadSlot(1)).toEqual(state)
  })

  it("still reads a slot saved as plain JSON before compression", async () => {
    db.set("ntm:slot:2", JSON.stringify(state))
    expect(await loadSlot(2)).toEqual(state)
  })

  it("round-trips text through pack and unpack", async () => {
    const text = JSON.stringify({ s: "ü".repeat(10000) })
    expect(await unpack(await pack(text))).toBe(text)
    // A character split between two pieces stays whole.
    const odd = `a${"😀".repeat(40000)}`
    expect(await unpack(await pack(odd))).toBe(odd)
  })
})

describe("serialising in slices", () => {
  const big = {
    version: 2,
    skip: undefined,
    players: Object.fromEntries(
      Array.from({ length: 5000 }, (_, i) => [
        `p${i}`,
        { id: `p${i}`, name: 'Jôão "Zé"'.repeat(i % 3), gone: undefined, h: [i, i / 3] },
      ])
    ),
    empty: {},
    list: [1, undefined, "x"],
    news: null,
  }

  it("writes exactly what JSON.stringify writes", async () => {
    const parts = await serialize(big, () => false)
    expect(parts!.join("")).toBe(JSON.stringify(big))
    expect((await serialize(big))!.join("")).toBe(JSON.stringify(big))
  })

  it("streams a big world into the slot and reads it back unchanged", async () => {
    const world = { ...big, career: state.career } as unknown as WorldState
    expect(await saveSlot(1, world)).toBe(true)
    expect(await loadSlot(1)).toEqual(JSON.parse(JSON.stringify(world)))
  })

  it("gives up when the world moves during a pause", async () => {
    let clock = 0
    vi.spyOn(performance, "now").mockImplementation(() => (clock += 100))
    try {
      expect(await serialize(big, () => true)).toBeNull()
    } finally {
      vi.restoreAllMocks()
    }
  })

  it("leaves the slot alone when the save gives up", async () => {
    let clock = 0
    vi.spyOn(performance, "now").mockImplementation(() => (clock += 100))
    try {
      expect(
        await saveSlot(
          1,
          { ...big, career: state.career } as unknown as WorldState,
          undefined,
          undefined,
          () => true
        )
      ).toBe(false)
    } finally {
      vi.restoreAllMocks()
    }
    expect(db.has("ntm:slot:1")).toBe(false)
  })
})

describe("a save that cannot be read", () => {
  it("is not made the slot to resume", async () => {
    db.set("ntm:slot:3", "{ not json")
    await expect(loadSlot(3)).rejects.toThrow()
    expect(await activeSlot()).toBeNull()
  })
})

describe("export and import", () => {
  it("moves a career to another slot unchanged", async () => {
    await saveSlot(1, state)
    const file = await exportSlot(1)
    expect(file?.name).toBe("invictus-Ana-Lima-2027-03-01.json")
    expect(await importSlot(3, file!.parts.join(""))).toBe("ok")
    expect(await loadSlot(3)).toEqual(state)
    expect((db.get("ntm:slot:3:meta") as { slot: number }).slot).toBe(3)
  })

  it("refuses a file that is not a save, and writes nothing", async () => {
    expect(await importSlot(2, "{}")).toBe("invalid")
    expect(await importSlot(2, "not json")).toBe("invalid")
    expect(await importSlot(2, JSON.stringify({ format: "invictus-national-manager-save" }))).toBe(
      "invalid"
    )
    expect(db.has("ntm:slot:2")).toBe(false)
  })

  it("refuses a save from a newer version, and writes nothing", async () => {
    await saveSlot(1, { ...state, version: 999 })
    const file = await exportSlot(1)
    expect(await importSlot(2, file!.parts.join(""))).toBe("newer")
    expect(db.has("ntm:slot:2")).toBe(false)
  })

  it("forgets the backup of the career it replaces, as deleting does", async () => {
    await saveSlot(1, state)
    const file = await exportSlot(1)
    for (const replace of [() => importSlot(1, file!.parts.join("")), () => deleteSlot(1)]) {
      await saveSlot(1, state)
      await keepBackup(1)
      expect(await backupMeta(1)).not.toBeNull()
      await replace()
      expect(await backupMeta(1)).toBeNull()
    }
  })
})
