/**
 * Light snowfall on a canvas. Each flake is a six-armed crystal, drawn once into a few
 * small sprites and then only rotated and copied per frame, so a frame costs a few dozen
 * drawImage calls. It knows neither page nor window, so that it can run in a worker
 * (snowWorker.ts) as well as on the page.
 */
type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D

/** The size of the screen in px, its pixel ratio and the theme's snow colour. */
export interface SnowView {
  width: number
  height: number
  dpr: number
  color: string
}

interface Flake {
  x: number
  y: number
  /** Drawn size, px. */
  size: number
  /** Fall speed, px per second. */
  vy: number
  /** Sway amplitude (px) and phase. */
  sway: number
  phase: number
  angle: number
  /** Spin, radians per second. */
  spin: number
  alpha: number
  sprite: number
}

/** Pixel size the sprites are drawn at; flakes scale them down from here. */
const SPRITE = 48
const VARIANTS = 3
/** Shortest time between two drawings: 30 a second is plenty for something this slow. */
const FRAME_MS = 28

/** One six-armed crystal; `variant` changes how the arms branch. */
function drawCrystal(ctx: Ctx, variant: number) {
  const r = SPRITE / 2 - 3
  ctx.save()
  ctx.translate(SPRITE / 2, SPRITE / 2)
  ctx.lineCap = "round"
  ctx.lineWidth = variant === 2 ? 3 : 2.4
  for (let arm = 0; arm < 6; arm++) {
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -r)
    if (variant === 0) {
      // Two pairs of branches: the classic flake.
      for (const [at, len] of [
        [0.45, 0.32],
        [0.72, 0.22],
      ]) {
        ctx.moveTo(0, -r * at)
        ctx.lineTo(-r * len, -r * (at + len * 0.8))
        ctx.moveTo(0, -r * at)
        ctx.lineTo(r * len, -r * (at + len * 0.8))
      }
    } else if (variant === 1) {
      // A small chevron near the tip and a bar across the middle.
      ctx.moveTo(-r * 0.2, -r * 0.82)
      ctx.lineTo(0, -r * 0.62)
      ctx.lineTo(r * 0.2, -r * 0.82)
      ctx.moveTo(-r * 0.16, -r * 0.4)
      ctx.lineTo(r * 0.16, -r * 0.4)
    } else {
      // Plain star with one short pair of branches.
      ctx.moveTo(0, -r * 0.6)
      ctx.lineTo(-r * 0.22, -r * 0.82)
      ctx.moveTo(0, -r * 0.6)
      ctx.lineTo(r * 0.22, -r * 0.82)
    }
    ctx.stroke()
    ctx.rotate(Math.PI / 3)
  }
  ctx.beginPath()
  ctx.arc(0, 0, variant === 1 ? 3.2 : 2.2, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

/** Lets it snow on `canvas`; `newCanvas` makes the small ones the sprites are kept in. */
export function startSnow<C extends HTMLCanvasElement | OffscreenCanvas>(
  canvas: C,
  newCanvas: (size: number) => C,
  first: SnowView
) {
  const contextOf = (c: C) => c.getContext("2d") as Ctx | null
  const ctx = contextOf(canvas)
  let view = first
  let sprites: C[] = []
  const flakes: Flake[] = []
  let last = performance.now()
  let frame = 0

  function makeFlake(anywhere: boolean): Flake {
    const size = 7 + Math.random() * 11
    return {
      x: Math.random() * view.width,
      y: anywhere ? Math.random() * view.height : -size,
      size,
      // Bigger flakes are nearer, so they fall faster.
      vy: 16 + size * 3.2 + Math.random() * 10,
      sway: 6 + Math.random() * 14,
      phase: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 1.2,
      alpha: 0.5 + Math.random() * 0.45,
      sprite: Math.floor(Math.random() * VARIANTS),
    }
  }

  /** The screen turned or was resized, or the theme changed. */
  function show(next: SnowView) {
    if (!sprites.length || next.color !== view.color)
      sprites = Array.from({ length: VARIANTS }, (_, variant) => {
        const sprite = newCanvas(SPRITE)
        const c = contextOf(sprite)
        if (c) {
          c.strokeStyle = c.fillStyle = next.color
          drawCrystal(c, variant)
        }
        return sprite
      })
    view = next
    canvas.width = Math.round(view.width * view.dpr)
    canvas.height = Math.round(view.height * view.dpr)
    // About one flake per 14,000 px²: ~24 on a phone, capped for big screens.
    const count = Math.min(45, Math.round((view.width * view.height) / 14000))
    while (flakes.length < count) flakes.push(makeFlake(true))
    flakes.length = count
  }

  function draw(now: number) {
    frame = requestAnimationFrame(draw)
    if (!ctx || now - last < FRAME_MS) return
    // Clamp the step so a long pause (app in the background) does not teleport the flakes.
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    const { width, height, dpr } = view
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, width * dpr, height * dpr)
    for (const f of flakes) {
      f.y += f.vy * dt
      f.phase += dt * 1.2
      f.angle += f.spin * dt
      if (f.y - f.size > height) Object.assign(f, makeFlake(false))
      const x = (f.x + Math.sin(f.phase) * f.sway) * dpr
      const cos = Math.cos(f.angle) * dpr
      const sin = Math.sin(f.angle) * dpr
      ctx.setTransform(cos, sin, -sin, cos, x, f.y * dpr)
      ctx.globalAlpha = f.alpha
      ctx.drawImage(sprites[f.sprite], -f.size / 2, -f.size / 2, f.size, f.size)
    }
    ctx.globalAlpha = 1
  }

  show(first)
  frame = requestAnimationFrame(draw)
  return { show, stop: () => cancelAnimationFrame(frame) }
}
