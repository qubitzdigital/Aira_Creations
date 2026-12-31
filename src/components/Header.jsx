import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { logo } from '../data/media'
import { contact, nav, whatsappLink } from '../data/content'
import { useOverlay } from '../lib/hooks'
import { Photo } from './Media'

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [preview, setPreview] = useState(0)
  const last = useRef(0)
  const panel = useOverlay(open, () => setOpen(false))

  useEffect(() => setOpen(false), [pathname])

  // on the home page the logo has no route to change, so it scrolls back to the top itself
  const goHome = (e) => {
    setOpen(false)
    if (pathname !== '/' || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // after the menu has released its scroll lock
    setTimeout(() => window.scrollTo({ top: 0, behavior: calm ? 'instant' : 'smooth' }))
  }

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 40)
      if (Math.abs(y - last.current) > 6) {
        setHidden(y > last.current && y > 400)
        last.current = y
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  return (
    <div ref={panel}>
      <header className={`header ${solid && !open ? 'header--solid' : ''} ${hidden && !open ? 'header--hidden' : ''}`}>
        <Link to="/" className="relative z-10 block" aria-label="AIRAA Creations — home" onClick={goHome}>
          <img src={logo} alt="AIRAA Creations" className="header-logo h-12 w-auto md:h-14" />
        </Link>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary">
          {nav.filter((n) => !['/services', '/contact-us'].includes(n.to)).map((item) => (
            <Link key={item.to} to={item.to} className={`navlink ${pathname === item.to ? 'is-active' : ''}`}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="relative z-10 flex items-center gap-6">
          <Link to="/contact-us" className="navlink hidden border border-current px-6 py-3 sm:block">
            Enquire
          </Link>
          <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((o) => !o)}>
            <span className="eyebrow hidden md:inline">{open ? 'Close' : 'Menu'}</span>
            <span className={`burger ${open ? 'is-open' : ''}`} aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </header>

      <div id="site-menu" className={`menu ${open ? 'is-open' : ''}`} inert={open ? undefined : ''}>
        <div className="hidden overflow-hidden lg:block lg:w-[42%]">
          <div className="relative h-full">
            {nav.map((item, i) => (
              <Photo
                key={item.to}
                photo={item.image}
                alt=""
                sizes="42vw"
                className={`absolute inset-0 h-full w-full object-cover transition duration-1000 ${i === preview ? 'scale-100 !opacity-100' : 'scale-110 !opacity-0'}`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 pb-8 pt-28 md:px-16 lg:pt-32">
          <nav aria-label="Menu">
            <ul>
              {[{ to: '/', label: 'Home' }, ...nav].map((item, i) => (
                <li key={item.to} className="menu-item" style={{ transitionDelay: open ? `${180 + i * 60}ms` : '0ms' }}>
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    onMouseEnter={() => setPreview(Math.max(0, i - 1))}
                    onFocus={() => setPreview(Math.max(0, i - 1))}
                    className={`group flex items-baseline gap-5 py-1 font-sans [font-size-adjust:0.43] text-[clamp(2.1rem,7vh,4.5rem)] leading-tight ${pathname === item.to ? 'text-gold' : ''}`}
                  >
                    <span className="transition-transform duration-500 group-hover:translate-x-3">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-white/15 pt-6 text-sm text-ivory/70">
            <a className="link" href={contact.phoneHref}>{contact.phoneDisplay}</a>
            <a className="link" href={`mailto:${contact.email}`}>{contact.email}</a>
            <a className="link" href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp</a>
            {contact.socials.map((s) => (
              <a key={s.label} className="link" href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
