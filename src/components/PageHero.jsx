import { useParallax } from '../lib/hooks'
import { Photo } from './Media'
import { Lines } from './Text'

export default function PageHero({ photo, eyebrow, lines, intro, position = 'center', align = 'left' }) {
  const move = useParallax(-0.18)
  return (
    <section className="page-hero">
      <div className="absolute inset-0 overflow-hidden">
        <div ref={move} className="absolute inset-0">
          <Photo photo={photo} priority sizes="100vw" className="hero-zoom h-full w-full object-cover" style={{ objectPosition: position }} />
        </div>
      </div>
      <div className="hero-shade" />
      <div className={`shell relative pb-12 md:pb-20 ${align === 'right' ? 'lg:flex lg:flex-col lg:items-end lg:text-right' : ''}`}>
        <p className="eyebrow hero-fade mb-5 text-ivory/80">{eyebrow}</p>
        <Lines as="h1" instant lines={lines} delay={200} className="font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.95]" />
        {intro && <p className="font-serif hero-fade mt-6 max-w-lg leading-relaxed text-ivory/80">{intro}</p>}
      </div>
    </section>
  )
}
