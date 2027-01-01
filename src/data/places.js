/**
 * Countries AIRAA has worked in, each verified on the studio's own Instagram
 * (a country Story Highlight, or a captioned post). `href` is a specific post or
 * Reel where one is captioned with that country, otherwise the profile.
 * Indonesia appears in the bio only, with no highlight or post, so it is left out.
 */
import { photos } from './media'
import { social } from './content'

const reelCover = (id, v) => `https://res.cloudinary.com/md61vjr6/image/upload/f_auto,q_auto,c_limit,w_480/v${v}/airaa/reels/${id}`
// scenery, not the studio's own work: CC0 photographs from Wikimedia Commons (originally Unsplash)
const scenery = (name, v, gravity) => `https://res.cloudinary.com/md61vjr6/image/upload/f_auto,q_auto,c_fill,ar_4:3,g_${gravity},w_800/v${v}/airaa/destinations/${name}`
const post = (path) => `https://www.instagram.com/${path}/`

export const places = [
  { id: 'lk', name: 'Sri Lanka', at: [80.7, 7.9], home: true, note: 'Home. Our studio is in Trincomalee.', image: photos.nithushan.src, href: social.instagram },
  { id: 'in', name: 'India', at: [78.2, 11.8], note: 'Tarun & Arthika’s pre-wedding shoot in Yercaud.', image: reelCover('DR98x82kkD1', 1798604745), href: post('reel/DR98x82kkD1') },
  { id: 'sg', name: 'Singapore', at: [103.8, 1.35], note: 'Karthik & Sahana, pre-wedding.', image: reelCover('DhVpmFwn1zq', 1798604743), href: post('p/DhVpmFwn1zq') },
  { id: 'th', name: 'Thailand', at: [100.5, 13.75], note: 'Paran & Nivetha’s destination wedding.', image: reelCover('DI_TwXxy9m1', 1798604744), href: post('reel/DI_TwXxy9m1') },
  { id: 'my', name: 'Malaysia', at: [101.7, 3.2], note: 'Destination sessions, among them Batu Caves.', image: photos.batuCaves.src, href: social.instagram },
  { id: 'mv', name: 'Maldives', at: [73.5, 4.2], note: 'Destination shoots, saved in our Maldives highlight.', image: scenery('maldives', 1798696688, 'west'), href: social.instagram },
  { id: 'ae', name: 'United Arab Emirates', at: [55.3, 25.2], note: 'Destination shoots, saved in our Dubai highlight.', image: scenery('dubai', 1798696690, 'center'), href: social.instagram },
]
