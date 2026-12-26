/** The snowfall in a thread of its own (WinterSnow.vue): the page never waits for it. */
import { startSnow, type SnowView } from "./snow"

let snow: ReturnType<typeof startSnow> | null = null

self.onmessage = (e: MessageEvent<{ canvas?: OffscreenCanvas; view: SnowView }>) => {
  const { canvas, view } = e.data
  if (canvas) snow = startSnow(canvas, (size) => new OffscreenCanvas(size, size), view)
  else snow?.show(view)
}
