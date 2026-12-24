import React from "react";

const AboutVisualStories = () => {
  return (
    <section className="relative py-20 bg-white overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 relative">
          {/* ── LEFT SIDE: OVERLAPPING IMAGE GRID ── */}
          <div className="relative w-full lg:w-1/2 h-[500px] md:h-[600px] z-10">
            {/* Top Left Image (Small) - Middle Layer */}
            <div className="absolute top-0 left-0 w-2/5 aspect-[3/4] z-20 shadow-[0_20px_50px_rgba(0,0,0,0.15)] animate-fadeIn">
              <img
                src="https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738981/IMG_1750_obf0gk.png"
                alt="Couple close up"
                className="w-full h-full object-cover rounded-sm"
              />
            </div>

            {/* Top Right Image (Beach) - NOW BEHIND ALL (z-0) */}
            {/* Kept w-4/5 as per your previous request */}
            <div className="absolute top-16 -right-10 w-4/5 aspect-video z-0 shadow-lg opacity-90 transition-transform duration-700">
              <img
                src="https://res.cloudinary.com/dtqsjarsl/image/upload/v1798110976/Screenshot_2026-12-24_164603_x8c9vg.png"
                alt="Couple on beach"
                className="w-full h-full object-cover rounded-sm"
              />
            </div>

            {/* Bottom Centered Image (Portrait) - NOW IN FRONT (z-30) */}
            <div className="absolute bottom-0 left-1/4 w-1/2 aspect-[3/4] z-30 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] transition-transform duration-700 hover:scale-105">
              <img
                src="https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738972/IMG_1741_ek8nud.png"
                alt="Couple under tree"
                className="w-full h-full object-cover rounded-sm"
              />
            </div>
          </div>

          {/* ── RIGHT SIDE: TEXT CONTENT ── */}
          <div className="w-full lg:w-1/2 space-y-6 text-left pt-10 lg:pt-0 relative lg:-mr-16 z-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-[1.2] tracking-tight md:-ml-12 -ml-4">
              Hello! We Are Creators of <br /> Timeless Visual Stories
            </h2>

            <div className="space-y-4">
              <p className="text-gray-600 text-[15px] leading-relaxed max-w-xl">
                AIRAA, photography is more than just taking pictures; it's about
                capturing the soul of a moment. We are a creative studio driven
                by emotion, detail, and storytelling, dedicated to transforming
                real-life memories into timeless visual narratives.
              </p>

              <p className="text-gray-600 text-[15px] leading-relaxed max-w-xl">
                Whether it's a quiet glance between two people in love or the
                vibrant energy of a celebration, we approach every project with
                care, creativity, and a cinematic eye. With a deep passion for
                aesthetics and authenticity, AIRAA is where your moments are not
                just documented, but artistically brought to life frame by
                frame.
              </p>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <div className="w-12 h-px bg-gray-300" />
              <span className="text-[11px] uppercase tracking-widest text-gray-400 font-bold">
                AIRAA STUDIO
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 1.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default AboutVisualStories;
