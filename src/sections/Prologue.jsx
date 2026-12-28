import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ease, subscribe } from '../lib/timeline'
import { useDragTurn } from '../lib/hooks'
import { cardSpan } from '../lib/composition'

/** The words laid over the opening of the 3D world: hero, then studio statement. */
export default function Prologue({ turn, mobile }) {
  const section = useRef(null)
  const view = useRef(null)
  const hero = useRef(null)
  const statement = useRef(null)
  const [part, setPart] = useState('hero')

  // the third set of photographs is turned exactly as the Exhibition is
  const turnable = part === 'arc'
  const go = useCallback((i) => (turn.target.current = Math.min(4, Math.max(0, Math.round(i)))), [turn])
  const still = useCallback(() => {}, []) // the 3D scene does its own easing
  const cardWidth = () => window.innerHeight * cardSpan(mobile)
  const { down, move, up } = useDragTurn({ element: view, pos: turn.pos, target: turn.target, count: 5, cardWidth, run: still, go, enabled: turnable })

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
      setPart(p < 0.17 ? 'hero' : p > 0.4 && p < 0.72 ? 'statement' : p > 0.86 ? 'arc' : 'between')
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
      target = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight)))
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
      <div
        ref={view}
        className={`sticky top-0 h-[100svh] overflow-hidden ${turnable ? 'turnable' : ''}`}
        data-cursor={turnable ? 'Drag' : undefined}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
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
      </div>
    </section>
  )
}
