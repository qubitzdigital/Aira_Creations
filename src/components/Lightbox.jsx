/**
 * The enlarged view. The chosen photograph lifts out of the gallery from where it
 * hangs, keeps its own proportions, turns to its neighbours in depth, and flies
 * back to its place on close.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useOverlay } from '../lib/hooks'

const EASE = 'cubic-bezier(0.19, 1, 0.22, 1)'
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Lightbox({ items, index, onChange, onClose, getSource }) {
  const open = index !== null
  const [stage, setStage] = useState(null)
  const [box, setBox] = useState(null)
  const [turn, setTurn] = useState({ dir: 0, from: null })
  const [closing, setClosing] = useState(false)
  const figure = useRef(null)
  const arrived = useRef(false)
  const busy = useRef(false)
  const touch = useRef(null)
  const count = items.length

  const source = useCallback(
    (i) => {
      const el = getSource?.(i)
      return el?.isConnected ? (el.querySelector('img') ?? el) : null
    },
    [getSource],
  )

  /** Transform that lays the figure over the photograph's place in the gallery. */
  const flight = (i) => {
    const el = source(i)
    const r = el?.getBoundingClientRect()
    const away = { transform: 'perspective(1400px) translate3d(0, 40px, -420px) rotateX(10deg)', opacity: 0 }
    if (!r || !r.width || r.bottom < 0 || r.top > window.innerHeight || r.right < 0 || r.left > window.innerWidth) return away
    const to = figure.current.getBoundingClientRect()
    const ratio = items[i].photo.w / items[i].photo.h
    const width = Math.min(r.width, r.height * ratio)
    const x = r.left + r.width / 2
    const dx = x - (to.left + to.width / 2)
    const dy = r.top + r.height / 2 - (to.top + to.height / 2)
    const tilt = (x / window.innerWidth - 0.5) * -55
    return { transform: `perspective(1400px) translate3d(${dx}px, ${dy}px, 0) rotateY(${tilt}deg) scale(${width / to.width})`, opacity: 1 }
  }

  const close = useCallback(() => {
    if (busy.current) return
    const done = () => {
      busy.current = false
      arrived.current = false
      setClosing(false)
      setTurn({ dir: 0, from: null })
      setBox(null)
      onClose()
    }
    if (!figure.current || still()) return done()
    busy.current = true
    setClosing(true)
    const anim = figure.current.animate([{ transform: 'none', opacity: 1 }, flight(index)], { duration: 620, easing: EASE, fill: 'forwards' })
    anim.onfinish = done
  })

  const panel = useOverlay(open, close)

  const step = (d) => {
    if (busy.current) return
    setTurn({ dir: d, from: index })
    onChange((index + d + count) % count)
  }

  useLayoutEffect(() => {
    if (!stage) return
    const measure = () => setBox({ width: stage.clientWidth, height: stage.clientHeight })
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(stage)
    return () => watch.disconnect()
  }, [stage])

  useLayoutEffect(() => {
    if (!open || !box || arrived.current || !figure.current) return
    arrived.current = true
    if (still()) return
    figure.current.animate([flight(index), { transform: 'none', opacity: 1 }], { duration: 1050, easing: EASE, fill: 'backwards' })
  }, [open, box])

  // the wall keeps an empty space where the enlarged photograph came from
  useEffect(() => {
    if (!open) return
    const el = source(index)
    if (el) el.style.visibility = 'hidden'
    return () => {
      if (el) el.style.visibility = ''
    }
  }, [open, index, source])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    // warm the neighbours so turning feels instant
    for (const d of [1, -1]) {
      const n = items[(index + d + count) % count].photo
      const img = new Image()
      img.sizes = '92vw'
      img.srcset = n.srcSet
    }
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!open) return null
  const { photo, title, category } = items[index]

  const size = (p) => {
    if (!box) return { width: 0, height: 0 }
    const gutter = box.width < 768 ? 12 : 96
    const scale = Math.min((box.width - gutter * 2) / p.w, box.height / p.h)
    return { width: p.w * scale, height: p.h * scale }
  }

  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--tx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    e.currentTarget.style.setProperty('--ty', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }

  const picture = (p) => (
    <img src={p.src} srcSet={p.srcSet} sizes={`${Math.ceil(size(p).width) || 800}px`} alt={p.alt} draggable="false" className="lb-photo" style={{ backgroundImage: `url(${p.src})` }} />
  )

  return createPortal(
    <div ref={panel} className={`lightbox lb ${closing ? 'is-closing' : ''}`} role="dialog" aria-modal="true" aria-label={`${title}, photograph ${index + 1} of ${count}`}>
      <div className="lb-backdrop">
        <img key={photo.src} src={photo.src} alt="" aria-hidden="true" />
      </div>

      <div className="lb-chrome flex items-center justify-between px-5 py-4 md:px-10">
        <p className="eyebrow text-ivory/60" aria-live="polite">
          {String(index + 1).padStart(2, '0')} <span className="mx-2">/</span> {String(count).padStart(2, '0')}
        </p>
        <button type="button" className="eyebrow p-2" onClick={close}>Close ✕</button>
      </div>

      <div
        ref={setStage}
        className="lb-stage"
        onClick={(e) => e.target === e.currentTarget && close()}
        onPointerMove={tilt}
        onPointerDown={(e) => (touch.current = e.clientX)}
        onPointerUp={(e) => {
          if (touch.current === null || e.pointerType === 'mouse') return
          const dx = e.clientX - touch.current
          if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1)
          touch.current = null
        }}
      >
        {turn.from !== null && turn.from !== index && items[turn.from] && (
          <div key={`out-${turn.from}-${index}`} className="lb-figure is-leaving" style={{ ...size(items[turn.from].photo), '--dir': turn.dir }} aria-hidden="true" onAnimationEnd={() => setTurn((t) => ({ ...t, from: null }))}>
            {picture(items[turn.from].photo)}
          </div>
        )}
        <div ref={figure} className="lb-figure" style={size(photo)}>
          <div key={index} className={turn.dir ? 'lb-turn h-full w-full' : 'h-full w-full'} style={{ '--dir': turn.dir }}>
            <div className="lb-tilt">{picture(photo)}</div>
          </div>
        </div>
      </div>

      <div className="lb-chrome flex items-center justify-between gap-4 px-5 py-5 md:px-10">
        <button type="button" className="arrow" onClick={() => step(-1)} aria-label="Previous photograph">←</button>
        <div key={index} className="animate-fade text-center">
          <p className="font-display text-xl italic md:text-2xl">{title}</p>
          <p className="eyebrow mt-1 text-gold">{category}</p>
        </div>
        <button type="button" className="arrow" onClick={() => step(1)} aria-label="Next photograph">→</button>
      </div>
    </div>,
    document.body,
  )
}
