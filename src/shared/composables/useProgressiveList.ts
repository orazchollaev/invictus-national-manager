import { computed, onBeforeUnmount, onMounted, ref, type Ref } from "vue"

/** Rows drawn with the page: a little more than the tallest phone shows. */
const FIRST = 20
/** Rows added at a time after that. */
const STEP = 20

/**
 * Coming back to a page rather than opening it: the router notes on a history entry which
 * page was opened from it, and a new entry has none.
 */
function returning(): boolean {
  return !!(window.history.state as { forward?: string | null } | null)?.forward
}

/**
 * A long list drawn a piece at a time: the rows on screen come with the page, the rest a
 * few on every frame after it. Two hundred rows at once held a slow phone up for half a
 * second before the page showed at all. Coming back to a page draws the whole list at
 * once, as the place he had scrolled to must be there.
 */
export function useProgressiveList<T>(list: Readonly<Ref<readonly T[]>>) {
  const count = ref(typeof window !== "undefined" && !returning() ? FIRST : Infinity)
  let frame = 0

  function grow() {
    if (count.value >= list.value.length) return (frame = 0)
    count.value += STEP
    return (frame = requestAnimationFrame(grow))
  }
  function start() {
    cancelAnimationFrame(frame)
    // One frame for the page itself to be painted first.
    frame = requestAnimationFrame(() => (frame = requestAnimationFrame(grow)))
  }

  onMounted(start)
  onBeforeUnmount(() => cancelAnimationFrame(frame))

  return {
    shown: computed(() =>
      count.value >= list.value.length ? list.value : list.value.slice(0, count.value)
    ),
    /** Another list takes its place (a tab, a filter): from the top again. */
    restart() {
      count.value = FIRST
      start()
    },
  }
}
