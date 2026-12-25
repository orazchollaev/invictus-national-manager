import { describe, expect, it } from "vitest"
import ui from "@/shared/i18n/locales/en/ui"
import { WHATS_NEW, WHATS_NEW_RELEASE, whatsNewDue } from "@/pages/home/utils/whatsNew"

describe("what's new", () => {
  it("is offered once the guide is done, until this release's list is closed", () => {
    expect(whatsNewDue(false, "")).toBe(false)
    expect(whatsNewDue(true, "")).toBe(true)
    expect(whatsNewDue(true, "0.0")).toBe(true)
    expect(whatsNewDue(true, WHATS_NEW_RELEASE)).toBe(false)
  })

  it("has words for every item", () => {
    const items = ui.core.whatsNew.items as Record<string, { title: string; body: string }>
    for (const item of WHATS_NEW) {
      expect(items[item.key]?.title).toBeTruthy()
      expect(items[item.key]?.body).toBeTruthy()
    }
  })
})
