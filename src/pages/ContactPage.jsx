import { photos } from '../data/media'
import PageHero from '../components/PageHero'
import { ContactBody } from '../sections/Contact'

export default function ContactPage() {
  return (
    <>
      <PageHero
        photo={photos.waterfall}
        eyebrow="Enquire"
        lines={['Let’s make it', <em key="e">unforgettable.</em>]}
        intro="Ready to plan your shoot, curious about our services, or just want to say hello — the AIRAA team is here for you."
      />
      <ContactBody heading="Reach us" />
    </>
  )
}
