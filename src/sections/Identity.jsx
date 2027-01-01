import { Eyebrow, Lines, Reveal } from '../components/Text'

const principles = [
  ['Emotion', 'A quiet glance between two people in love, or the vibrant energy of a celebration — the feeling comes first.'],
  ['Detail', 'Every frame is made with care: the henna, the veil, the hands, the light falling across a courtyard.'],
  ['Story', 'Real-life memories shaped into timeless visual narratives, artistically brought to life frame by frame.'],
]

export function Approach() {
  return (
    <section className="py-24 md:py-40">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-3">
          <Eyebrow className="mb-6 text-gold-deep">Our approach</Eyebrow>
          <Lines lines={['More than a studio —', <em key="e">where stories come to life.</em>]} className="font-display text-[clamp(2.1rem,4vw,3.8rem)] leading-[1.08]" />
          <ol className="mt-14 border-t border-ink/15">
            {principles.map(([title, text], i) => (
              <Reveal as="li" key={title} delay={i * 80} className="grid gap-2 border-b border-ink/15 py-8 sm:grid-cols-[9rem_1fr]">
                <h3 className="font-display text-3xl">{title}</h3>
                <p className="font-serif leading-relaxed text-ink/70">{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
