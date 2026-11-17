import { useEffect, useState } from "react";
import AboutIntro from "../pagesections/home/AboutIntro";
import Contact from "../pagesections/home/Contact";
import GalleryGrid from "../pagesections/home/FeaturedWork";
import Hero from "../pagesections/home/Hero";
import Testimonials from "../pagesections/home/Testimonials";
import ServicesIntro from "../pagesections/home/ServicesIntro";

/**
 * VerticalSection Component
 * Creates a section where the right side is a white vertical bar
 * containing the section name.
 */

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 },
    );

    const sectionElements = document.querySelectorAll("section[id]");
    sectionElements.forEach((el) => observer.observe(el));

    return () => sectionElements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <div className="relative">
      {/* FIXED: Hero now uses the VerticalSection wrapper */}
      <Hero />

      <AboutIntro />

      <ServicesIntro />

      <GalleryGrid />

      <Testimonials />

      <Contact />
    </div>
  );
}
