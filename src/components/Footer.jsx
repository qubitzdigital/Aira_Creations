import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Brand */}
        <div>
          <div className="mb-4">
            <span className="font-display text-3xl font-bold tracking-widest">AIRAA</span>
            <br />
            <span className="text-gold text-[9px] tracking-widest2 uppercase font-sans">Creation</span>
          </div>
          <p className="text-gray-400 text-sm font-sans leading-relaxed mt-3">
            Rooted in creativity and guided by experience, we craft timeless films and images that feel as real as the day itself.
          </p>
          <div className="mt-6 space-y-2 text-sm text-gray-400 font-sans">
            <p>
              <span className="text-gold">Email:</span>{' '}
              <a href="mailto:airaafilms@gmail.com" className="hover:text-gold transition-colors">
                airaafilms@gmail.com
              </a>
            </p>
            <p>
              <span className="text-gold">Phone:</span>{' '}
              <a href="tel:+94771127861" className="hover:text-gold transition-colors">
                +94 771127861
              </a>
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs tracking-widest2 uppercase font-sans text-gold mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {[
              { to: '/about-us', label: 'About Us' },
              { to: '/services', label: 'Services' },
              { to: '/price-list', label: 'Price List' },
              { to: '/contact-us', label: 'Contact Us' },
            ].map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-gray-400 hover:text-gold text-sm font-sans transition-colors flex items-center gap-2"
                >
                  <span className="w-4 h-px bg-gold inline-block" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs tracking-widest2 uppercase font-sans text-gold mb-6">Contact Us</h4>
          <p className="text-gray-400 text-sm font-sans leading-relaxed mb-6">
            We're here to bring your story to life — let's connect.
          </p>
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-white/5 border border-white/10 text-white text-sm font-sans px-4 py-3 placeholder-gray-500 transition-colors border-[1px] focus:border-gold"
            />
            <button className="btn-gold-solid text-xs px-5 py-3">
              Subscribe
            </button>
          </div>
          <p className="text-gray-600 text-xs font-sans mt-3">
            71, Thiruganansampanthar Street, Trincomalee
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center">
        <p className="text-gray-500 text-xs font-sans tracking-wide">
          © 2025 Airaa Creation. Website Designed by{' '}
          <span className="text-gold">Qubitz</span>
        </p>
      </div>
    </footer>
  )
}
