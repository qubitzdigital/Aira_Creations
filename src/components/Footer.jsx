import { Link } from 'react-router-dom'
import { logo } from '../data/media'
import { contact, nav, whatsappLink } from '../data/content'
import qubitzLogo from '../assets/qubitz-logo.png'

export default function Footer() {
  return (
    <footer className="relative z-20 bg-ink text-ivory">
      <div className="footer-grid shell grid gap-y-10 border-t border-white/10 py-14 md:grid-cols-3 md:gap-x-8 md:gap-y-14 md:py-20 lg:grid-cols-12 lg:gap-x-6 xl:gap-x-10">
        <div className="md:col-span-3 lg:col-span-4">
          <img src={logo} alt="AIRAA Creations — The Miracle Makers" loading="lazy" className="h-24 w-auto" />
          <p className="mt-6 max-w-xs font-serif [font-size-adjust:0.43] text-2xl leading-snug text-ivory/80">
            Films and photographs that feel as real as the day itself.
          </p>
        </div>

        <nav className="border-t border-white/10 pt-8 md:border-0 md:pt-0 lg:col-span-2" aria-label="Footer">
          <p className="eyebrow mb-4 text-gold md:mb-6">Explore</p>
          <ul className="grid grid-cols-2 gap-x-6 text-sm text-ivory/70 md:grid-cols-1 md:gap-y-3">
            {nav.map((item) => (
              <li key={item.to}>
                <Link className="link transition-colors hover:text-ivory" to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-white/10 pt-8 md:border-0 md:pt-0 lg:col-span-3">
          <p className="eyebrow mb-4 text-gold md:mb-6">Contact</p>
          <ul className="space-y-3 text-sm text-ivory/70">
            <li><a className="link transition-colors hover:text-ivory" href={contact.phoneHref}>{contact.phoneDisplay}</a></li>
            <li><a className="link break-all transition-colors hover:text-ivory" href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a className="link transition-colors hover:text-ivory" href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp</a></li>
            {contact.socials.map((s) => (
              <li key={s.label}><a className="link transition-colors hover:text-ivory" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="border-t border-white/10 pt-8 md:border-0 md:pt-0 lg:col-span-3">
          <p className="eyebrow mb-4 text-gold md:mb-6">Studio</p>
          <a className="link text-sm leading-relaxed text-ivory/70 transition-colors hover:text-ivory" href="https://maps.app.goo.gl/8qU9t3491d7F8Knk6" target="_blank" rel="noopener noreferrer">
            {contact.address[0]}
            <br />
            {contact.address[1]}
          </a>
        </div>
      </div>

      {/* the extra space below keeps the floating contact button off the last line */}
      <div className="shell grid justify-items-start gap-3 border-t border-white/10 pb-20 pt-6 text-xs text-ivory/45 md:grid-cols-3 md:items-center md:pb-24">
        <p>© {new Date().getFullYear()} AIRAA Creations</p>
        <p className="md:justify-self-center">Crafted with love by <a href="https://www.qubitz.solutions/" target="_blank" rel="noopener noreferrer" className="link group relative !py-0 transition-colors hover:text-ivory">
            {/* out of the flow, so nothing shifts; shown only to a real pointer, never on touch */}
            <span className="qubitz-pop" aria-hidden="true">
              <img src={qubitzLogo} alt="" width="955" height="440" />
              <span className="qubitz-shine" />
            </span>
            Qubitz Digitals
          </a></p>
        <button type="button" className="link transition-colors hover:text-ivory md:justify-self-end" onClick={() => window.scrollTo({ top: 0 })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}
