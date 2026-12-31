/**
 * AIRAA's most-viewed Instagram Reels. Views and likes are the public figures read
 * from Instagram on `asOf`; refresh them together if the list is updated.
 * Covers are copies of each Reel's own cover, hosted on AIRAA's Cloudinary.
 */
export const reelsAsOf = 'December 2026'

const reel = (id, v, title, kind, views, likes) => ({
  id,
  title,
  kind,
  views,
  likes,
  href: `https://www.instagram.com/reel/${id}/`,
  cover: `https://res.cloudinary.com/md61vjr6/image/upload/f_auto,q_auto,c_limit,w_600/v${v}/airaa/reels/${id}`,
})

export const reels = [
  reel('DThc4XDEjqQ', 1798604730, 'Pongal portrait', 'Portrait', '973K', '24K'),
  reel('DPBh11-EnvM', 1798604731, 'Studio portrait', 'Portrait', '710K', '15K'),
  reel('Dd_iIP7zfpX', 1798604733, 'Nithushan & Keandira', 'Couple film', '110K', '496'),
  reel('DZPCD5MzNaP', 1798604733, 'Post-wedding film', 'Cinematic', '100K', '5.4K'),
  reel('DcgxXwSTAyK', 1798604734, 'Gajalakshan & Thilushika', 'Couple film', '20.9K', '866'),
  reel('DQO73aciDhM', 1798604735, 'Bridal look', 'Bridal', '14.9K', '378'),
  reel('DPYwqqYj5hG', 1798604736, 'Divarshan & Ashvini', 'Wedding highlights', '14.5K', '612'),
  reel('DQMWy6SkoUU', 1798604737, 'A shoot in Colombo', 'Bridal', '14.4K', '432'),
  reel('DakQPYsz-mf', 1798604738, 'Rishi & Sinthuri', 'Pre-wedding', '14K', '720'),
  reel('DZ8MRZzT34m', 1798604738, 'Sutharman & Vishnuka', 'Pre-shoot', '13.5K', '563'),
  reel('DQj7qTHkrSE', 1798604739, 'Rishi & Sinthuri', 'Engagement', '10.8K', '561'),
  reel('DOggjR3Egxv', 1798604740, 'Veena at Kandalama', 'Cinematic', '10.3K', '421'),
]
