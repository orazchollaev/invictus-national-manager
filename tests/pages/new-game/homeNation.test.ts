import { describe, expect, it } from "vitest"
import { homeNation } from "@/pages/new-game/utils/homeNation"

const nations = [
  { id: "TUR", flag: "tr" },
  { id: "ESP", flag: "es" },
  { id: "MEX", flag: "mx" },
  { id: "ENG", flag: "gb-eng" },
  { id: "BRA", flag: "br" },
  { id: "POR", flag: "pt" },
  { id: "JPN", flag: "jp" },
]

describe("homeNation", () => {
  it("prefers the region of a language tag", () => {
    expect(homeNation(["es-MX"], nations)).toBe("MEX")
    expect(homeNation(["pt-BR"], nations)).toBe("BRA")
    expect(homeNation(["en-GB"], nations)).toBe("ENG")
  })

  it("falls back to the language's main nation", () => {
    expect(homeNation(["ja"], nations)).toBe("JPN")
    expect(homeNation(["pt"], nations)).toBe("POR")
    expect(homeNation(["tr-TR"], nations)).toBe("TUR")
  })

  it("tries the next tag when one says nothing it knows", () => {
    expect(homeNation(["xx-ZZ", "es"], nations)).toBe("ESP")
  })

  it("gives up rather than guess", () => {
    expect(homeNation(["xx"], nations)).toBeNull()
    expect(homeNation([], nations)).toBeNull()
  })
})
