/**
 * Three save slots in IndexedDB. The world is one gzipped JSON document per slot, with
 * a small meta record beside it so the slot list never has to parse a whole world, and
 * a backup: the slot as it was the last time it opened.
 */
import { del, get, set } from "idb-keyval"
import { WORLD_VERSION } from "@/domain/world/create"
import type { WorldState } from "@/domain/world/types"
import type { WorldStatics } from "@/domain/world/world"

export const SLOT_COUNT = 3

/**
 * A world is tens of MB of JSON (every player's attributes and history) but compresses
 * about 6:1, so it is stored gzipped: less disk, and a much smaller IndexedDB write on
 * every autosave. A slot written before compression is a plain string and still reads.
 */
type Stored = string | Uint8Array | ArrayBuffer

const canCompress =
  typeof CompressionStream === "function" && typeof TextEncoderStream === "function"

/** Records with more entries than this are written a slice at a time. */
const SLICED_KEYS = 200
/** Main-thread time serialising may take before the page gets a turn. */
const SLICE_MS = 8
/** Text gathered into one piece before the clock is checked (and before it is encoded). */
const PIECE_CHARS = 1 << 16

/** Where text being stored goes, a piece at a time. */
interface Sink {
  write(text: string): Promise<void>
  /** Everything written, as it is stored. */
  finish(): Promise<Stored>
  abort(): void
}

/**
 * Text gzipped as it arrives: each piece is encoded and compressed and then let go, so
 * a save never holds the whole world as one string, nor as one uncompressed buffer, on
 * top of the world itself; only the compressed bytes pile up. The encoder keeps a
 * character split across two pieces whole.
 */
function gzipSink(): Sink {
  const encoder = new TextEncoderStream()
  const bytes = new Response(
    encoder.readable.pipeThrough(new CompressionStream("gzip"))
  ).arrayBuffer()
  bytes.catch(() => undefined)
  const writer = encoder.writable.getWriter()
  let buffer = ""
  const flush = async () => {
    if (!buffer) return
    const text = buffer
    buffer = ""
    await writer.write(text)
  }
  return {
    async write(text) {
      buffer += text
      if (buffer.length >= PIECE_CHARS) await flush()
    },
    async finish() {
      await flush()
      await writer.close()
      return new Uint8Array(await bytes)
    },
    abort() {
      buffer = ""
      writer.abort().catch(() => undefined)
    },
  }
}

/** Without compression streams (old WebViews) a slot is plain text. */
function textSink(): Sink {
  let parts: string[] = []
  return {
    async write(text) {
      parts.push(text)
    },
    async finish() {
      return parts.join("")
    },
    abort() {
      parts = []
    },
  }
}

const newSink = () => (canCompress ? gzipSink() : textSink())

export async function pack(json: string | string[]): Promise<Stored> {
  const sink = newSink()
  for (const part of typeof json === "string" ? [json] : json)
    for (let i = 0; i < part.length; i += PIECE_CHARS)
      await sink.write(part.slice(i, i + PIECE_CHARS))
  return sink.finish()
}

const breather = () => new Promise<void>((resolve) => setTimeout(resolve, 0))

/**
 * `JSON.stringify(state)`, the same text to the byte, in pieces: the big records (players,
 * fixtures, reports) are written a few hundred entries at a time with a pause between, so
 * a save of tens of MB never freezes the screen for the whole of it. Returns null if
 * `stale` says the world changed during a pause: a save holds one moment of the world,
 * never half of one day and half of the next. Without `stale` it never pauses, nor once
 * `rushed` turns true: the app is going away, and a hidden page gets a timer turn about
 * once a second, so a sliced save could take longer than Android lets it live.
 */
export async function serialize(
  state: object,
  stale?: () => boolean,
  rushed?: () => boolean
): Promise<string[] | null> {
  const out: string[] = []
  const done = await serializeTo(state, async (s) => void out.push(s), stale, rushed)
  return done ? out : null
}

/** `serialize`, each piece handed to `emit` as it is made. False when it gave up. */
async function serializeTo(
  state: object,
  emit: (piece: string) => Promise<void>,
  stale?: () => boolean,
  rushed?: () => boolean
): Promise<boolean> {
  await emit("{")
  let since = performance.now()
  /** Lets the page run if this slice is used up; true when the world moved meanwhile. */
  const pause = async () => {
    if (!stale || rushed?.() || performance.now() - since < SLICE_MS) return false
    await breather()
    since = performance.now()
    return stale()
  }
  let first = true
  for (const [key, value] of Object.entries(state)) {
    const sliced =
      value !== null &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      Object.keys(value).length > SLICED_KEYS
    if (!sliced) {
      const text = JSON.stringify(value) as string | undefined
      if (text === undefined) continue
      await emit(`${first ? "" : ","}${JSON.stringify(key)}:${text}`)
      first = false
      if (await pause()) return false
      continue
    }
    await emit(`${first ? "" : ","}${JSON.stringify(key)}:{`)
    first = false
    let firstEntry = true
    let piece = ""
    for (const [k, v] of Object.entries(value as object)) {
      const text = JSON.stringify(v) as string | undefined
      if (text === undefined) continue
      piece += `${firstEntry ? "" : ","}${JSON.stringify(k)}:${text}`
      firstEntry = false
      if (piece.length >= PIECE_CHARS) {
        await emit(piece)
        piece = ""
        if (await pause()) return false
      }
    }
    await emit(`${piece}}`)
  }
  await emit("}")
  return true
}

export async function unpack(raw: Stored): Promise<string> {
  if (typeof raw === "string") return raw
  const bytes = raw instanceof Uint8Array ? raw : new Uint8Array(raw)
  // Streamed straight from the stored bytes: a Blob would first copy all of them.
  const source = new ReadableStream<Uint8Array<ArrayBuffer>>({
    start(controller) {
      controller.enqueue(bytes as Uint8Array<ArrayBuffer>)
      controller.close()
    },
  })
  return new Response(source.pipeThrough(new DecompressionStream("gzip"))).text()
}

export interface SlotMeta {
  slot: number
  managerName: string
  nationId: string | null
  date: string
  savedAt: number
  version: number
  /** The mod the career was started from, if any. */
  modName?: string
  /**
   * The managed nation's name and flag, kept for a career on a mod: the menus run on
   * the bundled dataset, which does not know a nation the mod added.
   */
  nation?: { name: string; flag: string }
}

const dataKey = (n: number) => `ntm:slot:${n}`
const metaKey = (n: number) => `ntm:slot:${n}:meta`
const staticsKey = (n: number) => `ntm:slot:${n}:statics`
const backupKey = (n: number) => `ntm:slot:${n}:backup`
const ACTIVE_KEY = "ntm:active"

/** A slot's three records in one, so a backup is written whole or not at all. */
interface Backup {
  data: Stored
  meta: SlotMeta
  statics?: Stored
}

const readBackup = async (n: number) => (await get(backupKey(n))) as Backup | undefined

/** The save was written by a newer version of the game, whose format this one cannot know. */
export class NewerSaveError extends Error {
  override name = "NewerSaveError"
}

const isNewer = (state: WorldState) => state.version > WORLD_VERSION

export async function listSlots(): Promise<(SlotMeta | null)[]> {
  const out: (SlotMeta | null)[] = []
  for (let n = 1; n <= SLOT_COUNT; n++) {
    const meta = ((await get(metaKey(n))) as SlotMeta | undefined) ?? null
    // A save from before the nation was kept in the meta: read it from the mod once.
    if (meta?.modName && meta.nationId && !meta.nation) {
      const def = (await loadSlotStatics(n))?.nations.find((d) => d.id === meta.nationId)
      if (def) {
        meta.nation = { name: def.name, flag: def.flag }
        await set(metaKey(n), meta)
      }
    }
    out.push(meta)
  }
  return out
}

/**
 * Write the world to slot n. Returns false, having written nothing, when `stale` says the
 * world changed while it was being serialised.
 */
export async function saveSlot(
  n: number,
  state: WorldState,
  modName?: string,
  nation?: { name: string; flag: string },
  stale?: () => boolean,
  rushed?: () => boolean
): Promise<boolean> {
  const meta: SlotMeta = {
    ...(modName ? { modName } : {}),
    ...(modName && nation ? { nation } : {}),
    slot: n,
    managerName: state.career.managerName,
    nationId: state.career.nationId,
    date: state.date,
    savedAt: Date.now(),
    version: state.version,
  }
  const sink = newSink()
  if (!(await serializeTo(state, (piece) => sink.write(piece), stale, rushed))) {
    sink.abort()
    return false
  }
  await set(dataKey(n), await sink.finish())
  await set(metaKey(n), meta)
  await set(ACTIVE_KEY, n)
  return true
}

export async function loadSlot(n: number, backup = false): Promise<WorldState | null> {
  let raw = backup ? (await readBackup(n))?.data : ((await get(dataKey(n))) as Stored | undefined)
  if (!raw) return null
  const text = await unpack(raw)
  // The compressed copy can go before the parse, which needs the most memory.
  raw = undefined
  // Parsed first, marked active after: a slot that cannot be read must not become
  // the one every screen tries to resume (the router guard resumes the active slot).
  const state = JSON.parse(text) as WorldState
  if (isNewer(state)) throw new NewerSaveError()
  await set(ACTIVE_KEY, n)
  return state
}

/**
 * Keep slot n as it is on disk as its backup. Called once the slot has opened, before
 * anything is saved over it: copying on every autosave would soon leave two copies of
 * the same damaged world.
 */
export async function keepBackup(n: number): Promise<void> {
  const data = (await get(dataKey(n))) as Stored | undefined
  const meta = (await get(metaKey(n))) as SlotMeta | undefined
  if (!data || !meta) return
  const statics = (await get(staticsKey(n))) as Stored | undefined
  await set(backupKey(n), { data, meta, ...(statics && { statics }) } satisfies Backup)
}

/** What slot n's backup holds, or null without one. */
export async function backupMeta(n: number): Promise<SlotMeta | null> {
  return (await readBackup(n))?.meta ?? null
}

/** Put the backup in the slot's place. Called once the backup has opened. */
export async function restoreBackup(n: number): Promise<void> {
  const backup = await readBackup(n)
  if (!backup) return
  await set(dataKey(n), backup.data)
  if (backup.statics) await set(staticsKey(n), backup.statics)
  else await del(staticsKey(n))
  await set(metaKey(n), backup.meta)
}

/** Forget the backup: the slot now holds another career. */
export async function dropBackup(n: number): Promise<void> {
  await del(backupKey(n))
}

export async function deleteSlot(n: number): Promise<void> {
  await del(dataKey(n))
  await del(metaKey(n))
  await del(staticsKey(n))
  await dropBackup(n)
  if ((await get(ACTIVE_KEY)) === n) await del(ACTIVE_KEY)
}

/** Stop resuming slot n by default (it could not be read). */
export async function forgetActive(n: number): Promise<void> {
  if ((await get(ACTIVE_KEY)) === n) await del(ACTIVE_KEY)
}

export async function activeSlot(): Promise<number | null> {
  return ((await get(ACTIVE_KEY)) as number | undefined) ?? null
}

/** A career started from a mod keeps the mod's nations and clubs beside its world. */
export interface SlotStatics extends WorldStatics {
  modName: string
}

/**
 * Write (or, with null, clear) the dataset a slot's career runs on. Called once when
 * a career begins, before its first save.
 */
export async function setSlotStatics(n: number, statics: SlotStatics | null): Promise<void> {
  if (statics) await set(staticsKey(n), await pack(JSON.stringify(statics)))
  else await del(staticsKey(n))
}

export async function loadSlotStatics(n: number, backup = false): Promise<SlotStatics | null> {
  const raw = backup
    ? (await readBackup(n))?.statics
    : ((await get(staticsKey(n))) as Stored | undefined)
  return raw ? (JSON.parse(await unpack(raw)) as SlotStatics) : null
}

// ─── Export and import ─────────────────────────────────────────────

/** Marks an exported save, so a stray JSON file is refused rather than half-read. */
const EXPORT_FORMAT = "invictus-national-manager-save"

interface ExportedSave {
  format: typeof EXPORT_FORMAT
  meta: SlotMeta
  state: WorldState
  statics: SlotStatics | null
}

/**
 * Slot n as one JSON file (an `ExportedSave`): the world, its meta, and the mod dataset
 * if it runs on one. Returned as pieces whose concatenation is the file. The stored world
 * text is spliced in as it is: parsing tens of MB only to stringify them again doubled
 * the memory an export needed, which is what ran low-memory phones out of it.
 */
export async function exportSlot(n: number): Promise<{ name: string; parts: string[] } | null> {
  const raw = (await get(dataKey(n))) as Stored | undefined
  const meta = (await get(metaKey(n))) as SlotMeta | undefined
  if (!raw || !meta) return null
  const statics = (await get(staticsKey(n))) as Stored | undefined
  const parts = [
    `{"format":${JSON.stringify(EXPORT_FORMAT)},"meta":${JSON.stringify(meta)},"state":`,
    await unpack(raw),
    `,"statics":`,
    statics ? await unpack(statics) : "null",
    "}",
  ]
  const who = meta.managerName.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "save"
  return { name: `invictus-${who}-${meta.date}.json`, parts }
}

/**
 * Write an exported save into slot n. "invalid" when the text is not one: checked for
 * the marker and the parts a world cannot do without, before anything is written.
 * "newer" when it comes from a newer version of the game; nothing is written then either.
 * `beforeWrite` runs once the file has passed, before the slot is touched.
 */
export async function importSlot(
  n: number,
  text: string,
  beforeWrite?: () => Promise<void>
): Promise<"ok" | "invalid" | "newer"> {
  let file: ExportedSave
  try {
    file = JSON.parse(text) as ExportedSave
  } catch {
    return "invalid"
  }
  const st = file?.state
  if (
    file?.format !== EXPORT_FORMAT ||
    !st ||
    typeof st.date !== "string" ||
    typeof st.career !== "object" ||
    typeof st.nations !== "object" ||
    typeof st.players !== "object"
  )
    return "invalid"
  if (isNewer(st)) return "newer"
  await beforeWrite?.()
  await set(dataKey(n), await pack(JSON.stringify(st)))
  await setSlotStatics(n, file.statics ?? null)
  await set(metaKey(n), { ...file.meta, slot: n, savedAt: Date.now() })
  await dropBackup(n)
  return "ok"
}
