import React from "react";

const ServiceHero = () => {
  return (
    <section className="relative h-[70vh] min-h-[500px] w-full flex items-center justify-center overflow-hidden font-sans">
      {/* ── BACKGROUND IMAGE WITH CINEMATIC OVERLAY ── */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2025/08/WhatsApp-Image-2025-08-22-at-11.29.42-1-e1765357513443.jpeg"
          alt="AIRAA Services"
          className="w-full h-full object-cover"
        />
        {/* Dark Vignette Overlay for readability */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* ── CONTENT AREA ── */}
      <div className="relative z-10 max-w-4xl px-6 text-center text-white animate-fadeIn">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Services
        </h1>

        <p className="text-sm md:text-base leading-relaxed md:leading-loose font-light tracking-wide text-gray-200 max-w-2xl mx-auto">
          At AIRAA, we believe in honest, straightforward pricing with no
          surprises. This section offers a clear breakdown of our services so
          you can confidently choose what suits your needs.
        </p>

        {/* Scroll Indicator Accent */}
        <div className="mt-12 flex flex-col items-center">
          <div className="w-px h-12 bg-white/40" />
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1.2s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default ServiceHero;
