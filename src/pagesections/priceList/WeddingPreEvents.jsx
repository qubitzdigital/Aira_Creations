import React, { useEffect, useState, useRef } from "react";

const preEvents = [
  {
    id: 1,
    number: "01",
    name: "Mehendi",
    photography: { details: "1 Photographer (2 Hours)", price: "$ 100" },
    videography: { details: "1 Videographer (2 Hours)", price: "$ 100" },
  },
  {
    id: 2,
    number: "02",
    name: "Ponnurukku",
    photography: { details: "1 Photographer (2 Hours)", price: "$ 100" },
    videography: { details: "1 Videographer (2 Hours)", price: "$ 100" },
  },
  {
    id: 3,
    number: "03",
    name: "Nalanku",
    photography: { details: "1 Photographer (2 Hours)", price: "$ 100" },
    videography: { details: "1 Videographer (2 Hours)", price: "$ 100" },
  },
  {
    id: 4,
    number: "04",
    name: "Paal Vaiththal",
    photography: { details: "1 Photographer (2 Hours)", price: "$ 100" },
    videography: { details: "1 Videographer (2 Hours)", price: "$ 100" },
  },
  {
    id: 5,
    number: "05",
    name: "Bride to be / Groom to be",
    photography: { details: "1 Photographer (1 Hour)", price: "$ 100" },
    videography: { details: "1 Videographer (1 Hour)", price: "$ 100" },
  },
];

const CameraIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
    <circle cx="12" cy="13" r="3.4" />
  </svg>
);

const VideoIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="3" y="6.5" width="12" height="11" rx="1.2" />
    <path d="M15 10.2 21 7v10l-6-3.2Z" />
  </svg>
);

const WeddingPreEvents = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        {/* ── HEADING ── */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ease-out
            ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.35em] text-gold-dark">
            Five Ceremonies, One Story
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-charcoal tracking-wide mt-3">
            Wedding Pre Events
          </h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <span className="block w-14 h-px bg-gold-light" />
            <span className="text-[#7c2d3f] text-sm">❤</span>
            <span className="block w-14 h-px bg-gold-light" />
          </div>
        </div>

        {/* ── PRICING CARDS: fully visible, no scrolling required ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {preEvents.map((event, idx) => (
            <div
              key={event.id}
              style={{ transitionDelay: isVisible ? `${idx * 120}ms` : "0ms" }}
              className={`relative flex flex-col bg-white border border-gold-light/30 rounded-sm shadow-md
                hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-700 ease-out
                ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              {/* top accent line */}
              <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-light via-gold to-gold-dark" />

              {/* card header */}
              <div className="px-6 pt-8 pb-5 text-center">
                <span className="font-sans text-xs uppercase tracking-[0.3em] text-gold-dark">
                  {event.number}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-charcoal mt-2 leading-snug break-words">
                  {event.name}
                </h3>
              </div>

              {/* photography + videography, always stacked so nothing is cut off */}
              <div className="flex flex-col divide-y divide-gold-light/25 border-t border-gold-light/25 flex-1">
                <div className="flex flex-col items-center text-center px-6 py-8">
                  <span className="text-gold-dark mb-3">
                    <CameraIcon />
                  </span>
                  <p className="font-sans font-semibold text-sm uppercase tracking-[0.2em] text-charcoal mb-3">
                    Photography
                  </p>
                  <p className="font-body italic text-muted text-lg mb-3 leading-snug">
                    {event.photography.details}
                  </p>
                  <p className="font-body font-semibold text-gold-dark text-2xl">
                    {event.photography.price}
                  </p>
                </div>

                <div className="flex flex-col items-center text-center px-6 py-8">
                  <span className="text-gold-dark mb-3">
                    <VideoIcon />
                  </span>
                  <p className="font-sans font-semibold text-sm uppercase tracking-[0.2em] text-charcoal mb-3">
                    Videography (4K)
                  </p>
                  <p className="font-body italic text-muted text-lg mb-3 leading-snug">
                    {event.videography.details}
                  </p>
                  <p className="font-body font-semibold text-gold-dark text-2xl">
                    {event.videography.price}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeddingPreEvents;
