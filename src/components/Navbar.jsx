import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CgMenuRight, CgClose } from "react-icons/cg";

const links = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/price-list", label: "Price List" },
  { to: "/services", label: "Services" },
  { to: "/contact-us", label: "Contact Us" },
];

export default function Navbar() {
  const [isAtTop, setIsAtTop] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [iconOnLight, setIconOnLight] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY < 50);

      const sections = document.querySelectorAll("[data-navbg]");
      let matched = false;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 40 && rect.bottom >= 40) {
          const isLight = sec.dataset.navbg === "light";
          setIconOnLight(isLight);
          matched = true;
        }
      });
      if (!matched) setIconOnLight(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "unset";
  }, [menuOpen]);

  if (!isHomePage) {
    return (
      <header
        className={`fixed top-0 left-0 right-0 z-[999999] transition-all duration-300 ${
          !isAtTop ? "bg-black shadow-md py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo Block */}
          <Link
            to="/"
            className="inline-flex flex-col items-center leading-none"
          >
            <img
              src="https://res.cloudinary.com/dtqsjarsl/image/upload/v1776739546/Aira_bhs4hb.png"
              alt="Aira"
              className="h-12 w-12 md:h-16 md:w-16 object-contain"
            />
            <span className="text-[7px] md:text-[9px] tracking-widest uppercase text-gray-400 mt-0.5 w-full text-center">
              Creation
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `px-5 py-2 text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300 rounded-sm ${
                    isActive
                      ? "bg-black text-white"
                      : "text-white hover:bg-black hover:text-white"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button
            className={`md:hidden transition-colors duration-300 ${
              iconOnLight ? "text-black" : "text-white"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <CgMenuRight size={30} />
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-t flex flex-col p-6 shadow-xl md:hidden">
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="py-3 text-sm uppercase font-bold tracking-widest border-b border-gray-50"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </header>
    );
  }

  // ── HOME PAGE NAVBAR ──
  return (
    <>
      <header
        className={`fixed top-0 left-14 md:left-20 right-0 z-[999998] transition-all duration-700 pointer-events-none ${
          isAtTop
            ? "translate-y-0 opacity-100 py-6 md:py-8"
            : "-translate-y-full opacity-0 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <Link
            to="/"
            className="inline-flex flex-col items-center leading-none pointer-events-auto"
          >
            <img
              src="https://res.cloudinary.com/dtqsjarsl/image/upload/v1776739546/Aira_bhs4hb.png"
              alt="Aira"
              className="h-10 md:h-14 w-auto object-contain"
            />
            <span className="text-[7px] md:text-[9px] tracking-widest uppercase font-sans text-gold mt-0.5 w-full text-center">
              Creation
            </span>
          </Link>
        </div>
      </header>

      {/* Hamburger Button */}
      <div className="fixed top-0 right-0 z-[1000000] p-6 md:p-8 flex items-center justify-end pointer-events-none">
        <button
          className={`p-2 focus:outline-none pointer-events-auto transition-all duration-500 active:scale-90 ${
            menuOpen ? "text-white" : iconOnLight ? "text-black" : "text-white"
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <CgClose size={28} /> : <CgMenuRight size={40} />}
        </button>
      </div>

      {/* Full-screen Menu Overlay */}
      {createPortal(
        <div
          className={`fixed inset-0 bg-gray-900 flex flex-col items-center justify-center transition-all duration-700 ease-in-out z-[999999] pointer-events-auto ${
            menuOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-full opacity-0"
          }`}
        >
          <nav className="flex flex-col items-center gap-6 md:gap-8">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `text-2xl md:text-5xl font-display uppercase tracking-widest transition-all duration-500 ${
                    isActive
                      ? "text-yellow-500"
                      : "text-white hover:text-yellow-500"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>,
        document.body,
      )}
    </>
  );
}
