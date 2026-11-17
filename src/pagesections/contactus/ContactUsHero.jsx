import React from "react";

const ContactUsHero = () => {
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
      {/* ── BACKGROUND IMAGE ── */}
      <div
        className="absolute inset-0 z-0"
        style={{
          // Ensure this URL points to your uploaded hero image
          backgroundImage: `url('https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2025/08/b4-1536x1024.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* ── CONTENT AREA ── */}
      <div className="relative z-10 max-w-4xl px-6 text-center animate-fadeIn">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight uppercase">
          Contact Us
        </h1>

        <p className="text-white/90 text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-light tracking-wide">
          We’d love to hear from you! Whether you’re ready to plan your shoot,
          have questions about our services, or just want to say hello, the team
          at AIRAA is here for you. Reach out to us through the form below or
          connect with us directly via phone or email. Let’s bring your vision
          to life and create something truly unforgettable together.
        </p>
      </div>

      {/* ── INLINE ANIMATION ── */}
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

export default ContactUsHero;
