/**
 * Where AIRAA has worked. A pin previews its country on hover or focus and opens
 * the studio's post from there; the list beneath does the same by touch.
 */
import { useState } from 'react'
import { places } from '../data/places'
import { land } from '../data/worldPath'
import { Eyebrow, Lines } from '../components/Text'

/* the map is drawn in degrees: x = longitude + 180, y = 90 − latitude */
const x = (lon) => lon + 180
const y = (lat) => 90 - lat

const views = {
  near: { box: [228, 54, 70, 40], label: 'See the whole world' },
  world: { box: [8, 8, 348, 140], label: 'Focus on our destinations' },
}

/* where each name sits beside its pin, so neighbours never collide */
const side = { lk: [1, 0.4], in: [1, -0.5], sg: [1, 1.1], th: [1, -0.6], my: [-1, 1.2], mv: [-1, 1], ae: [-1, -0.4] }

export default function WorldMap() {
  const [active, setActive] = useState(places[0])
  const [view, setView] = useState('near')
  const [broken, setBroken] = useState({})
  const [bx, by, bw, bh] = views[view].box
  const unit = bw / 100 // keeps pins and type the same size at either zoom

  return (
    <section id="destinations" className="py-20 text-ivory md:py-32" aria-label="Where we have worked">
      <div className="shell text-center">
        <Eyebrow className="mb-5 text-gold">From Trincomalee, outward</Eyebrow>
        <Lines lines={[<>Love knows <em>no borders.</em></>]} className="font-display text-[clamp(2.4rem,5.4vw,5.2rem)] leading-[1.04]" />
        <p className="font-serif mx-auto mt-5 max-w-md text-sm leading-relaxed text-ivory/65 md:text-base">
          {places.length} countries, one way of seeing. Choose a pin to open our work from there.
        </p>
      </div>

      <div className="shell mt-10 grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-center lg:gap-10">
        <div>
          <svg className="world" viewBox={`${bx} ${by} ${bw} ${bh}`} preserveAspectRatio="xMidYMid meet" role="group" aria-label="World map of destinations">
            <path d={land} className="world-land" />
            {places.filter((p) => !p.home).map((p) => {
              const [ax, ay] = places[0].at
              const [px, py] = p.at
              const lift = Math.hypot(px - ax, py - ay) * 0.3
              return (
                <path
                  key={p.id}
                  className={`world-route ${active.id === p.id ? 'is-on' : ''}`}
                  d={`M${x(ax)} ${y(ay)} Q${x((ax + px) / 2)} ${y((ay + py) / 2 + lift)} ${x(px)} ${y(py)}`}
                />
              )
            })}
            {places.map((p) => {
              const [dx, dy] = side[p.id]
              return (
                <a key={p.id} href={p.href} target="_blank" rel="noreferrer" className={`world-pin ${active.id === p.id ? 'is-on' : ''}`} aria-label={`${p.name}: ${p.note} Opens Instagram.`} onPointerEnter={() => setActive(p)} onFocus={() => setActive(p)}>
                  <g transform={`translate(${x(p.at[0])} ${y(p.at[1])}) scale(${unit})`}>
                    <circle r="2.6" className="world-hit" />
                    <circle r="1.1" className="world-pulse" />
                    <circle r={p.home ? 0.95 : 0.7} className="world-dot" />
                    {view === 'near' && (
                      <text x={dx * 1.7} y={dy * 1.5} textAnchor={dx > 0 ? 'start' : 'end'}>
                        {p.id === 'ae' ? 'UAE' : p.name}
                      </text>
                    )}
                  </g>
                </a>
              )
            })}
          </svg>
          <button type="button" className="chip mt-4" onClick={() => setView(view === 'near' ? 'world' : 'near')}>
            {views[view].label}
          </button>
        </div>

        <a key={active.id} href={active.href} target="_blank" rel="noreferrer" className="world-card group animate-fade">
          {active.image && !broken[active.id] ? (
            <img src={active.image} alt="" decoding="async" onError={() => setBroken((b) => ({ ...b, [active.id]: true }))} />
          ) : (
            <span className="world-card-blank" aria-hidden="true">
              <span>{active.name}</span>
            </span>
          )}
          <span className="block p-5">
            <span className="block font-display text-3xl">{active.name}</span>
            <span className="font-serif mt-2 block text-sm leading-relaxed text-ivory/70">{active.note}</span>
            <span className="textlink mt-4 text-gold">View on Instagram</span>
          </span>
        </a>
      </div>

      <ul className="shell mt-8 flex flex-wrap justify-center gap-x-6 gap-y-1">
        {places.map((p) => (
          <li key={p.id}>
            <button type="button" className={`chip ${active.id === p.id ? 'is-active' : ''}`} aria-pressed={active.id === p.id} onClick={() => setActive(p)}>
              {p.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
