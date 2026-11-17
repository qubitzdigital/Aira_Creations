import React, { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

const services = [
  {
    category: "Wedding Highlight Reels",
    quote:
      "Sometimes, the most powerful stories are told in just a few moments.",
    title: "Cinematic Highlights",
  },
  {
    category: "Pre-Wedding & Engagement",
    quote: "Capture the beginning of your forever in a timeless visual story.",
    title: "Engagement Films",
  },
  {
    category: "Full Documentary",
    quote:
      "Every detail, every tear, and every smile preserved exactly as it was.",
    title: "Feature Length Films",
  },
];

const ServicesIntro = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: false, // Changed to false so it re-triggers if you scroll back up
    threshold: 0.2,
  });

  // Auto-play logic
  useEffect(() => {
    let interval;
    if (inView) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % services.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <div data-navbg="dark" className="relative">
      {/* ── HEADER LABEL ── */}
      <div className="relative w-full px-6 z-40 py-12 bg-transparent">
        <div
          className={`flex items-center gap-6 transition-all duration-1000 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-12"
          }`}
        >
          <div className="h-[2px] bg-gray-400 flex-grow" />
          <span className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Service List
          </span>
        </div>
      </div>

      <section
        ref={ref}
        className="relative min-h-screen overflow-hidden flex flex-col"
        /* This style is CRUCIAL for "fixed" elements to stay inside this section */
        style={{ clipPath: "inset(0 0 0 0)" }}
      >
        {/* ── 1. FIXED BACKGROUND ── */}
        <div
          className={`fixed inset-0 w-full h-full z-0 pointer-events-none transition-opacity duration-1000 ease-in-out ${
            inView ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src="https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738976/IMG_1734_lznhnu.png"
            alt="Service Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* ── 2. FILM ROLL CONTAINER ── */}
        <div className="relative z-10 flex-grow flex items-center justify-center md:justify-end px-6 md:pr-48 py-20">
          <div
            className={`relative transition-all duration-[1200ms] ease-out transform ${
              inView
                ? "translate-y-0 opacity-100 delay-300"
                : "translate-y-24 opacity-0"
            }`}
          >
            {/* TOP SPROCKETS */}
            <div className="absolute -top-10 left-0 w-full flex justify-between px-0">
              <div className="w-14 h-10 bg-white rounded-t-md flex items-center justify-center">
                <div className="w-7 h-6 bg-gray-900 rounded-sm" />
              </div>
              <div className="w-14 h-10 bg-white rounded-t-md flex items-center justify-center">
                <div className="w-7 h-6 bg-gray-900 rounded-sm" />
              </div>
            </div>

            <div className="flex shadow-2xl">
              {/* LEFT FILM STRIP */}
              <div className="w-10 md:w-14 bg-white flex flex-col justify-around py-8 border-r border-gray-100">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="w-6 h-8 md:w-7 md:h-10 bg-gray-900 mx-auto rounded-sm"
                  />
                ))}
              </div>

              {/* CONTENT AREA */}
              <div className="bg-white p-8 md:p-16 w-[300px] md:w-[480px] min-h-[400px] flex flex-col justify-center text-center">
                {/* Adding key={currentIndex} forces React to re-mount and re-trigger animation */}
                <div key={currentIndex} className="animate-fadeIn">
                  <h3 className="text-amber-600 uppercase tracking-[0.3em] text-[10px] md:text-sm font-bold mb-6">
                    {services[currentIndex].category}
                  </h3>
                  <p className="text-gray-800 text-base md:text-lg leading-relaxed mb-8 font-serif italic">
                    "{services[currentIndex].quote}"
                  </p>
                  <div className="w-16 h-[2px] bg-amber-600 mx-auto mb-8" />
                  <h4 className="text-gray-900 text-xl md:text-2xl font-bold tracking-tight uppercase">
                    {services[currentIndex].title}
                  </h4>
                </div>
              </div>

              {/* RIGHT FILM STRIP */}
              <div className="w-10 md:w-14 bg-white flex flex-col justify-around py-8 border-l border-gray-100">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="w-6 h-8 md:w-7 md:h-10 bg-gray-900 mx-auto rounded-sm"
                  />
                ))}
              </div>
            </div>

            {/* BOTTOM SPROCKETS */}
            <div className="absolute -bottom-10 left-0 w-full flex justify-between px-0">
              <div className="w-14 h-10 bg-white rounded-b-md flex items-center justify-center">
                <div className="w-7 h-6 bg-gray-900 rounded-sm" />
              </div>
              <div className="w-14 h-10 bg-white rounded-b-md flex items-center justify-center">
                <div className="w-7 h-6 bg-gray-900 rounded-sm" />
              </div>
            </div>

            {/* DOTS NAVIGATION */}
            <div className="absolute -right-12 md:-right-16 top-1/2 -translate-y-1/2 flex flex-col gap-4">
              {services.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-500 ${
                    currentIndex === i
                      ? "bg-amber-600 scale-125"
                      : "bg-white/40 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── 3. VERTICAL SIDEBAR ── */}
        <div className="absolute top-0 right-0 h-full w-12 md:w-16 z-50 flex items-center justify-center border-l border-white/10 group/sidebar hover:bg-amber-600 transition-all duration-500 bg-white">
          <span className="[writing-mode:vertical-lr] rotate-180 uppercase tracking-[0.6em] text-[10px] md:text-xs font-bold text-gray-900 group-hover:text-white transition-colors duration-500">
            Services
          </span>
        </div>

        <style
          dangerouslySetInnerHTML={{
            __html: `
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.8s ease-out forwards;
          }
        `,
          }}
        />
      </section>
    </div>
  );
};

export default ServicesIntro;
