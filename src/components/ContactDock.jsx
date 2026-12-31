/** A small shortcut, on every page, that opens all the ways to reach the studio. */
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa'
import { ArrowUpRight, Mail, Phone, X, MessageCircle } from 'lucide-react'
import { contact, social, whatsappLink } from '../data/content'

const direct = [
  { label: 'WhatsApp', value: contact.phoneDisplay, href: whatsappLink(), Icon: FaWhatsapp },
  { label: 'Call', value: contact.phoneDisplay, href: contact.phoneHref, Icon: Phone },
  { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
]
const profiles = [
  { label: 'Instagram', href: social.instagram, Icon: FaInstagram },
  { label: 'Facebook', href: social.facebook, Icon: FaFacebookF },
  { label: 'YouTube', href: social.youtube, Icon: FaYoutube },
]
const external = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})

export default function ContactDock() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const root = useRef(null)
  const button = useRef(null)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (e.type === 'pointerdown') return !root.current.contains(e.target) && setOpen(false)
      if (e.key !== 'Escape') return
      // hand focus back before the panel becomes inert
      if (root.current.contains(document.activeElement)) button.current.focus()
      setOpen(false)
    }
    window.addEventListener('keydown', close)
    window.addEventListener('pointerdown', close)
    return () => {
      window.removeEventListener('keydown', close)
      window.removeEventListener('pointerdown', close)
    }
  }, [open])

  return (
    <div ref={root} className="dock">
      <div id="quick-connect" role="group" aria-labelledby="quick-connect-title" className={`dock-panel ${open ? 'is-open' : ''}`} inert={open ? undefined : ''}>
        <p id="quick-connect-title" className="eyebrow border-b border-white/10 px-4 pb-3 pt-4 text-gold">Quick Connect</p>
        <ul className="p-1.5">
          {direct.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a className="dock-row" href={href} {...external(href)} onClick={() => setOpen(false)}>
                <span className="dock-icon"><Icon aria-hidden="true" size={15} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm">{label}</span>
                  <span className="block truncate text-[0.7rem] text-ivory/55">{value}</span>
                </span>
                <ArrowUpRight className="dock-arrow" aria-hidden="true" size={15} />
              </a>
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-3 gap-1 border-t border-white/10 p-1.5">
          {profiles.map(({ label, href, Icon }) => (
            <li key={label}>
              <a className="dock-tile" href={href} {...external(href)} onClick={() => setOpen(false)}>
                <span className="dock-icon"><Icon aria-hidden="true" size={15} /></span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button ref={button} type="button" className="dock-button" aria-expanded={open} aria-controls="quick-connect" onClick={() => setOpen((o) => !o)}>
        <MessageCircle size={20} aria-hidden="true" className={`dock-glyph ${open ? '-rotate-90 opacity-0' : ''}`} />
        <X size={20} aria-hidden="true" className={`dock-glyph ${open ? '' : 'rotate-90 opacity-0'}`} />
        <span className="sr-only">Contact AIRAA</span>
      </button>
    </div>
  )
}
