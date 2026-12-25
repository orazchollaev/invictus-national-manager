/**
 * Handing a text file to the user and reading one back. In the browser a download
 * does; in the Android app a download link goes nowhere, so the file is written to
 * the cache and offered through the share sheet (Drive, Files, a chat…).
 */
import { Capacitor } from "@capacitor/core"

/**
 * Characters sent to the native side per Filesystem call. Every plugin call crosses the
 * bridge as one JSON message that Java copies several times over, so a save of tens of MB
 * in one call ran the app's Java heap out of memory (OutOfMemoryError in onPostMessage).
 */
const CHUNK_CHARS = 256 * 1024

/** Splits pieces of text into chunks of at most `size` characters, in order. */
export function chunkText(parts: string[], size = CHUNK_CHARS): string[] {
  const out: string[] = []
  for (const part of parts) {
    let i = 0
    while (i < part.length) {
      let end = Math.min(i + size, part.length)
      // Never split a surrogate pair: each chunk is encoded to UTF-8 on its own.
      const last = part.charCodeAt(end - 1)
      if (end < part.length && end - 1 > i && last >= 0xd800 && last <= 0xdbff) end--
      out.push(part.slice(i, end))
      i = end
    }
  }
  return out
}

/** `text` may come in pieces whose concatenation is the file, so it is never joined. */
export async function exportTextFile(
  name: string,
  text: string | string[],
  mime = "application/json"
) {
  const parts = typeof text === "string" ? [text] : text
  if (Capacitor.isNativePlatform()) {
    const { Filesystem, Directory, Encoding } = await import("@capacitor/filesystem")
    const { Share } = await import("@capacitor/share")
    const file = { path: name, directory: Directory.Cache, encoding: Encoding.UTF8 }
    const [first = "", ...rest] = chunkText(parts)
    const { uri } = await Filesystem.writeFile({ ...file, data: first })
    for (const chunk of rest) await Filesystem.appendFile({ ...file, data: chunk })
    await Share.share({ title: name, files: [uri] })
    return
  }
  const url = URL.createObjectURL(new Blob(parts, { type: mime }))
  const a = document.createElement("a")
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** Ask for a file and read it as text; null when the user picks nothing. */
export function pickTextFile(accept = ".json,application/json"): Promise<string | null> {
  return new Promise((resolve) => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = accept
    input.addEventListener("change", async () => {
      const file = input.files?.[0]
      resolve(file ? await file.text() : null)
    })
    input.addEventListener("cancel", () => resolve(null))
    input.click()
  })
}
