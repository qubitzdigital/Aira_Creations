import { useState } from 'react'
import { packageGroups, videoPackage, whatsappLink } from '../data/content'
import { photos } from '../data/media'
import PageHero from '../components/PageHero'
import { Frame } from '../components/Media'
import { Lines, Reveal } from '../components/Text'
import { ContactBody } from '../sections/Contact'
import Ceremonies from '../sections/Ceremonies'

const enquire = (name) => whatsappLink(`Hello AIRAA, I would like to enquire about the ${name} package.`)

const lean = (e) => {
  if (e.pointerType !== 'mouse') return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--tx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
  e.currentTarget.style.setProperty('--ty', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
}
const settle = (e) => {
  e.currentTarget.style.setProperty('--tx', 0)
  e.currentTarget.style.setProperty('--ty', 0)
}

export default function PricePage() {
  const [group, setGroup] = useState('weddings')
  const active = packageGroups.find((g) => g.id === group)

  return (
    <>
      <PageHero
        photo={photos.whiteWall}
        position="14% center"
        align="right"
        eyebrow="Investment"
        lines={['Honest value,', <em key="e">intentional work.</em>]}
        intro="Each shoot is tailored and each detail considered. Transparent pricing, with no hidden costs."
      />

      <section className="py-20 md:py-32">
        <div className="shell">
          <div className="relative mx-auto mb-14 grid w-72 grid-cols-2 border-b border-ink/15" role="group" aria-label="Package type">
            {packageGroups.map((g) => (
              <button key={g.id} type="button" onClick={() => setGroup(g.id)} aria-pressed={group === g.id} className={`eyebrow py-3 text-sm transition-opacity duration-500 ${group === g.id ? '' : 'opacity-50 hover:opacity-100'}`}>
                {g.label}
              </button>
            ))}
            <span aria-hidden="true" className="absolute -bottom-px left-0 h-0.5 w-1/2 bg-gold-deep transition-transform duration-700 ease-out" style={{ transform: `translateX(${packageGroups.findIndex((g) => g.id === group) * 100}%)` }} />
          </div>

          <div key={group} className="tiers">
            {active.packages.map((p, n) => (
              <article key={p.name} className="tier" style={{ animationDelay: `${n * 130}ms` }} onPointerMove={lean} onPointerLeave={settle}>
                <h2 className="font-display text-[clamp(1.7rem,2.4vw,2.2rem)] italic leading-tight">{p.name}</h2>
                <p className="tier-price">
                  {p.price}
                  <span className="eyebrow ml-3 text-ink/50">USD</span>
                </p>
                <div className="space-y-7">
                  {p.blocks.map((b, i) => (
                    <div key={b.title ?? i}>
                      {b.title && <h3 className="eyebrow mb-2 text-gold-deep">{b.title}</h3>}
                      <ul className="tier-list">
                        {b.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
                <a href={enquire(p.name)} target="_blank" rel="noreferrer" className="btn mt-10 self-end justify-self-stretch text-center" aria-label={`Enquire about ${p.name}`}>Enquire</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-ivory md:py-32">
        <div className="shell grid items-center gap-12 lg:grid-cols-2">
          <Frame photo={photos.mirrorProposal} sizes="(min-width: 1024px) 50vw, 95vw" />
          <div className="lg:pl-12">
            <p className="eyebrow mb-5 text-gold">Film only</p>
            <Lines lines={[videoPackage.name]} className="font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-tight" />
            <p className="mt-4 font-display text-5xl">{videoPackage.price}</p>
            <Reveal as="p" className="mt-6 max-w-md leading-relaxed text-ivory/70">{videoPackage.text}</Reveal>
            <ul className="mt-8 border-t border-white/15">
              {videoPackage.items.map((i) => <li key={i} className="border-b border-white/15 py-3 text-sm">{i}</li>)}
            </ul>
            <a href={enquire(videoPackage.name)} target="_blank" rel="noreferrer" className="btn mt-8 inline-block">Enquire</a>
          </div>
        </div>
      </section>

      <Ceremonies />

      <ContactBody />
    </>
  )
}
