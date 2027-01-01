# AIRAA Creations — website

React 18 · React Router 6 · Tailwind CSS 3 · Vite 5 · Three.js (React Three Fiber). Frontend only.

```bash
npm install
npm run dev
npm run build
```

## Where things live

| Path | Contents |
| --- | --- |
| `src/data/content.js` | Contact details, services, portfolio order, testimonials, prices |
| `src/data/media.js` | Every photograph and film, with alt text |
| `src/sections/` | Page sections (3D walk-through, exhibition, films, …) |
| `src/lib/composition.js` | Where each photograph sits in the 3D opening |
| `src/components/Scene.jsx` | The WebGL world behind the home page |
| `src/components/` | Header, lightbox, film player, form, reveal helpers |
| `public/media/` | Web-ready crops selected from the AIRAA Google Drive |

Routes: `/`, `/stories`, `/stories/:couple`, `/portfolio`, `/films`, `/services`, `/about-us`, `/price-list`, `/contact-us`.

## Media

Films and older photographs are served from Cloudinary with automatic format, quality and size.

The newer Google Drive selections are served from `public/media/` until they are uploaded:

1. Copy `.env.example` to `.env.local` and add your Cloudinary credentials.
2. `npm run media:upload -- --dry-run`, then `npm run media:upload` (uploads to `airaa/hero`, `airaa/portfolio`, `airaa/services`).
3. Set `VITE_CLOUDINARY_DRIVE_CLOUD` to the cloud name and rebuild (also set it on your host).

## Social links

Profiles are in `contact.socials` in `src/data/content.js`. Couples are in `src/data/couples.js`, Reels in `src/data/reels.js`, destinations in `src/data/places.js`.
