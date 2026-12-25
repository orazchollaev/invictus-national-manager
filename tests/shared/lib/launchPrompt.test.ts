import { describe, expect, it } from "vitest"
import { launchPromptDue } from "@/shared/lib/launchPrompt"

describe("launchPromptDue", () => {
  it("waits for the first launch, then repeats on the interval", () => {
    const due = Array.from({ length: 30 }, (_, i) => i + 1).filter((n) => launchPromptDue(n, 6, 12))
    expect(due).toEqual([6, 18, 30])
  })

  it("never lands the support and other-app prompts on the same launch", () => {
    for (let n = 1; n <= 500; n++) {
      expect(launchPromptDue(n, 4, 8) && launchPromptDue(n, 6, 12)).toBe(false)
    }
  })
})
