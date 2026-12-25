import { describe, expect, it } from "vitest"
import { chunkText } from "@/shared/lib/files"

describe("chunkText", () => {
  it("cuts pieces into chunks that join back to the same text", () => {
    const parts = ["abcdefg", "", "hi", "jklmnopqrs"]
    const chunks = chunkText(parts, 3)
    expect(chunks.every((c) => c.length > 0 && c.length <= 3)).toBe(true)
    expect(chunks.join("")).toBe(parts.join(""))
  })

  it("never splits a surrogate pair across chunks", () => {
    const text = "ab😀cd😀"
    const chunks = chunkText([text], 3)
    expect(chunks.join("")).toBe(text)
    for (const c of chunks) expect(() => encodeURIComponent(c)).not.toThrow()
  })
})
