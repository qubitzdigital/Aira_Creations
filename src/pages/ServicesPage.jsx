import { photos } from '../data/media'
import PageHero from '../components/PageHero'
import Rooms from '../sections/Rooms'
import Films from '../sections/Films'
import { ContactBody } from '../sections/Contact'

export default function ServicesPage() {
  return (
    <>
      <PageHero
        photo={photos.pigeons}
        eyebrow="Services"
        lines={['Made for', <em key="e">your story.</em>]}
        intro="Cinematic couple shoots, elegant event coverage and custom visual storytelling — each crafted around your story, your emotions and your style."
      />
      <Rooms />
      <Films />
      <ContactBody />
    </>
  )
}
