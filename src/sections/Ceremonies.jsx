/**
 * Five ceremonies as five chapters along one gold thread. Scrolling walks the
 * thread; the chapter at centre comes forward.
 */
import { useEffect, useRef, useState } from 'react'
import { preEvents } from '../data/content'
import { useReducedMotion } from '../lib/hooks'
import { clamp, subscribe } from '../lib/timeline'

const numerals = ['I', 'II', 'III', 'IV', 'V']

export default function Ceremonies() {
  const reduced = useReducedMotion()
  const section = useRef(null)
  const track = useRef(null)
  const chapters = useRef([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduced) return
    return subscribe(() => {
      const rect = section.current.getBoundingClientRect()
      const p = clamp(-rect.top / Math.max(1, rect.height - window.innerHeight))
      // travel from the first chapter centred to the last chapter centred
      const centres = chapters.current.map((c) => c.offsetLeft + c.offsetWidth / 2)
      const t = p * (centres.length - 1)
      const i = Math.min(centres.length - 2, Math.floor(t))
      const x = centres[i] + (centres[i + 1] - centres[i]) * (t - i)
      const mid = window.innerWidth / 2
      track.current.style.transform = `translate3d(${mid - x}px, 0, 0)`
      chapters.current.forEach((c, n) => {
        const d = clamp((centres[n] - x) / window.innerWidth, -1, 1)
        c.style.setProperty('--d', d.toFixed(3))
        c.style.setProperty('--near', (1 - Math.min(1, Math.abs(d) * 1.6)).toFixed(3))
      })
      setActive(Math.round(t))
    })
  }, [reduced])

  const go = (i) => {
    const el = section.current
    if (reduced) return chapters.current[i].scrollIntoView({ inline: 'center', block: 'nearest' })
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + ((el.offsetHeight - window.innerHeight) * i) / (preEvents.length - 1) })
  }

  return (
    <section ref={section} className={`rites ${reduced ? 'rites--still' : ''}`} aria-label="Wedding pre-events">
      <div className="rites-view">
        <header className="shell text-center">
          <p className="eyebrow mb-3 text-gold">Wedding pre-events</p>
          <h2 className="font-display text-[clamp(2.1rem,4.6vw,4.4rem)] leading-[1.05]">
            Five ceremonies, <em>one story.</em>
          </h2>
        </header>

        <div className="rites-window">
          <ol ref={track} className="rites-track">
            {preEvents.map((e, i) => (
              <li key={e.name} ref={(el) => (chapters.current[i] = el)} className="rite">
                <div className="rite-art" style={{ '--ratio': e.image.w / e.image.h }}>
                  <img src={e.image.src} alt={e.image.alt} loading="lazy" decoding="async" />
                </div>
                <span className="rite-node" aria-hidden="true">{numerals[i]}</span>
                <h3 className="font-display text-3xl italic md:text-4xl">{e.name}</h3>
                <dl className="rite-prices">
                  {['Photography', 'Videography (4K)'].map((kind) => (
                    <div key={kind}>
                      <dt>{kind} · {e.hours}</dt>
                      <dd>$100</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </div>

        <div className="shell scrollbar-none overflow-x-auto" role="group" aria-label="Jump to ceremony">
          <div className="mx-auto flex w-max gap-7">
            {preEvents.map((e, i) => (
              <button key={e.name} type="button" onClick={() => go(i)} aria-pressed={active === i} className={`chip ${active === i ? 'is-active' : ''}`}>{e.name}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
