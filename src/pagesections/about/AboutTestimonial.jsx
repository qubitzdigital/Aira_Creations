import React, { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    text: "From the very first meeting, we knew we were in good hands. The team captured every emotion, every detail, and every unscripted moment of our day with such artistry. Watching our wedding film felt like reliving the day all over again but even more beautiful.",
    author: "Thuvaraka",
    location: "Trincomalee",
    image:
      "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738972/IMG_1741_ek8nud.png",
    heroImage:
      "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738972/IMG_1741_ek8nud.png",
  },
  {
    id: 2,
    text: "The team at AIRAA is simply exceptional. They didn't just take photos; they captured the very essence of our joy. Every time we look at our album, we are transported back to those exact feelings. Truly professional and deeply creative.",
    author: "Arjun & Priya",
    location: "Colombo",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    heroImage:
      "https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2025/08/airaa3.jpg",
  },
  {
    id: 3,
    text: "Incredible attention to detail. They managed to stay behind the scenes while capturing the most intimate moments. The cinematic quality of the final edit surpassed all our expectations. Highly recommend AIRAA for any special occasion.",
    author: "Sajith Silva",
    location: "Kandy",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    heroImage:
      "https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2025/08/a2.jpg",
  },
];

const AboutTestimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-switch testimonials every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1,
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const current = testimonials[activeIndex];

  return (
    <section className="relative min-h-screen bg-black flex flex-col md:flex-row items-stretch overflow-hidden my-24">
      {/* ── LEFT SIDE: PORTRAIT IMAGE (Switches with content) ── */}
      <div className="w-full md:w-[40%] relative overflow-hidden">
        {testimonials.map((t, i) => (
          <img
            key={t.id}
            src={t.heroImage}
            alt="Wedding Story"
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
              i === activeIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-110"
            }`}
          />
        ))}
        {/* Subtle white divider line */}
        <div className="absolute top-0 right-0 w-[1px] h-full bg-white/20 hidden md:block z-10" />
      </div>

      {/* ── RIGHT SIDE: QUOTE CONTENT ── */}
      <div className="w-full md:w-[60%] bg-black flex flex-col justify-center px-8 md:px-24 py-20 relative">
        {/* Decorative Quote Marks */}
        <div className="absolute top-1/4 left-16 md:left-20 opacity-10 pointer-events-none">
          <span className="text-[120px] md:text-[200px] font-serif text-white leading-none">
            “
          </span>
        </div>

        <div className="relative z-10 max-w-2xl min-h-[300px] flex flex-col justify-center">
          {/* Animated Text Block */}
          <div key={activeIndex} className="animate-fadeIn">
            <p className="text-white/80 text-sm md:text-base leading-loose tracking-wide italic mb-10">
              "{current.text}"
            </p>

            {/* Author Details */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20">
                <img
                  src={current.image}
                  alt={current.author}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm tracking-widest uppercase">
                  {current.author}
                </h4>
                <p className="text-white/40 text-[10px] uppercase tracking-widest mt-1">
                  {current.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── VERTICAL PAGINATION DOTS ── */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`transition-all duration-500 rounded-full ${
                index === activeIndex
                  ? "w-2.5 h-2.5 bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)] scale-125"
                  : "w-2 h-2 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Decorative Closing Quote Mark */}
        <div className="absolute bottom-1/4 right-24 opacity-10 pointer-events-none">
          <span className="text-[120px] md:text-[200px] font-serif text-white leading-none">
            ”
          </span>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default AboutTestimonial;
