/** Cover images that open the original Reel on Instagram; no embeds are loaded. */
import { reels, reelsAsOf } from '../data/reels'
import { social } from '../data/content'
import { Eyebrow, Lines, Reveal } from '../components/Text'

export default function Reels({ limit = reels.length }) {
  return (
    <section id="reels" className="py-20 text-ivory md:py-32" aria-label="Instagram Reels">
      <div className="shell text-center">
        <Eyebrow className="mb-5 text-gold">On Instagram</Eyebrow>
        <Lines lines={[<>Reels people <em>keep replaying.</em></>]} className="font-display text-[clamp(2.3rem,5vw,4.8rem)] leading-[1.05]" />
      </div>

      <ul className="reel-grid shell mt-12">
        {reels.slice(0, limit).map((r, i) => (
          <Reveal as="li" key={r.id} delay={(i % 4) * 70}>
            <a href={r.href} target="_blank" rel="noreferrer" className="reel-card group" data-cursor="Watch">
              <img src={r.cover} alt="" loading="lazy" decoding="async" />
              <span className="reel-card-play" aria-hidden="true" />
              <span className="reel-card-text">
                <span className="font-sans [font-size-adjust:0.43] text-xl leading-tight md:text-2xl">{r.title}</span>
                <span className="eyebrow mt-2 block text-ivory/70">{r.kind}</span>
                <span className="mt-1 block text-xs text-ivory/70">{r.views} views · {r.likes} likes</span>
              </span>
              <span className="sr-only">(opens Instagram)</span>
            </a>
          </Reveal>
        ))}
      </ul>

      <div className="shell mt-10 flex flex-col items-center gap-3 text-center">
        <a href={social.instagram} target="_blank" rel="noreferrer" className="textlink">Follow @airaa_creations</a>
        <p className="text-xs text-ivory/45">Views and likes as shown on Instagram, {reelsAsOf}.</p>
      </div>
    </section>
  )
}
