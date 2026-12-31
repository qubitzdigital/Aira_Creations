/** All copy, contact details and prices come from the previous airaacreations.com. */
import { drivePick, films, photos } from './media'

export const contact = {
  email: 'airaafilms@gmail.com',
  phoneDisplay: '+94 77 112 7861',
  phoneHref: 'tel:+94771127861',
  whatsapp: '94771127861',
  address: ['71, Thiruganansampanthar Street', 'Trincomalee, Sri Lanka'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=71+Thiruganansampanthar+Street+Trincomalee',
  // the studio's own profiles; YouTube is the channel linked from its film descriptions
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/airaa_creations/' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100068121737265' },
    { label: 'YouTube', href: 'https://www.youtube.com/@airaacreations4279' },
  ],
}

export const social = Object.fromEntries(contact.socials.map((s) => [s.label.toLowerCase(), s.href]))

export const whatsappLink = (text = 'Hello AIRAA, I would like to enquire about a shoot.') =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`

export const nav = [
  { to: '/stories', label: 'Couple Stories', image: photos.gajanTwo },
  { to: '/portfolio', label: 'Photography', image: photos.forehead },
  { to: '/films', label: 'Films', image: photos.mirrorProposal },
  { to: '/about-us', label: 'About', image: photos.temple },
  { to: '/services', label: 'Services', image: photos.veena },
  { to: '/price-list', label: 'Packages', image: photos.veilStairs },
  { to: '/contact-us', label: 'Contact', image: photos.goldenTide },
]

const FILMS = 'https://res.cloudinary.com/md61vjr6/video/upload'

/* the studio's two crafts; `groups` gathers everything else it offers beneath them */
export const services = [
  {
    id: 'photography',
    title: 'Wedding Photography',
    short: 'Full-day coverage, framed with care.',
    text: 'Photography designed to capture the moments that matter most — authentically, artistically and timelessly. Whether it is a quiet glance or a grand celebration, every frame is made with care and a deep understanding of your vision.',
    groups: [
      ['The wedding day', ['Wedding day', 'Reception', 'Edited photographs']],
      ['Before the vows', ['Pre-shoot sessions', 'Couple portraits', 'Destination shoots']],
      ['Traditions & ceremonies', ['Mehendi · Ponnurukku · Nalanku', 'Paal Vaiththal', 'Puberty ceremony', 'Engagement']],
      ['Albums & prints', ['Wedding albums', 'Custom albums', 'Premium prints', 'Concept & styling']],
    ],
    image: drivePick.jewels,
  },
  {
    id: 'cinematography',
    title: 'Cinematic Films',
    short: 'A story worth watching again.',
    text: 'Each film is carefully directed, edited and crafted to reflect your journey with depth and emotion — from love stories to wedding films and high-energy event highlights.',
    groups: [
      ['The films', ['Feature-length wedding film', 'Highlight film', 'Candid videography']],
      ['Before the vows', ['Love story films', 'Pre-shoot films']],
      ['Sound & sky', ['Professional audio recording', 'Drone footage']],
      ['To share', ['Reels', 'Teasers', 'Event highlights']],
    ],
    image: { src: `${FILMS}/so_66,f_jpg,q_auto,c_limit,w_1600/v1798606443/airaa/couples/branavan-umeshika/films/wedding.jpg`, w: 1920, h: 1080, alt: 'A frame from Branavan and Umeshika’s wedding film: the groom lifting his bride outside the temple' },
  },
]

export const categories = ['All', 'Weddings', 'Portraits', 'Love Stories', 'Ceremonies', 'Details', 'Destinations']

const work = (photo, category, title) => ({ photo, category, title })

const hang = [
  work(drivePick.single, 'Weddings', 'A single flower'),
  work(drivePick.rite, 'Ceremonies', 'The sacred rite'),
  work(drivePick.garden, 'Weddings', 'Mathukaran & Breena'),
  work(drivePick.kiss, 'Love Stories', 'A kiss on the forehead'),
  work(drivePick.jewels, 'Portraits', 'The bride, adorned'),
  work(photos.goldenTide, 'Love Stories', 'Golden tide'),
  work(drivePick.bouquet, 'Portraits', 'Bride with her bouquet'),
  work(drivePick.anklet, 'Details', 'Anklet and water'),
  work(photos.mirrorProposal, 'Love Stories', 'Where forever began'),
  work(drivePick.groom, 'Portraits', 'The groom'),
  work(drivePick.petals, 'Love Stories', 'A shower of laughter'),
  work(photos.veena, 'Portraits', 'Veena, in the archway'),
  work(drivePick.lawn, 'Weddings', 'Branavan & Umeshika'),
  work(drivePick.hands, 'Details', 'Hand in hand'),
  work(photos.petalsAbove, 'Love Stories', 'Petals'),
  work(drivePick.veil, 'Weddings', 'The veil on the stairs'),
  work(drivePick.duet, 'Ceremonies', 'Strings between them'),
  work(drivePick.roses, 'Love Stories', 'Red roses'),
  work(drivePick.groomsmen, 'Weddings', 'The groom’s party'),
  work(photos.singapore, 'Destinations', 'Singapore'),
  work(drivePick.shore, 'Love Stories', 'By the turquoise water'),
  work(photos.promise, 'Weddings', 'The promise of forever'),
  work(photos.veenaHands, 'Details', 'Strings and henna'),
  work(drivePick.lift, 'Love Stories', 'Lifted by the sea'),
  work(photos.batuCaves, 'Destinations', 'Batu Caves'),
  work(drivePick.lotus, 'Portraits', 'Lotus between them'),
  work(drivePick.bride, 'Weddings', 'Red and gold'),
  work(photos.ceremony, 'Ceremonies', 'Surrounded by family'),
  work(photos.forehead, 'Weddings', 'Forehead to forehead'),
  work(photos.snowRide, 'Destinations', 'Above the snow line'),
  work(drivePick.dance, 'Love Stories', 'A turn under the tree'),
  work(drivePick.walk, 'Love Stories', 'The green walk'),
  work(photos.waterfall, 'Destinations', 'Beside the falls'),
  work(photos.shorelineWalk, 'Love Stories', 'Footprints'),
  work(drivePick.steps, 'Love Stories', 'Down the steps'),
  work(photos.mountainDusk, 'Destinations', 'Mountain light'),
]

/* The hang opens on these two; every other photograph keeps its place. */
const opening = ['The sacred rite', 'Red roses'].map((title) => hang.find((w) => w.title === title))
export const portfolio = [...opening, ...hang.filter((w) => !opening.includes(w))]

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

/* ---------- Packages (prices in USD, as published) ---------- */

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
        summary: 'The wedding day in photographs and film, with a pre-shoot and an album.',
        highlights: ['2 photographers and 2 videographers, 8–9 hours', '400–800 edited pictures', '1–1.5 hour film and 2–3 minute highlights', '14×22 in album and a pre-shoot'],
        blocks: [
          { title: 'Wedding day', items: weddingDay },
          { title: 'Wedding pre-shoot', items: preShoot },
          { title: 'Album', items: ['14×22 in album (30 sheets)'] },
        ],
      },
      {
        name: 'Premium Wedding',
        price: '$3,000',
        summary: 'Adds drone, candid videography and reels, with two pre-shoots and two pre-events.',
        highlights: ['Full wedding-day photo and film coverage', 'Drone, candid videography and 3 reels', '2 pre-shoot sessions and 2 pre-events', '16×24 in album'],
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
        summary: 'The wedding and the reception, each covered and given its own album.',
        highlights: ['Wedding day with drone and candid videography', 'Reception coverage, 5–6 hours', '2 pre-shoot sessions and 2 pre-events', 'Two 16×24 in albums'],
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
