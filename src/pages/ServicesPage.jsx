import { photos } from '../data/media'
import PageHero from '../components/PageHero'
import Passage from '../sections/Passage'
import { EnquireCta } from '../sections/Contact'

export default function ServicesPage() {
  return (
    <>
      <PageHero
        photo={photos.pigeons}
        eyebrow="Services"
        lines={['Made for', <em key="e">your story.</em>]}
        intro="Cinematic couple shoots, elegant event coverage and custom visual storytelling — each crafted around your story, your emotions and your style."
      />
      <Passage />
      <EnquireCta />
    </>
  )
}
