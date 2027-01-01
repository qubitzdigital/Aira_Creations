/** The same story without 3D or scroll choreography: for reduced motion and older devices. */
import { Link } from 'react-router-dom'
import { photos } from '../data/media'
import { Photo } from '../components/Media'
import Exhibition from './Exhibition'
import Stories from './Stories'
import Reels from './Reels'
import WorldMap from './WorldMap'
import Passage from './Passage'
import Collections from './Collections'
import Founder from './Founder'
import { Approach } from './Identity'
import Testimonials from './Testimonials'
import { ContactBody, Finale } from './Contact'

export default function StillHome() {
  return (
    <>
      <section className="page-hero !h-[100svh] items-center text-center">
        <Photo photo={photos.shorelineWalk} priority className="absolute inset-0 h-full w-full object-cover" />
        <div className="hero-shade" />
        <div className="shell relative pb-16">
          <p className="eyebrow mb-6 text-gold">AIRAA Creations · Trincomalee</p>
          <h1 className="font-display text-[clamp(3.8rem,10vw,10rem)] leading-[0.9]">
            Feel every <br />
            <em>moment.</em>
          </h1>
          <Link to="/portfolio" className="btn mt-10">View the portfolio</Link>
        </div>
      </section>
      <div className="bg-ink">
        <Stories limit={6} />
        <WorldMap />
      </div>
      {/* <Exhibition /> */}
      <div className="bg-ink">
        <Reels limit={8} />
      </div>
      {/* <Passage /> */}
      <Collections />
      <Founder />
      <Approach />
      <Testimonials />
      <Finale />
      <ContactBody />
    </>
  )
}
