/** One scroll listener and one animation frame for every scroll-driven scene. */
const subscribers = new Set()
let frame = 0

function flush() {
  frame = 0
  subscribers.forEach((fn) => fn())
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(flush)
}

export function subscribe(fn) {
  if (!subscribers.size) {
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
  }
  subscribers.add(fn)
  fn()
  return () => {
    subscribers.delete(fn)
    if (subscribers.size) return
    cancelAnimationFrame(frame)
    frame = 0
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
  }
}

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const lerp = (a, b, t) => a + (b - a) * t
/** 0→1 as v travels from a to b, with a soft start and stop. */
export const ease = (a, b, v) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}
