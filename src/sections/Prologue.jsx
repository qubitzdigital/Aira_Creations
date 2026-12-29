import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ease, subscribe } from '../lib/timeline'
import { thirdSet } from '../lib/composition'

/** Extra scroll, in screen heights, during which the five photographs stay put. */
export const SLIDE_HOLD = 0.7

/*
 * The editorial spread: x, y and height of each photograph on one shared canvas, first
 * for a wide screen (1973 x 900), then for a tall one (351 x 777). Widths follow each
 * photograph's own shape, so nothing is cropped. On a wide screen the left pair stands
 * on the baseline beneath the heading, the right pair hangs from the top above the
 * closing line, and the large portrait holds the centre. `depth` is the travel on scroll.
 */
const HANG = [
  { wide: [0, 280, 620], tall: [0, 110, 394], depth: 36 },
  { wide: [342, 460, 440], tall: [215, 110, 181], depth: 36 },
  { wide: [692, 50, 800], tall: [0, 514, 263], depth: 10 },
  { wide: [1336, 0, 620], tall: [215, 301, 262], depth: -36 },
  { wide: [1678, 0, 440], tall: [215, 573, 204], depth: -36 },
]

/** The third movement: five photographs and a few words, composed as one spread. */
function Composition({ shown }) {
  return (
    <div className={`collage ${shown ? 'is-in' : ''}`} role="group" aria-labelledby="frames-title">
      <div className="collage-stage">
        <div className="collage-canvas">
          <header className="collage-title">
            <p className="collage-label">Selected frames</p>
            <h2 id="frames-title" className="collage-heading">
              <span><span>The quiet</span></span>{' '}
              <span><span><em>in between.</em></span></span>
            </h2>
          </header>

          {thirdSet.map((item, i) => {
            const ratio = item.photo.w / item.photo.h
            const { wide, tall, depth } = HANG[i]
            const [x, y, h] = wide
            const [tx, ty, th] = tall
            return (
              <figure
                key={item.photo.full}
                className="collage-tile"
                style={{ '--i': i, '--depth': depth, '--x': x, '--y': y, '--h': h, '--w': h * ratio, '--tx': tx, '--ty': ty, '--th': th, '--tw': th * ratio }}
              >
                <span className="collage-print">
                  <img src={item.photo.src} srcSet={item.photo.srcSet} sizes="(orientation: portrait) 60vw, 34vw" alt={item.photo.alt} draggable="false" decoding="async" />
                </span>
              </figure>
            )
          })}

          <p className="collage-note">A glance, a hand held, a note on the veena. We keep them the way they felt.</p>
        </div>
      </div>
    </div>
  )
}

/** The words laid over the opening of the 3D world: hero, studio statement, then the five photographs. */
export default function Prologue() {
  const section = useRef(null)
  const hero = useRef(null)
  const statement = useRef(null)
  const show = useRef(null)
  const [part, setPart] = useState('hero')

  useEffect(() => {
    let target = 0
    let p = null
    let frame = 0
    let last = 0
    const paint = () => {
      const out = ease(0.02, 0.17, p)
      hero.current.style.opacity = 1 - out
      hero.current.style.transform = `translate3d(0, ${-out * 4}rem, 0)`
      const inn = ease(0.38, 0.5, p) * (1 - ease(0.66, 0.76, p))
      statement.current.style.opacity = inn
      statement.current.style.transform = `translate3d(0, ${(1 - ease(0.38, 0.55, p)) * 3}rem, 0) scale(${1 + ease(0.55, 0.8, p) * 0.06})`
      const third = ease(0.68, 0.82, p)
      show.current.style.setProperty('--rise', (1 - ease(0.7, 1, p)).toFixed(4))
      show.current.style.opacity = third
      setPart(p < 0.17 ? 'hero' : p > 0.4 && p < 0.72 ? 'statement' : p > 0.73 ? 'show' : 'between')
    }
    // the words ease at the same rate as the 3D scene behind them, so neither runs ahead
    const tick = (now) => {
      const dt = Math.min(Math.max(0, now - last) / 1000, 0.05)
      last = now
      p += (target - p) * (1 - Math.exp(-5 * dt))
      if (Math.abs(target - p) < 0.0005) p = target
      paint()
      frame = p === target ? 0 : requestAnimationFrame(tick)
    }
    const stop = subscribe(() => {
      const rect = section.current.getBoundingClientRect()
      target = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight * (1 + SLIDE_HOLD))))
      if (p === null) {
        p = target
        paint()
      } else if (!frame && p !== target) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    })
    return () => {
      stop()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section ref={section} id="top" className="prologue" aria-label="AIRAA Creations">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={hero} className={`prologue-hero ${part === 'hero' ? '' : 'invisible'}`}>
          <h1 className="hero-fade font-display text-[clamp(2.5rem,4.6vw,4.6rem)] leading-[0.95]">
            Feel every <em>moment.</em>
          </h1>
          <p className="hero-fade eyebrow mt-4 text-ivory/70">Wedding films &amp; photography · Trincomalee</p>
          <div className="hero-fade mt-6 flex items-center justify-center gap-10">
            <button type="button" className="scroll-cue eyebrow" onClick={() => window.scrollBy({ top: window.innerHeight * 1.55, behavior: 'smooth' })}>
              Step inside <i aria-hidden="true" />
            </button>
            <Link to="/portfolio" className="textlink">Portfolio</Link>
          </div>
        </div>

        <div ref={statement} className={`prologue-statement ${part === 'statement' ? '' : 'pointer-events-none'}`} style={{ opacity: 0 }}>
          <p className="eyebrow mb-6 text-gold">The studio</p>
          <p className="max-w-[18ch] font-display text-[clamp(2.1rem,4.4vw,4.4rem)] leading-[1.08]">
            We hold on to the moments that <em>last a lifetime.</em>
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/65 md:text-base">
            Storytelling through visuals: emotion, detail and memory, from a quiet glance to a full celebration.
          </p>
          <Link to="/about-us" className="textlink mt-8">Inside the studio</Link>
        </div>

        <div ref={show} className={`pointer-events-none absolute inset-0 ${part === 'show' ? '' : 'invisible'}`} style={{ opacity: 0 }}>
          <Composition shown={part === 'show'} />
        </div>
      </div>
    </section>
  )
}
