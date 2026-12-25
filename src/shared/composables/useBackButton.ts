// The Android back button, in the order a user expects it to work: close what
// is open on top, then step back inside the page, and only then leave the page.
//
// Before this it always went straight to router.back(): with a sheet open in a
// live match it asked to abandon the match, and in the New Game wizard it left
// the wizard instead of going back a step.
import { onBeforeUnmount, onMounted } from "vue"

/** A page's own step back. Returns true when it handled the press. */
type BackHandler = () => boolean

const handlers: BackHandler[] = []

/**
 * Let the current page take the back button before the router does — a wizard
 * going back a step, say. The newest registration is asked first.
 */
export function useBackButton(handler: BackHandler) {
  onMounted(() => handlers.push(handler))
  onBeforeUnmount(() => {
    const i = handlers.lastIndexOf(handler)
    if (i >= 0) handlers.splice(i, 1)
  })
}

/**
 * Every overlay in the app is a reka-ui dismissable layer (sheets, drawers, the
 * confirm dialog, menus, selects, popovers), and each one already closes on
 * Escape — the topmost only, and not at all if it refuses to be dismissed. So
 * the back button sends Escape rather than knowing about each overlay.
 */
const OPEN_LAYER = [
  '[role="dialog"][data-state="open"]',
  '[role="alertdialog"][data-state="open"]',
  '[role="menu"][data-state="open"]',
  '[role="listbox"][data-state="open"]',
].join(", ")

function dismissTopLayer(): boolean {
  if (!document.querySelector(OPEN_LAYER)) return false
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))
  return true
}

/** True when the press was used up by an overlay or by the page itself. */
export function handleBackPress(): boolean {
  if (dismissTopLayer()) return true
  for (let i = handlers.length - 1; i >= 0; i--) {
    if (handlers[i]()) return true
  }
  return false
}
