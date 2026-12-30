import { MAX_BYTES } from "./types"

/** A full mod is about 2 MB of text. Anything far beyond that is not a mod. */
const MAX_TEXT_BYTES = 10_000_000

export class TooLargeError extends Error {}

/** A mod's JSON, gzipped. */
export async function packMod(json: string): Promise<Uint8Array> {
  const text = new Blob([json])
  const stream = text.stream().pipeThrough(new CompressionStream("gzip"))
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer())
  if (bytes.length > MAX_BYTES || text.size > MAX_TEXT_BYTES) throw new TooLargeError()
  return bytes
}

/** Back to the JSON. Stops early on a small file made to unpack into a huge one. */
export async function unpackMod(bytes: Uint8Array): Promise<string> {
  const reader = new Blob([bytes as Uint8Array<ArrayBuffer>])
    .stream()
    .pipeThrough(new DecompressionStream("gzip"))
    .getReader()
  const decoder = new TextDecoder()
  let text = ""
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) return text + decoder.decode()
    size += value.length
    if (size > MAX_TEXT_BYTES) {
      await reader.cancel()
      throw new TooLargeError()
    }
    text += decoder.decode(value, { stream: true })
  }
}
