import { useLayoutEffect, useRef } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import Home from './pages/Home'
import PortfolioPage from './pages/PortfolioPage'
import ServicesPage from './pages/ServicesPage'
import AboutPage from './pages/AboutPage'
import PricePage from './pages/PricePage'
import ContactPage from './pages/ContactPage'
import StoriesPage from './pages/StoriesPage'
import StoryPage from './pages/StoryPage'
import FilmsPage from './pages/FilmsPage'
import ContactDock from './components/ContactDock'
import { coupleBySlug } from './data/couples'

const titles = {
  '/stories': 'Couple Stories',
  '/films': 'Films',
  '/portfolio': 'Photography',
  '/services': 'Services',
  '/about-us': 'The Studio',
  '/price-list': 'Wedding Packages',
  '/contact-us': 'Enquire',
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    const title = titles[pathname] ?? coupleBySlug(pathname.split('/stories/')[1])?.names
    document.title = title
      ? `${title} — AIRAA Creations`
      : 'AIRAA Creations — Wedding Films & Photography, Trincomalee'
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

function Pages() {
  const { pathname } = useLocation()
  const first = useRef(pathname)
  if (pathname !== first.current) first.current = null
  return (
    <main id="main" key={pathname} className="page">
      {first.current === null && <div className="curtain" aria-hidden="true" />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stories" element={<StoriesPage />} />
        <Route path="/stories/:slug" element={<StoryPage />} />
        <Route path="/films" element={<FilmsPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/price-list" element={<PricePage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <ScrollManager />
      <Pages />
      <Footer />
      <ContactDock />
      <Cursor />
    </BrowserRouter>
  )
}
