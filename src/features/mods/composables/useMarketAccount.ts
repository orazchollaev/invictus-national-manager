import { ref } from "vue"
import { useI18n } from "vue-i18n"
import { showAlert } from "@/shared/composables/useDialog"
import { logError } from "@/shared/lib/analytics"
import { currentUser, signIn, signOut } from "@/data/market/market"
import type { MarketUser } from "@/data/market/types"

const user = ref<MarketUser | null>(null)

const describe = (e: unknown) => {
  const { code, message } = (e ?? {}) as { code?: string; message?: string }
  return [code, message].filter(Boolean).join(": ") || String(e)
}

/** Who is signed in to the mod market. Needed to publish and report, not to download. */
export function useMarketAccount() {
  const { t } = useI18n()

  /** Reads the sign-in kept from last time. */
  async function restore() {
    user.value ??= await currentUser().catch(() => null)
  }

  /** The user, asking them to sign in first when needed. Null when they did not. */
  async function ensureSignedIn(): Promise<MarketUser | null> {
    await restore()
    if (user.value) return user.value
    try {
      user.value = await signIn()
    } catch (e) {
      const detail = describe(e)
      // Closing the account picker is not an error.
      if (!/cancel/i.test(detail)) {
        void logError("market_sign_in", e)
        await showAlert(t("mods.market.signInFailed", { detail: detail.slice(0, 200) }))
      }
    }
    return user.value
  }

  async function leave() {
    await signOut()
    user.value = null
  }

  return { user, restore, ensureSignedIn, leave }
}
