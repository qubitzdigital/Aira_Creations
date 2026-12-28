/** All copy, contact details and prices come from the previous airaacreations.com. */
import { films, photos } from './media'

export const contact = {
  email: 'airaafilms@gmail.com',
  phoneDisplay: '+94 77 112 7861',
  phoneHref: 'tel:+94771127861',
  whatsapp: '94771127861',
  address: ['71, Thiruganansampanthar Street', 'Trincomalee, Sri Lanka'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=71+Thiruganansampanthar+Street+Trincomalee',
  // Add verified profile URLs here ({ label, href }) and they appear in the footer and menu.
  socials: [],
}

export const whatsappLink = (text = 'Hello AIRAA, I would like to enquire about a shoot.') =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`

export const nav = [
  { to: '/portfolio', label: 'Portfolio', image: photos.forehead },
  { to: '/services', label: 'Services', image: photos.veena },
  { to: '/about-us', label: 'Studio', image: photos.temple },
  { to: '/price-list', label: 'Investment', image: photos.veilStairs },
  { to: '/contact-us', label: 'Enquire', image: photos.goldenTide },
]

export const services = [
  {
    id: 'photography',
    title: 'Wedding Photography',
    short: 'Full-day coverage, framed with care.',
    text: 'Photography designed to capture the moments that matter most — authentically, artistically and timelessly. Whether it is a quiet glance or a grand celebration, every frame is made with care and a deep understanding of your vision.',
    includes: ['Wedding day', 'Reception', 'Edited photographs', 'Wedding albums'],
    image: photos.gardenPortrait,
    second: photos.veilStairs,
  },
  {
    id: 'cinematography',
    title: 'Cinematic Films',
    short: 'A story worth watching again.',
    text: 'Each film is carefully directed, edited and crafted to reflect your journey with depth and emotion — from love stories to wedding films and high-energy event highlights.',
    includes: ['Feature-length wedding film', 'Highlight film', 'Reels', 'Candid videography'],
    image: photos.mirrorProposal,
    second: photos.petalsAbove,
  },
  {
    id: 'traditions',
    title: 'Traditions & Ceremonies',
    short: 'Ritual, family and heritage, preserved.',
    text: 'Puberty ceremonies, mehendi, haldi, engagements and receptions — every detail and ritual covered with cultural sensitivity and artistic flair.',
    includes: ['Mehendi', 'Ponnurukku', 'Nalanku', 'Paal Vaiththal', 'Puberty ceremony', 'Engagement'],
    image: photos.ceremony,
    second: photos.veenaHands,
  },
  {
    id: 'couples',
    title: 'Pre-Wedding & Portraits',
    short: 'The chemistry, before the ceremony.',
    text: 'Dedicated sessions focused on the two of you. We create a comfortable space for natural expressions and intimate moments, on the shore, in the hills or far from home.',
    includes: ['Pre-shoot sessions', 'Couple portraits', 'Destination shoots'],
    image: photos.goldenTide,
    second: photos.hillEmbrace,
  },
  {
    id: 'extras',
    title: 'Albums, Aerials & More',
    short: 'Ways to relive and share.',
    text: 'Custom-designed photo albums and premium prints, drone footage and social-ready teasers. Need help planning the concept or styling your shoot? Our creative team will guide you.',
    includes: ['Custom albums', 'Premium prints', 'Drone footage', 'Teasers', 'Concept & styling'],
    image: photos.waterfall,
    second: photos.hands,
  },
]

export const categories = ['All', 'Weddings', 'Love Stories', 'Destinations', 'Heritage']

const work = (photo, category, title) => ({ photo, category, title })

export const portfolio = [
  work(photos.forehead, 'Weddings', 'Forehead to forehead'),
  work(photos.goldenTide, 'Love Stories', 'Golden tide'),
  work(photos.mirrorProposal, 'Love Stories', 'Where forever began'),
  work(photos.veilStairs, 'Weddings', 'The long veil'),
  work(photos.nithushan, 'Love Stories', 'Nithushan & Keandira'),
  work(photos.veena, 'Heritage', 'Veena, in the archway'),
  work(photos.shorelineWalk, 'Love Stories', 'Footprints'),
  work(photos.snowRide, 'Destinations', 'Above the snow line'),
  work(photos.petalsAbove, 'Love Stories', 'Petals'),
  work(photos.singapore, 'Destinations', 'Singapore'),
  work(photos.gajanTwo, 'Love Stories', 'Gajan & Thilakshika'),
  work(photos.waterfall, 'Destinations', 'Beside the falls'),
  work(photos.ceremony, 'Heritage', 'Surrounded by family'),
  work(photos.promise, 'Weddings', 'The promise of forever'),
  work(photos.batuCaves, 'Destinations', 'Batu Caves'),
  work(photos.lotus, 'Love Stories', 'Lotus'),
  work(photos.balconyGlance, 'Love Stories', 'From the balcony'),
  work(photos.gardenPortrait, 'Weddings', 'In the garden'),
  work(photos.heldClose, 'Love Stories', 'Held close'),
  work(photos.temple, 'Heritage', 'Temple sky'),
  work(photos.facingSea, 'Love Stories', 'The surprise'),
  work(photos.mountainDusk, 'Destinations', 'Mountain light'),
  work(photos.veenaHands, 'Heritage', 'Strings and henna'),
  work(photos.gajanOne, 'Love Stories', 'Gajan & Thilakshika'),
  work(photos.hillEmbrace, 'Destinations', 'Hill country'),
  work(photos.runningSurf, 'Love Stories', 'Into the surf'),
  work(photos.pigeons, 'Destinations', 'Temple steps'),
  work(photos.petalsLaughing, 'Love Stories', 'Laughter'),
  work(photos.lakeside, 'Love Stories', 'Under the branches'),
  work(photos.twirl, 'Love Stories', 'Twirl'),
  work(photos.whiteWall, 'Love Stories', 'White wall'),
  work(photos.hillGreen, 'Destinations', 'Green hills'),
]

export const testimonials = [
  {
    name: 'Divarshan',
    place: 'Trincomalee',
    quote: 'We can’t stop watching our wedding film. AIRAA truly captured every emotion, every little glance, every laugh and tear. It felt like reliving the day all over again.',
  },
  {
    name: 'Karthik',
    place: 'Colombo',
    quote: 'From the very first meeting, AIRAA made us feel like our story mattered. Their team was professional, warm and incredibly creative. A beautifully crafted film.',
  },
  {
    name: 'Mathusha',
    place: 'United Kingdom',
    quote: 'Our pre-wedding shoot was pure magic, and the wedding coverage was even better. AIRAA blended creative direction with genuine emotion in every frame.',
  },
]

/* ---------- Investment (prices in USD, as published) ---------- */

const preShoot = ['1 Photographer (2–3 hours)', '1 Videographer', '30–60 edited pictures', '1 Reel (30–45 sec)', '2–3 minute edited video']
const weddingDay = ['2 Photographers (8–9 hours)', '2 Videographers (8–9 hours)', '400–800 edited pictures', '1–1.5 hour edited video', '2–3 minute highlights']
const preEventsIncluded = ['1 Photographer (2 hours)', '1 Videographer (2 hours)']

export const packageGroups = [
  {
    id: 'sessions',
    label: 'Sessions',
    packages: [
      {
        name: 'Pre-Shoot Session',
        price: '$400',
        blocks: [
          { items: preShoot },
          { title: 'Additional services', items: ['Drone — $100', 'Additional reels — $25 per reel'] },
        ],
      },
      {
        name: 'Standard',
        price: '$1,100',
        blocks: [{ items: ['1 Photographer (3–4 hours)', '1 Videographer (3–4 hours)', '150–200 edited pictures', '1–1.5 hour edited video', '2–3 minute highlights', 'Wedding album 12×18 in (30 sheets)'] }],
      },
      {
        name: 'Premium',
        price: '$1,700',
        blocks: [{ items: ['2 Photographers (3–4 hours)', '2 Videographers (3–4 hours)', '200–300 edited pictures', '30–40 minute edited video', '2–3 minute highlights', 'Drone · candid videography', 'Wedding album 14×22 in (30 sheets)'] }],
      },
    ],
  },
  {
    id: 'weddings',
    label: 'Weddings',
    packages: [
      {
        name: 'Standard Wedding',
        price: '$2,000',
        blocks: [
          { title: 'Wedding day', items: weddingDay },
          { title: 'Wedding pre-shoot', items: preShoot },
          { title: 'Album', items: ['14×22 in album (30 sheets)'] },
        ],
      },
      {
        name: 'Premium Wedding',
        price: '$3,000',
        blocks: [
          { title: 'Wedding day', items: [...weddingDay, 'Drone · candid videography · 3 reels'] },
          { title: 'Pre-shoot (2 sessions)', items: preShoot },
          { title: 'Pre-events (2 events)', items: preEventsIncluded },
          { title: 'Album', items: ['16×24 in album (30 sheets)'] },
        ],
      },
      {
        name: 'Premium Wedding & Reception',
        price: '$4,500',
        blocks: [
          { title: 'Wedding day', items: [...weddingDay, 'Drone · candid videography'] },
          { title: 'Reception', items: ['2 Photographers (5–6 hours)', '2 Videographers (5–6 hours)', '200–300 edited pictures', '30–40 minute edited video', '1–2 minute highlights'] },
          { title: 'Pre-shoot (2 sessions)', items: preShoot },
          { title: 'Pre-events (2 events)', items: preEventsIncluded },
          { title: 'Albums', items: ['Wedding — 16×24 in (30 sheets)', 'Reception — 16×24 in (30 sheets)'] },
        ],
      },
    ],
  },
]

export const videoPackage = {
  name: 'Wedding Video Package',
  price: '$2,500',
  text: 'A cinematic wedding film that captures every emotion of your day — from preparation to celebration — in a beautifully edited, timeless film.',
  items: ['11 hours of videography coverage', 'Cinematic wedding film', 'Highlight reel for social media', 'Professional audio recording'],
}

/* The images illustrate the chapters; swap in photographs of each ceremony when available. */
const still = (media, second, w, h, alt) => ({ src: media.poster(w > h ? 1280 : 720, second), w, h, alt })

export const preEvents = [
  { name: 'Mehendi', hours: '2 hours', image: still(films.mehendi, 4, 9, 16, 'A woman in yellow with flower jewellery during her mehendi reel') },
  { name: 'Ponnurukku', hours: '2 hours', image: still(films.ceremony, 1, 16, 9, 'A gold ornament resting on leaves by lamplight') },
  { name: 'Nalanku', hours: '2 hours', image: still(films.ceremony, 14, 16, 9, 'A bride with folded hands receiving a blessing') },
  { name: 'Paal Vaiththal', hours: '2 hours', image: still(films.ceremony, 4, 16, 9, 'A bride in red and gold seated as family adorn her') },
  { name: 'Bride-to-be / Groom-to-be', hours: '1 hour', image: photos.veilStairs },
]
