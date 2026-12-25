import { ref } from "vue"
import { dialogState, showConfirm } from "@/shared/composables/useDialog"
import { i18n } from "@/shared/i18n"
import { logEvent } from "@/shared/lib/analytics"
import { launchPromptDue, readStoredNumber, writeStoredNumber } from "@/shared/lib/launchPrompt"

const LAUNCHES_KEY = "ntm:support-launches"
const LAST_PROMPT_KEY = "ntm:support-last-prompt"
const FIRST_PROMPT_LAUNCH = 4
const PROMPT_EVERY = 8
const PROMPT_COOLDOWN_MS = 3 * 24 * 60 * 60 * 1000
const PROMPT_DELAY_MS = 20_000

/** Shared so every entry point and the periodic prompt open the same modal. */
export const supportOpen = ref(false)

export type SupportSource = "settings" | "menu" | "more" | "prompt"

export function openSupport(source: SupportSource) {
  void logEvent("support_open", { source })
  supportOpen.value = true
}

/**
 * Counts this launch and, on the 4th and then every 8th, asks once whether the
 * user wants to support the game. Delayed so it never lands on top of startup,
 * and skipped when the game is already asking something.
 */
export function scheduleSupportPrompt() {
  const launches = readStoredNumber(LAUNCHES_KEY) + 1
  if (!writeStoredNumber(LAUNCHES_KEY, launches)) return
  const last = readStoredNumber(LAST_PROMPT_KEY)
  if (!launchPromptDue(launches, FIRST_PROMPT_LAUNCH, PROMPT_EVERY)) return
  if (Date.now() - last < PROMPT_COOLDOWN_MS) return

  setTimeout(async () => {
    if (dialogState.visible || supportOpen.value) return
    // Without storage the cooldown cannot hold, so don't ask at all.
    if (!writeStoredNumber(LAST_PROMPT_KEY, Date.now())) return
    const t = i18n.global.t
    void logEvent("support_prompt_shown", { launch: launches })
    const yes = await showConfirm(t("settings.support.prompt"), {
      confirmLabel: t("settings.support.button"),
    })
    void logEvent("support_prompt_answer", { accepted: yes })
    if (yes) openSupport("prompt")
  }, PROMPT_DELAY_MS)
}
