// A short confirmation that something happened ("Game saved"), shown for a
// moment and gone without a tap. Errors are not toasts: they go through
// showAlert, so the user has to see them.
import { reactive } from "vue"
import { playSfx } from "@/shared/lib/audio/sfx"

export const toastState = reactive({
  message: "",
  /** Bumped on every toast, so the same message twice still restarts the timer. */
  id: 0,
})

const SHOW_MS = 2200
let timer: ReturnType<typeof setTimeout> | null = null

export function showToast(message: string) {
  toastState.message = message
  toastState.id++
  playSfx("notify")
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    toastState.message = ""
    timer = null
  }, SHOW_MS)
}
