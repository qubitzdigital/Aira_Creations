# AIRAA Creation – React + Tailwind CSS Website

A complete React rebuild of the AIRAA Creation WordPress website.

## Tech Stack
- **React 18** – UI library
- **React Router v6** – client-side routing
- **Tailwind CSS v3** – utility-first styling
- **Vite** – build tool & dev server

## Pages
- `/` – Home (hero slider, about, services, gallery, testimonials, contact form)
- `/about-us` – About Us (story, stats, team, testimonials)
- `/price-list` – Price List (packages, video package, contact form)
- `/services` – Services (alternating layout for each service)
- `/contact-us` – Contact Us (info, image, contact form)

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```
Open http://localhost:5173

### 3. Build for production
```bash
npm run build
```
Output is in the `dist/` folder.

### 4. Preview production build
```bash
npm run preview
```

## Project Structure
```
airaa/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── ContactForm.jsx
    │   ├── PageHero.jsx
    │   └── ScrollToTop.jsx
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Services.jsx
        ├── PriceList.jsx
        └── Contact.jsx
```

## Customisation
- **Colors**: Edit `tailwind.config.js` → `theme.extend.colors`
- **Fonts**: Edit `tailwind.config.js` → `theme.extend.fontFamily` and `index.html` Google Fonts link
- **Content**: Edit individual page files in `src/pages/`
- **Images**: Replace image URLs in each page file with your own hosted images

## Notes
- All images are loaded directly from the original WordPress site URLs.
  For production, host your own images and update the URLs.
- The contact form is frontend-only. Connect to a backend (EmailJS, Formspree, etc.) for actual email delivery.
