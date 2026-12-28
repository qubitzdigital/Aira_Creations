import { Link } from 'react-router-dom'
import { logo } from '../data/media'
import { contact, nav, whatsappLink } from '../data/content'

export default function Footer() {
  return (
    <footer className="relative z-20 bg-ink text-ivory">
      <div className="footer-grid shell grid grid-cols-[1fr_1.6fr] gap-x-4 gap-y-10 border-t border-white/10 py-16 md:grid-cols-12 md:gap-12 md:py-24">
        <div className="col-span-2 md:col-span-5">
          <img src={logo} alt="AIRAA Creations — The Miracle Makers" loading="lazy" className="h-24 w-auto" />
          <p className="mt-6 max-w-xs font-display text-2xl italic leading-snug text-ivory/80">
            Films and photographs that feel as real as the day itself.
          </p>
        </div>

        <nav className="md:col-span-2" aria-label="Footer">
          <p className="eyebrow mb-5 text-gold">Explore</p>
          <ul className="space-y-3 text-sm text-ivory/70">
            {nav.map((item) => (
              <li key={item.to}>
                <Link className="link" to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="eyebrow mb-5 text-gold">Contact</p>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li><a className="link" href={contact.phoneHref}>{contact.phoneDisplay}</a></li>
            <li><a className="link" href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a className="link" href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp</a></li>
            {contact.socials.map((s) => (
              <li key={s.label}><a className="link" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 md:col-span-2">
          <p className="eyebrow mb-5 text-gold">Studio</p>
          <a className="link text-sm leading-relaxed text-ivory/70" href={contact.mapsUrl} target="_blank" rel="noreferrer">
            {contact.address[0]}
            <br />
            {contact.address[1]}
          </a>
        </div>
      </div>

      <div className="shell flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-ivory/45 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} AIRAA Creations</p>
        <p>Website designed by Qubitz</p>
        <button type="button" className="link self-start sm:self-auto" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}
