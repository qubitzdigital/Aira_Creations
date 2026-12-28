/**
 * After the films, one window carries the services: it begins as a wide screen,
 * then takes the arch and the true proportions of each service photograph.
 */
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { photos } from '../data/media'
import { services } from '../data/content'
import { ease, lerp, subscribe } from '../lib/timeline'
import { useMediaQuery } from '../lib/hooks'
import { Photo } from '../components/Media'

const steps = [{ id: 'intro', image: photos.mirrorProposal }, ...services.map((service, i) => ({ id: service.id, image: service.image, service, number: i + 1 }))]

/* Window as [left, top, width, height, crown radius] in px, shaped by the photograph itself. */
function shape(step, mobile) {
  const W = window.innerWidth
  const H = window.innerHeight
  const ratio = step.image.w / step.image.h
  const intro = step.id === 'intro'
  const maxW = W * (intro ? (mobile ? 0.86 : 0.52) : mobile ? 0.84 : 0.42)
  const maxH = H * (intro ? (mobile ? 0.3 : 0.46) : mobile ? 0.44 : 0.76)
  const width = Math.min(maxW, maxH * ratio)
  const height = width / ratio
  if (intro) return [(W - width) / 2, H * (mobile ? 0.13 : 0.12), width, height, 0]
  const cx = W * (mobile ? 0.5 : step.number % 2 ? 0.72 : 0.28)
  const cy = H * (mobile ? 0.32 : 0.52)
  return [cx - width / 2, cy - height / 2, width, height, (width / 2) * (ratio < 1 ? 1 : 0.3)]
}

export default function Passage() {
  const mobile = useMediaQuery('(max-width: 767px), (orientation: portrait)')
  const section = useRef(null)
  const windowEl = useRef(null)
  const [active, setActive] = useState(0)
  const [near, setNear] = useState(false)

  useEffect(
    () =>
      subscribe(() => {
        const rect = section.current.getBoundingClientRect()
        const vh = window.innerHeight
        const t = Math.min(steps.length - 1, Math.max(0, (-rect.top / (rect.height - vh)) * (steps.length - 1)))
        const i = Math.min(steps.length - 2, Math.floor(t))
        // hold each composition, then move to the next one
        const k = ease(0.3, 0.9, t - i)
        const from = shape(steps[i], mobile)
        const to = shape(steps[i + 1], mobile)
        const [left, top, width, height, crown] = from.map((v, n) => lerp(v, to[n], k))
        const el = windowEl.current
        const arrive = ease(0, 1, (vh - rect.top) / vh)
        el.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${0.9 + arrive * 0.1})`
        el.style.width = `${width}px`
        el.style.height = `${height}px`
        // no photograph over the opening list: the window appears as the first service takes it
        el.style.opacity = arrive * (i === 0 ? k : 1)
        el.style.borderRadius = `${crown}px ${crown}px 0 0`
        setActive(Math.round(t))
        setNear(rect.top < vh * 1.5 && rect.bottom > -vh * 0.5)
      }),
    [mobile],
  )

  const panel = (i) => ({ className: `passage-panel ${active === i ? 'is-on' : ''}`, inert: active === i ? undefined : '' })
  const go = (i) => {
    const el = section.current
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + ((el.offsetHeight - window.innerHeight) * i) / (steps.length - 1) })
  }

  return (
    <section ref={section} className="passage" style={{ height: `${steps.length * 90}svh` }} aria-label="What we do">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={windowEl} className="passage-window" data-arched={active > 0}>
          {near &&
            steps.map((s, i) =>
              i > 0 && Math.abs(i - active) < 3 ? (
                <div key={s.id} className={`passage-layer ${Math.max(1, active) === i ? 'is-on' : ''}`}>
                  <Photo photo={s.image} sizes="(min-width: 768px) 52vw, 86vw" className="h-full w-full object-cover" />
                </div>
              ) : null,
            )}
        </div>

        <div {...panel(0)}>
          <div className="passage-intro">
            <p className="eyebrow text-gold">What we do</p>
            <ul className="mt-5">
              {steps.slice(1).map((s, i) => (
                <li key={s.id}>
                  <button type="button" onClick={() => go(i + 1)} className="passage-name">{s.service.title}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {steps.slice(1).map((s, i) => (
          <div key={s.id} {...panel(i + 1)}>
            <div className={`passage-copy ${s.number % 2 ? 'passage-copy--left' : 'passage-copy--right'}`}>
              <p className="eyebrow mb-4 text-gold">0{s.number} / 0{services.length}</p>
              <h3 className="passage-title">{s.service.title}</h3>
              <p className="mt-3 font-display text-xl italic text-ivory/80">{s.service.short}</p>
              <p className="mt-4 hidden text-sm leading-relaxed text-ivory/65 sm:block md:text-base">{s.service.text}</p>
              <Link to={`/services#${s.id}`} className="textlink mt-6">Explore</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
