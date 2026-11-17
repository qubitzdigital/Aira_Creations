import React from "react";

const PriceListHero = () => {
  return (
    <section className="relative h-[70vh] min-h-[500px] w-full flex items-center justify-center overflow-hidden">
      {/* ── BACKGROUND IMAGE WITH CINEMATIC OVERLAY ── */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2020/10/WhatsApp-Image-2025-08-21-at-11.33.09.jpeg"
          alt="Pricing Background"
          className="w-full h-full object-cover"
        />
        {/* Deep vignette overlay to match your reference style */}
        <div className="absolute inset-0 bg-black/70 bg-gradient-to-b from-black/40 via-transparent to-black/40" />
      </div>

      {/* ── CONTENT AREA ── */}
      <div className="relative z-10 max-w-3xl px-6 text-center text-white animate-fadeIn">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Pricing List
        </h1>

        <p className="text-sm md:text-base leading-relaxed md:leading-loose font-light tracking-wide text-gray-200">
          At AIRAA, we believe in honest, straightforward pricing with no
          surprises. This section offers a clear breakdown of our services and
          corresponding rates, so you can confidently choose what suits your
          needs. Whether you're visiting for a single session or booking a full
          package, our pricing reflects the quality and care we put into every
          experience.
        </p>

        {/* Optional scroll indicator or divider */}
        <div className="mt-10 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-white/30" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">
            Explore Rates
          </span>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default PriceListHero;
