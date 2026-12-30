/**
 * One shared loop that eases elements into place as they scroll into view.
 *
 * Each element starts offset and settles to exactly where the layout puts it
 * once its top is SETTLE_DISTANCE of the viewport above the bottom edge. From
 * then on it stays aligned. The position follows the scroll through a
 * frame-rate independent spring, so a coarse mouse wheel or a trackpad flick
 * glides instead of stepping.
 */

export interface MotionItem {
  /** Measured, never transformed, so the motion can't feed back into itself. */
  frame: HTMLElement
  /** Moved. */
  target: HTMLElement
  x: number
  y: number
  fade: boolean
  progress: number | null
}

/** Share of the viewport height an element travels while it settles. */
const SETTLE_DISTANCE = 0.4
/** Higher follows the scroll more tightly. Per second. */
const STIFFNESS = 9
const REST = 0.0005

const items = new Set<MotionItem>()
let frameId: number | null = null
let lastTime = 0
let resizeObserver: ResizeObserver | null = null

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

function goal(item: MotionItem, viewport: number): number {
  const { top } = item.frame.getBoundingClientRect()
  return clamp((viewport - top) / (viewport * SETTLE_DISTANCE))
}

function paint(item: MotionItem, progress: number, moving: boolean) {
  const eased = easeOutCubic(progress)
  const left = 1 - eased
  const { style } = item.target
  style.transform =
    left < 0.001
      ? ''
      : `translate3d(${(item.x * left).toFixed(2)}px, ${(item.y * left).toFixed(
          2
        )}px, 0)`
  if (item.fade) {
    style.opacity = eased > 0.999 ? '' : eased.toFixed(3)
  }
  style.willChange = moving ? 'transform, opacity' : ''
}

function tick(time: number) {
  const dt = Math.min(0.064, (time - lastTime) / 1000 || 0.016)
  lastTime = time
  const blend = 1 - Math.exp(-STIFFNESS * dt)
  const viewport = window.innerHeight
  let moving = false

  items.forEach((item) => {
    const to = goal(item, viewport)
    const from = item.progress ?? to
    const next = Math.abs(to - from) < REST ? to : from + (to - from) * blend
    const stillMoving = next !== to
    item.progress = next
    paint(item, next, stillMoving)
    moving = moving || stillMoving
  })

  frameId = moving ? requestAnimationFrame(tick) : null
}

function wake() {
  if (frameId !== null) return
  lastTime = performance.now()
  frameId = requestAnimationFrame(tick)
}

export function addMotion(item: MotionItem): () => void {
  if (items.size === 0) {
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    /* Fonts, images and page transitions move things without a scroll. */
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(wake)
      resizeObserver.observe(document.body)
    }
  }
  items.add(item)
  /* Placed before the first paint, so it never flashes at its final spot. */
  const start = goal(item, window.innerHeight)
  item.progress = start
  paint(item, start, false)
  wake()

  return () => {
    items.delete(item)
    const { style } = item.target
    style.transform = ''
    style.opacity = ''
    style.willChange = ''
    if (items.size === 0) {
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
      resizeObserver?.disconnect()
      resizeObserver = null
      if (frameId !== null) cancelAnimationFrame(frameId)
      frameId = null
    }
  }
}
