import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, portfolio } from '../data/content'
import { Photo } from '../components/Media'
import Lightbox from '../components/Lightbox'
import { useDragTurn } from '../lib/hooks'
import { Eyebrow, Lines } from '../components/Text'

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

/* a hall card is as tall as the hall and as wide as its photograph, so ask by that width (see .hall-card) */
const hung = ({ w, h }) => `(max-width: 767px) min(${Math.ceil((56 * w) / h)}vw, 92vw), min(calc(clamp(22rem, 64svh, 42rem) * ${((0.94 * w) / h).toFixed(3)}), 84vw, 58rem)`

/**
 * A curved hall of photographs: drag, swipe, use the arrows or the keyboard.
 * Built with CSS 3D so every picture stays a sharp, focusable <img>.
 */
function Hall({ items, onOpen, focus, cards, start }) {
  const [centre, setCentre] = useState(start)
  const stage = useRef(null)
  // once the page has had a moment to open, fetch every photograph, long before it is scrolled to
  const [warm, setWarm] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setWarm(true), 1500)
    return () => clearTimeout(timer)
  }, [])
  const pos = useRef(start + 2.5) // drift in from the side on arrival
  const target = useRef(start)
  const frame = useRef(0)

  const paint = useCallback(() => {
    const list = cards.current.slice(0, items.length)
    if (!list[0]) return
    // photographs differ in width, so hang them edge to edge along the curve
    const gap = Math.min(40, window.innerWidth * 0.03)
    const centres = []
    list.reduce((left, card, i) => {
      centres[i] = left + card.offsetWidth / 2
      return left + card.offsetWidth + gap
    }, 0)
    const radius = Math.max(list[0].offsetHeight * 1.7, window.innerWidth * 0.62)
    const low = clamp(Math.floor(pos.current), 0, Math.max(0, items.length - 2))
    const next = Math.min(low + 1, items.length - 1)
    const spacing = centres[next] - centres[low] || list[0].offsetWidth
    const eye = centres[low] + spacing * (pos.current - low)
    list.forEach((card, i) => {
      const distance = Math.abs(i - pos.current)
      const angle = clamp((centres[i] - eye) / radius, -1.5, 1.5)
      card.style.transform = `translate(-50%, -50%) translate3d(${Math.sin(angle) * radius}px, 0, ${(Math.cos(angle) - 1) * radius}px) rotateY(${angle * 0.8}rad)`
      card.style.opacity = String(clamp(1.25 - distance * 0.27, 0, 1))
      card.style.visibility = distance > 4.2 ? 'hidden' : 'visible'
      card.style.zIndex = String(100 - Math.round(distance * 2))
    })
  }, [items.length, cards])

  const run = useCallback(() => {
    cancelAnimationFrame(frame.current)
    const tick = () => {
      const gap = target.current - pos.current
      pos.current = Math.abs(gap) < 0.002 ? target.current : pos.current + gap * 0.09
      paint()
      if (pos.current !== target.current) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [paint])

  const go = useCallback(
    (i) => {
      target.current = clamp(Math.round(i), 0, items.length - 1)
      setCentre(target.current)
      run()
    },
    [items.length, run],
  )

  // follow the enlarged view, so closing returns to the right photograph
  useEffect(() => {
    if (focus !== null) go(focus)
  }, [focus, go])

  useLayoutEffect(() => {
    paint()
    run()
    window.addEventListener('resize', paint)
    return () => {
      cancelAnimationFrame(frame.current)
      window.removeEventListener('resize', paint)
    }
  }, [paint, run])

  const cardWidth = useCallback(() => cards.current[clamp(Math.round(pos.current), 0, items.length - 1)].offsetWidth, [cards, items.length])
  const { down, move, up, dragged } = useDragTurn({ element: stage, pos, target, count: items.length, cardWidth, run, go })

  const current = items[centre]

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(target.current + 1)
        if (e.key === 'ArrowLeft') go(target.current - 1)
      }}
    >
      <div ref={stage} className="hall" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {items.map((item, i) => (
          <button
            key={item.photo.full}
            ref={(el) => (cards.current[i] = el)}
            type="button"
            className="hall-card"
            style={{ '--ratio': item.photo.w / item.photo.h }}
            tabIndex={i === centre ? 0 : -1}
            data-cursor={i === centre ? 'View' : 'Drag'}
            aria-label={i === centre ? `Open ${item.title}` : `Bring ${item.title} forward`}
            onClick={() => !dragged.current && (i === centre ? onOpen(i) : go(i))}
          >
            {(warm || Math.abs(i - centre) < 7) && (
              <Photo photo={item.photo} priority={warm} sizes={hung(item.photo)} className="h-full w-full object-contain" draggable="false" />
            )}
          </button>
        ))}
      </div>

      {/* on phones the right side keeps clear of the floating contact button */}
      <div className="shell mt-6 flex items-center justify-between gap-4 max-sm:gap-2 max-sm:pl-3 max-sm:pr-[3.75rem]">
        <button type="button" className="arrow" onClick={() => go(centre - 1)} disabled={centre === 0} aria-label="Previous photograph">←</button>
        <div className="min-w-0 text-center" aria-live="polite">
          <p className="truncate font-display text-2xl md:text-4xl">{current.title}</p>
          <p className="eyebrow mt-2 text-ivory/50 max-sm:tracking-[0.12em]">
            {current.category} — {String(centre + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </p>
        </div>
        <button type="button" className="arrow" onClick={() => go(centre + 1)} disabled={centre === items.length - 1} aria-label="Next photograph">→</button>
      </div>
    </div>
  )
}

/** The full archive as an uncropped contact sheet. */
function Index({ items, onOpen, cards }) {
  return (
    <div className="shell index animate-fade">
      {items.map((item, i) => (
        <button key={item.photo.full} ref={(el) => (cards.current[i] = el)} type="button" className="index-tile" style={{ '--ratio': item.photo.w / item.photo.h }} data-cursor="View" aria-label={`Open ${item.title}`} onClick={() => onOpen(i)}>
          <Photo photo={item.photo} sizes="(min-width: 1024px) 32vw, 48vw" className="h-full w-full object-contain" />
        </button>
      ))}
    </div>
  )
}

export default function Exhibition({ full = false }) {
  const [filter, setFilter] = useState('All')
  const [view, setView] = useState('hall')
  const [open, setOpen] = useState(null)
  const cards = useRef([])
  const getSource = useCallback((i) => cards.current[i], [])
  const items = filter === 'All' ? portfolio : portfolio.filter((p) => p.category === filter)

  return (
    <section id="portfolio" className={`overflow-hidden bg-ink text-ivory ${full ? 'pb-24 pt-32 md:pb-36 md:pt-40' : 'py-24 md:py-36'}`}>
      <div className="shell text-center">
        <Eyebrow className="mb-5 text-gold">{full ? 'The portfolio' : 'The exhibition'}</Eyebrow>
        <Lines
          as={full ? 'h1' : 'h2'}
          lines={[
            <>
              Portraits of <em>real devotion.</em>
            </>,
          ]}
          className="font-display text-[clamp(2.6rem,6vw,6rem)] leading-[1]"
        />
        <div className="filter-row scrollbar-none -mx-5 mt-9 flex gap-7 overflow-x-auto px-5 md:justify-center" role="group" aria-label="Filter photographs">
          {categories.map((c) => (
            <button key={c} type="button" onClick={() => setFilter(c)} aria-pressed={filter === c} className={`chip ${filter === c ? 'is-active' : ''}`}>
              {c}
            </button>
          ))}
        </div>
        {full && filter !== 'All' && (
          <div className="mt-4 flex justify-center gap-7" role="group" aria-label="Layout">
            {[['hall', 'Exhibition'], ['index', 'Index']].map(([id, label]) => (
              <button key={id} type="button" onClick={() => setView(id)} aria-pressed={view === id} className={`chip ${view === id ? 'is-active text-gold' : ''}`}>
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 md:mt-12">
        {view === 'hall' || filter === 'All' ? <Hall key={filter} start={filter === 'All' ? 0 : Math.min(2, items.length - 1)} items={items} onOpen={setOpen} focus={open} cards={cards} /> : <Index key={filter} items={items} onOpen={setOpen} cards={cards} />}
      </div>

      {!full && (
        <div className="mt-14 text-center">
          <Link to="/portfolio" className="textlink">Explore all {portfolio.length} photographs</Link>
        </div>
      )}

      <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} getSource={getSource} />
    </section>
  )
}
