import React, { useState, useEffect } from "react";

const testimonials = [
  {
    img: "https://res.cloudinary.com/dtqsjarsl/image/upload/v1798111982/Screenshot_2026-12-24_170247_ht7en8.png",
    name: "Divarshan",
    location: "Trincomalee",
    text: "We can't stop watching our wedding film AIRAA truly captured every emotion, every little glance, every laugh and tear. It felt like reliving the day all over again.",
  },
  {
    img: "https://res.cloudinary.com/dtqsjarsl/image/upload/v1798112045/Screenshot_2026-12-24_170352_es9m58.png",
    name: "Karthik",
    location: "Colombo",
    text: "From the very first meeting, AIRAA made us feel like our story mattered. Their team was professional, warm, and incredibly creative. A beautifully crafted film.",
  },
  {
    img: "https://res.cloudinary.com/dtqsjarsl/image/upload/v1798112046/Screenshot_2026-12-24_170314_zipz5s.png",
    name: "Mathusha",
    location: "United Kingdom",
    text: "Our pre-wedding shoot was pure magic, and the wedding coverage was even better. AIRAA blended creative direction with genuine emotion in every frame.",
  },
];

const Testimonials = () => {
  const extendedTestimonials = [
    ...testimonials,
    ...testimonials,
    ...testimonials,
  ];
  const [currentIndex, setCurrentIndex] = useState(testimonials.length);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const cardWidth = 452;

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  };

  useEffect(() => {
    if (currentIndex === testimonials.length * 2) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(testimonials.length);
      }, 1000);
    }
  }, [currentIndex]);

  return (
    <section
      data-navbg="light"
      className="relative py-24 bg-white overflow-hidden font-sans"
    >
      {/* ── TOP HEADER SECTION (Right Aligned) ── */}
      <div className="mx-auto px-6 mb-16 pr-16 md:pr-24">
        <div className="flex items-center justify-end gap-6">
          {/* The line now grows from the left */}
          <div className="h-px bg-gray-200 flex-grow" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight whitespace-nowrap">
            Testimonials
          </h2>
          {/* Small fixed line on the far right to match sidebar spacing */}
          <div className="h-px bg-gray-200 w-12 md:w-16" />
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-stretch relative">
        {/* ── LEFT SIDE: THE PROTECTIVE MASK ── */}
        <div className="lg:w-[400px] flex-shrink-0 z-30 bg-white py-10 lg:pr-10">
          <svg
            className="w-16 h-16 text-gray-100 mb-4"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12H13.017V9C13.017 7.34315 14.3601 6 16.017 6H19.017C20.6739 6 22.017 7.34315 22.017 9V15C22.017 16.6569 20.6739 18 19.017 18H16.017V21H14.017ZM4.017 21L4.017 18C4.017 16.8954 4.91243 16 6.017 16H9.017C9.56928 16 10.017 15.5523 10.017 15V9C10.017 8.44772 9.56928 8 9.017 8H6.017C5.46472 8 5.017 8.44772 5.017 9V12H3.017V9C3.017 7.34315 4.36015 6 6.017 6H9.017C10.6739 6 12.017 7.34315 12.017 9V15C12.017 16.6569 10.6739 18 9.017 18H6.017V21H4.017Z" />
          </svg>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-800 leading-[1.2]">
            Our Customers <br /> Feedback
          </h3>

          <div className="flex gap-2 mt-8">
            {testimonials.map((_, i) => (
              <div
                key={i}
                className={`h-1 transition-all duration-500 ${currentIndex % testimonials.length === i ? "w-8 bg-yellow-600" : "w-2 bg-gray-200"}`}
              />
            ))}
          </div>
        </div>

        {/* ── RIGHT SIDE: INFINITE SLIDER ── */}
        <div className="flex-grow relative bg-[#f7f7f7] py-20 z-10 overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#f7f7f7] to-transparent z-20" />

          <div
            className={`flex ${isTransitioning ? "transition-transform duration-1000 ease-in-out" : ""}`}
            style={{ transform: `translateX(-${currentIndex * cardWidth}px)` }}
          >
            {extendedTestimonials.map((t, i) => (
              <div
                key={i}
                className="w-[420px] bg-white mx-[16px] p-10 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-gray-50 flex-shrink-0"
              >
                <div className="flex items-center gap-5 mb-8">
                  <div className="w-16 h-16 rounded-full overflow-hidden shadow-md">
                    <img
                      src={t.img}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-800 leading-none mb-1">
                      {t.name}
                    </h4>
                    <p className="text-sm text-gray-400 italic">{t.location}</p>
                  </div>
                </div>
                <p className="text-gray-500 text-[15px] leading-[1.8]">
                  {t.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
