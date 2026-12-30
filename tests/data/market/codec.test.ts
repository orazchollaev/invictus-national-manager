import { describe, expect, it } from "vitest"
import { TooLargeError, packMod, unpackMod } from "@/data/market/codec"

describe("a mod on its way through the market", () => {
  it("comes back as it was", async () => {
    const json = JSON.stringify({ name: "Şampiyon 日本", rows: Array(5000).fill("ığüş") })
    expect(await unpackMod(await packMod(json))).toBe(json)
  })

  it("is refused when it is too large, packed or unpacked", async () => {
    await expect(packMod("a".repeat(11_000_000))).rejects.toThrow(TooLargeError)
    const stream = new Blob(["a".repeat(11_000_000)])
      .stream()
      .pipeThrough(new CompressionStream("gzip"))
    const bomb = new Uint8Array(await new Response(stream).arrayBuffer())
    expect(bomb.length).toBeLessThan(100_000)
    await expect(unpackMod(bomb)).rejects.toThrow(TooLargeError)
  })
})
