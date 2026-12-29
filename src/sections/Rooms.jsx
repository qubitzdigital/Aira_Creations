/**
 * The services as editorial spreads. Each photograph keeps its own proportions;
 * the layout is built around it.
 */
import { Link } from 'react-router-dom'
import { services } from '../data/content'
import { Frame } from '../components/Media'
import { Lines, Reveal } from '../components/Text'

/* wider photographs get a wider column */
const span = (photo) => (photo.w > photo.h ? 'lg:col-span-7' : 'lg:col-span-5')

const lean = (e) => {
  if (e.pointerType !== 'mouse') return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--tx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
  e.currentTarget.style.setProperty('--ty', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
}
const rest = (e) => {
  e.currentTarget.style.setProperty('--tx', 0)
  e.currentTarget.style.setProperty('--ty', 0)
}

export default function Rooms() {
  return (
    <div id="services" className="bg-ink text-ivory">
      <nav aria-label="Services" className="shell flex flex-wrap justify-center gap-x-9 gap-y-2 border-b border-white/15 py-6">
        {services.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="link font-display text-lg italic text-ivory/70 hover:text-gold md:text-xl">{s.title}</a>
        ))}
      </nav>

      {services.map((s, i) => {
        const flip = i % 2 === 1
        const wide = s.image.w > s.image.h
        return (
          <article key={s.id} id={s.id} className="spread">
            <span className="spread-numeral" style={flip ? { left: 'var(--gutter)' } : { right: 'var(--gutter)' }} aria-hidden="true">0{i + 1}</span>
            <div className="shell grid items-center gap-y-12 lg:grid-cols-12 lg:gap-x-16">
              <div className={`spread-art ${span(s.image)} ${flip ? 'lg:order-2' : ''}`} onPointerMove={lean} onPointerLeave={rest}>
                <div className="spread-main" style={wide ? undefined : { maxWidth: `calc(82svh * ${s.image.w / s.image.h})` }}>
                  <Frame photo={s.image} sizes="(min-width: 1024px) 55vw, 92vw" />
                </div>
                <div className={`spread-second ${flip ? 'left-0' : 'right-0'} ${s.second.w > s.second.h ? 'w-[52%]' : 'w-[34%]'}`}>
                  <Frame photo={s.second} sizes="(min-width: 1024px) 24vw, 44vw" />
                </div>
              </div>

              <div className={wide ? 'lg:col-span-5' : 'lg:col-span-7'}>
                <div className="max-w-xl lg:mx-auto">
                  <Lines as="h2" lines={[s.title]} className="font-display text-[clamp(2.3rem,4.6vw,4.6rem)] leading-[1.04]" />
                  <Reveal as="p" className="mt-4 font-display text-2xl italic text-gold">{s.short}</Reveal>
                  <Reveal as="p" delay={80} className="mt-5 leading-relaxed text-ivory/70">{s.text}</Reveal>
                  <Reveal as="ul" delay={160} className="mt-8 grid border-t border-white/15 sm:grid-cols-2 sm:gap-x-8">
                    {s.includes.map((item) => <li key={item} className="spread-item">{item}</li>)}
                  </Reveal>
                  <div className="mt-8 flex flex-wrap gap-x-9 gap-y-4">
                    <Link to="/price-list" className="textlink">See investment</Link>
                    {s.id === 'cinematography' && <Link to="/portfolio#films" className="textlink">Watch the films</Link>}
                  </div>
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
