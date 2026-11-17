import React from "react";

const AboutHero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* ── BACKGROUND IMAGE WITH OVERLAY ── */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2025/08/airaa3.jpg"
          alt="About Us Background"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay to make text readable - matching the reference image opacity */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* ── CONTENT AREA ── */}
      <div className="relative z-10 max-w-4xl px-6 text-center text-white">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight animate-fadeIn">
          About Us
        </h1>

        <p className="text-sm md:text-base leading-relaxed md:leading-loose font-light tracking-wide text-gray-200">
          AIRAA, we believe in the power of storytelling through visuals to
          capture emotions, moments, and memories that last a lifetime. What
          began as a passion for creative expression has grown into a studio
          known for its distinctive style, heartfelt storytelling, and
          commitment to quality. From cinematic couple shoots to vibrant event
          coverage, our mission is to create meaningful, artfully crafted
          visuals that reflect the uniqueness of every client. With a dedicated
          team and a keen eye for detail, AIRAA is more than just a studio; it’s
          where your stories come to life.
        </p>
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

export default AboutHero;
