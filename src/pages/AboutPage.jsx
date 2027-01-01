import { photos } from '../data/media'
import PageHero from '../components/PageHero'
import { Frame } from '../components/Media'
import { ScrollWords } from '../components/Text'
import { Approach } from '../sections/Identity'
import WorldMap from '../sections/WorldMap'
import Founder from '../sections/Founder'
import Testimonials from '../sections/Testimonials'
import { EnquireCta } from '../sections/Contact'

export default function AboutPage() {
  return (
    <>
      <PageHero photo={photos.mountainDusk} eyebrow="The studio" lines={['Creators of', <em key="e">timeless stories.</em>]} />

      <section className="py-24 md:py-40">
        <div className="shell">
          <ScrollWords
            className="max-w-[24ch] font-serif text-[clamp(1.9rem,4.4vw,4rem)] leading-[1.15]"
            text="At AIRAA, photography is more than taking pictures; it is about capturing the soul of a moment. We are a creative studio driven by emotion, detail and storytelling."
          />
          <div className="mt-20 grid grid-cols-12 items-end gap-4 md:gap-8">
            <div className="col-span-12 md:col-span-6">
              <Frame photo={photos.petalsAbove} parallax={0.06} sizes="(min-width: 768px) 40vw, 58vw" />
            </div>
            <div className="col-span-5 md:col-span-2">
              <Frame photo={photos.lotus} sizes="(min-width: 768px) 25vw, 42vw" />
            </div>
            <div className="col-span-6 col-start-7 md:col-span-3 md:col-start-10 md:mb-32">
              <Frame photo={photos.veena} sizes="(min-width: 768px) 32vw, 80vw" />
            </div>
          </div>
        </div>
      </section>

      <Founder />
      <Approach />
      <div className="bg-ink">
        <WorldMap />
      </div>
      <Testimonials />
      <EnquireCta />
    </>
  )
}
