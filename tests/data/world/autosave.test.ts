import { createPinia, setActivePinia } from "pinia"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import type { World } from "@/domain/world/world"

type Stale = (() => boolean) | undefined

/** What each write was given to tell that the world has moved; undefined: written at one go. */
const writes: Stale[] = []
/** Runs while a write is under way. */
let meanwhile: () => void = () => undefined

vi.mock("@/data/world/saves", () => ({
  saveSlot: vi.fn(async (...args: unknown[]) => {
    const stale = args[4] as Stale
    writes.push(stale)
    await Promise.resolve()
    meanwhile()
    return !stale?.()
  }),
}))
vi.mock("@/data/legacy/store", () => ({ useLegacyStore: () => ({ remember: () => undefined }) }))

const { useWorldStore } = await import("@/data/world/store")

function openCareer() {
  const store = useWorldStore()
  store.world = {
    state: { date: "2027-03-01", career: { nationId: null } },
  } as unknown as World
  store.slot = 1
  return store
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "performance"] })
  setActivePinia(createPinia())
  writes.length = 0
  meanwhile = () => undefined
})
afterEach(() => vi.useRealTimers())

describe("the autosave", () => {
  it("writes once the player pauses", async () => {
    openCareer().autoSave()
    expect(writes).toHaveLength(0)
    await vi.advanceTimersByTimeAsync(2000)
    expect(writes).toHaveLength(1)
  })

  it("is put off, never forced, when the player plays on under it", async () => {
    const store = openCareer()
    let moves = 3
    meanwhile = () => {
      if (moves-- > 0) store.touch()
    }
    store.autoSave()
    await vi.advanceTimersByTimeAsync(1600)
    // Overtaken: no second try before he has paused again.
    expect(writes).toHaveLength(1)
    await vi.advanceTimersByTimeAsync(10_000)
    // Three times overtaken, saved the fourth, and then left alone.
    expect(writes).toHaveLength(4)
    expect(writes.every((stale) => stale !== undefined)).toBe(true)
  })

  it("is written whatever happens after two minutes of being put off", async () => {
    const store = openCareer()
    meanwhile = () => store.touch()
    store.autoSave()
    await vi.advanceTimersByTimeAsync(115_000)
    expect(writes).not.toContain(undefined)
    await vi.advanceTimersByTimeAsync(15_000)
    expect(writes.at(-1)).toBeUndefined()
    const done = writes.length
    await vi.advanceTimersByTimeAsync(60_000)
    expect(writes).toHaveLength(done)
  })
})

describe("a save that cannot wait", () => {
  it("asked for by the player is on disk when it returns", async () => {
    const store = openCareer()
    meanwhile = () => store.touch()
    expect(await store.save()).toBe(true)
    expect(writes).toHaveLength(3)
    expect(writes[2]).toBeUndefined()
  })

  it("on leaving the app is written at one go", async () => {
    const store = openCareer()
    meanwhile = () => store.touch()
    store.autoSave()
    await store.saveOnLeave()
    expect(writes).toEqual([undefined])
  })
})
