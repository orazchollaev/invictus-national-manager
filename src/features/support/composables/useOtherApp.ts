import { dialogState, showConfirm } from "@/shared/composables/useDialog"
import { i18n } from "@/shared/i18n"
import { logEvent } from "@/shared/lib/analytics"
import { launchPromptDue, readStoredNumber, writeStoredNumber } from "@/shared/lib/launchPrompt"
import { OTHER_APP, OTHER_APP_PROMPT as P } from "@/shared/lib/otherApp"
import { supportOpen } from "@/features/support/composables/useSupport"

const LAUNCHES_KEY = "ntm:other-app-launches"
const LAST_PROMPT_KEY = "ntm:other-app-last-prompt"
const DECLINES_KEY = "ntm:other-app-declines"
const OPENED_KEY = "ntm:other-app-opened"
const PROMPT_DELAY_MS = 30_000

/** Opens the other game's Play Store page; once someone has gone there, the prompt stops. */
export function openOtherApp(source: "about" | "prompt") {
  void logEvent("other_app_open", { source })
  writeStoredNumber(OPENED_KEY, 1)
  window.open(OTHER_APP.url, "_blank", "noopener")
}

/**
 * Now and then (the 6th launch, then every 12th, a week apart at least) suggests
 * the other Invictus game. It stops for good once the store page has been opened
 * or the suggestion has been turned down twice.
 */
export function scheduleOtherAppPrompt() {
  const launches = readStoredNumber(LAUNCHES_KEY) + 1
  if (!writeStoredNumber(LAUNCHES_KEY, launches)) return
  if (readStoredNumber(OPENED_KEY) || readStoredNumber(DECLINES_KEY) >= P.maxDeclines) return
  if (!launchPromptDue(launches, P.first, P.every)) return
  if (Date.now() - readStoredNumber(LAST_PROMPT_KEY) < P.cooldownMs) return

  setTimeout(async () => {
    if (dialogState.visible || supportOpen.value) return
    if (!writeStoredNumber(LAST_PROMPT_KEY, Date.now())) return
    const t = i18n.global.t
    void logEvent("other_app_prompt_shown", { launch: launches })
    const yes = await showConfirm(t("settings.otherApp.prompt", { name: OTHER_APP.name }), {
      confirmLabel: t("settings.otherApp.get"),
    })
    void logEvent("other_app_prompt_answer", { accepted: yes })
    if (yes) openOtherApp("prompt")
    else writeStoredNumber(DECLINES_KEY, readStoredNumber(DECLINES_KEY) + 1)
  }, PROMPT_DELAY_MS)
}
