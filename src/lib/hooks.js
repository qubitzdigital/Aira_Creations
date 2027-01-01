import { useEffect, useRef, useState, useCallback, useSyncExternalStore } from 'react'
import { clamp } from './timeline'

/* The initial loader (markup in index.html): hero animations wait until it is gone. */
let introDone = !document.documentElement.classList.contains('is-loading')
let leaving = false
const introListeners = new Set()

function finishIntro() {
  if (introDone) return
  introDone = true
  document.getElementById('loader')?.remove()
  document.documentElement.classList.remove('is-loading')
  introListeners.forEach((fn) => fn())
}

/** Fades the loader out, then lets the hero start. Safe to call repeatedly. */
export function endIntro() {
  if (introDone || leaving) return
  const el = document.getElementById('loader')
  if (!el) return finishIntro()
  leaving = true
  el.addEventListener('transitionend', (e) => e.target === el && finishIntro())
  el.classList.add('is-leaving')
  setTimeout(finishIntro, 800) // in case no transition runs
}

// slow or failing media must never hold the page
if (!introDone) setTimeout(endIntro, 8000)

const onIntro = (fn) => {
  introListeners.add(fn)
  return () => introListeners.delete(fn)
}
export const useIntroDone = () => useSyncExternalStore(onIntro, () => introDone)

export function useMediaQuery(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatch(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])
  return match
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')

/** True once (or while, with once=false) the element is on screen. */
export function useInView({ threshold = 0.15, once = true, rootMargin = '0px 0px -6% 0px' } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) io.disconnect()
        } else if (!once) setInView(false)
      },
      { threshold, rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, once, rootMargin])
  return [ref, inView]
}

/** Moves the element against the scroll. `speed` is the share of viewport offset applied. */
export function useParallax(speed = 0.08) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    let frame = 0
    let visible = false
    const update = () => {
      frame = 0
      const rect = el.parentElement.getBoundingClientRect()
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2
      el.style.transform = `translate3d(0, ${(-offset * speed).toFixed(1)}px, 0)`
    }
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(update)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      onScroll()
    })
    io.observe(el.parentElement)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [speed, reduced])
  return ref
}

/** Scroll lock + Escape + focus containment + focus restore for overlays. */
export function useOverlay(open, onClose) {
  const ref = useRef(null)
  const close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    document.documentElement.classList.add('is-locked')
    const focusables = () => [...(ref.current?.querySelectorAll('a[href], button:not([disabled]), video, input') ?? [])]
    focusables()[0]?.focus({ preventScroll: true })
    const onKey = (e) => {
      if (e.key === 'Escape') close.current()
      if (e.key !== 'Tab') return
      const items = focusables()
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('is-locked')
      previous?.focus?.({ preventScroll: true })
    }
  }, [open])
  return ref
}

/**
 * Drag, swipe or sideways-scroll to turn a row of cards: `target` follows the hand
 * in card units, a flick carries on, and release settles on the nearest card.
 */
export function useDragTurn({ element, pos, target, count, cardWidth, run, go, enabled = true }) {
  const drag = useRef(null)
  const dragged = useRef(false)
  // sideways trackpad / shift-wheel turns the row; vertical scrolling is left alone
  useEffect(() => {
    const el = element.current
    if (!enabled) return
    let idle
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      target.current = clamp(target.current + e.deltaX / 320, 0, count - 1)
      run()
      clearTimeout(idle)
      idle = setTimeout(() => go(target.current), 140)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      clearTimeout(idle)
      el.removeEventListener('wheel', onWheel)
    }
  }, [enabled, element, target, count, run, go])

  const down = useCallback(
    (e) => {
      if (e.button || !enabled) return
      drag.current = { x: e.clientX, from: pos.current, last: e.clientX, speed: 0 }
      dragged.current = false
    },
    [enabled, pos],
  )
  const move = (e) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!dragged.current) {
      if (Math.abs(dx) < 7) return
      dragged.current = true
      element.current.setPointerCapture(e.pointerId)
    }
    d.speed = e.clientX - d.last
    d.last = e.clientX
    target.current = clamp(d.from - dx / (cardWidth() * 0.95), -0.4, count - 0.6)
    run()
  }
  const up = () => {
    const d = drag.current
    if (!d) return
    drag.current = null
    if (dragged.current) go(target.current - clamp(d.speed / 18, -2, 2))
  }

  return { down, move, up, dragged }
}
