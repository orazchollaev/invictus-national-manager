<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue"
import { startSnow, type SnowView } from "@/features/winter/utils/snow"

/**
 * Light snowfall over the app in the winter season (useWinter). It is drawn by a worker:
 * on the page's own thread every frame of it was taken from the game, on every screen. It
 * never takes a tap, and sits above the pages and header but under the bottom bar, the
 * nav and every overlay.
 */
const canvas = ref<HTMLCanvasElement>()

let show: ((view: SnowView) => void) | null = null
let stop: (() => void) | null = null
let resizeObserver: ResizeObserver | null = null
let themeObserver: MutationObserver | null = null
let last = ""

const viewNow = (): SnowView => ({
  width: window.innerWidth,
  height: window.innerHeight,
  dpr: Math.min(window.devicePixelRatio || 1, 2),
  color: getComputedStyle(document.documentElement).getPropertyValue("--snow").trim() || "white",
})

function refresh() {
  const view = viewNow()
  const key = JSON.stringify(view)
  if (key === last) return
  last = key
  show?.(view)
}

onMounted(() => {
  // Moving snow is exactly what reduced motion asks to avoid: the lights stay.
  if (!canvas.value || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const view = viewNow()
  last = JSON.stringify(view)
  if (typeof canvas.value.transferControlToOffscreen === "function") {
    const worker = new Worker(new URL("../utils/snowWorker.ts", import.meta.url), {
      type: "module",
    })
    const offscreen = canvas.value.transferControlToOffscreen()
    worker.postMessage({ canvas: offscreen, view }, [offscreen])
    show = (v) => worker.postMessage({ view: v })
    stop = () => worker.terminate()
  } else {
    // An old WebView: on the page itself, as before.
    const snow = startSnow(
      canvas.value,
      (size) => Object.assign(document.createElement("canvas"), { width: size, height: size }),
      view
    )
    show = snow.show
    stop = snow.stop
  }
  resizeObserver = new ResizeObserver(refresh)
  resizeObserver.observe(document.documentElement)
  themeObserver = new MutationObserver(refresh)
  themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme", "style"] })
})

onUnmounted(() => {
  stop?.()
  resizeObserver?.disconnect()
  themeObserver?.disconnect()
})
</script>

<template>
  <canvas ref="canvas" class="winter-snow" aria-hidden="true" />
</template>

<style scoped>
.winter-snow {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: calc(var(--z-bottom-bar) - 1);
  pointer-events: none;
}
</style>
