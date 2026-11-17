import React, { useEffect, useState, useRef } from "react";
import { RiStackshareLine } from "react-icons/ri";

const slides = [
  {
    type: "video",
    desktopVideo:
      "https://res.cloudinary.com/dtqsjarsl/video/upload/v1786051611/0804_o9m2tz.mp4",
    mobileVideo:
      "https://res.cloudinary.com/dtqsjarsl/video/upload/v1784626000/Divya_Reel_1_gd7ort.mp4",
    tag: "Wedding Films",
    title: "Feel Every\nMoment",
  },
  {
    type: "video",
    desktopVideo:
      "https://res.cloudinary.com/dtqsjarsl/video/upload/v1786051597/0804_1_ou75ob.mp4",
    mobileVideo:
      "https://res.cloudinary.com/dtqsjarsl/video/upload/v1784625989/mahendi_reelumeshi_awehzo.mp4",
    tag: "Cinematic Excellence",
    title: "Where Love\nMeets",
  },
  {
    type: "video",
    desktopVideo:
      "https://res.cloudinary.com/dtqsjarsl/video/upload/v1786051600/0804_2_dmeoj3.mp4",
    mobileVideo:
      "https://res.cloudinary.com/dtqsjarsl/video/upload/v1784625978/Janany_Reel_01_qnyuor.mp4",
    tag: "For Wedding",
    title: "Cinematic\nStorytelling",
  },
];

const SOCIALS = [
  {
    icon: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
    label: "Facebook",
    href: "#",
  },
  {
    icon: "M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z",
    label: "Twitter",
    href: "#",
  },
  {
    icon: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z",
    label: "Instagram",
    href: "#",
  },
  {
    icon: "M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z",
    label: "YouTube",
    href: "#",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [followOpen, setFollowOpen] = useState(false);
  const mobileVideoRef = useRef(null);
  const desktopVideoRef = useRef(null);

  useEffect(() => {
    // Duration set to 15000ms (15 seconds)
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
      setAnimKey((k) => k + 1);
    }, 15000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (slides[current].type === "video") {
      if (mobileVideoRef.current) {
        mobileVideoRef.current
          .play()
          .catch((err) => console.log("Mobile video play blocked:", err));
      }
      if (desktopVideoRef.current) {
        desktopVideoRef.current
          .play()
          .catch((err) => console.log("Desktop video play blocked:", err));
      }
    }
  }, [current]);

  const goTo = (i) => {
    setCurrent(i);
    setAnimKey((k) => k + 1);
  };

  return (
    <div
      data-navbg="dark"
      className="relative w-full h-screen overflow-hidden bg-black font-sans select-none"
    >
      {/* ── Background Media ── */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          {slide.type === "video" ? (
            <>
              {/* Mobile Video */}
              <video
                ref={i === current ? mobileVideoRef : null}
                key={`mobile-${slide.mobileVideo}`}
                src={slide.mobileVideo}
                autoPlay
                loop
                muted
                playsInline
                className="block md:hidden w-full h-full object-cover"
              />

              {/* Desktop Video */}
              <video
                ref={i === current ? desktopVideoRef : null}
                key={`desktop-${slide.desktopVideo}`}
                src={slide.desktopVideo}
                autoPlay
                loop
                muted
                playsInline
                className="hidden md:block w-full h-full object-cover"
              />
            </>
          ) : (
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      {/* ── Text Content ── */}
      <div className="absolute inset-0 flex flex-col items-start justify-center z-10 pl-6 sm:pl-12 md:pl-24 lg:pl-32 pr-16 md:pr-24 lg:pr-32">
        <span
          key={`tag-${animKey}`}
          className="fade-up block text-white/80 text-[10px] sm:text-xs md:text-sm tracking-[0.3em] sm:tracking-[0.5em] uppercase pl-1 sm:pl-2"
          style={{ animationDelay: "0.15s" }}
        >
          {slides[current].tag}
        </span>
        <h1
          key={`title-${animKey}`}
          className="fade-up text-white font-bold text-3xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl uppercase whitespace-pre-line leading-[0.95] tracking-tight"
          style={{ animationDelay: "0.35s" }}
        >
          {slides[current].title}
        </h1>
        <div
          key={`line-${animKey}`}
          className="fade-up mt-6 sm:mt-8 w-14 sm:w-20 h-1 bg-yellow-500"
          style={{ animationDelay: "0.55s" }}
        />
      </div>

      {/* ── Navigation Dots ── */}
      <div className="absolute bottom-24 sm:bottom-12 right-16 sm:right-24 md:right-32 flex gap-3 sm:gap-4 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-500 rounded-full ${
              i === current
                ? "w-8 sm:w-10 h-1.5 bg-yellow-500"
                : "w-2.5 sm:w-3 h-1.5 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* ── FOLLOW US ── */}
      <div className="absolute bottom-8 sm:bottom-12 left-6 sm:left-12 z-20 flex items-center gap-4 sm:gap-6">
        <button
          onClick={() => setFollowOpen((o) => !o)}
          className="flex items-center gap-2 sm:gap-3 group"
        >
          <RiStackshareLine className="text-white text-lg sm:text-xl" />
          <span className="text-white text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.4em] uppercase group-hover:text-yellow-500 transition-colors whitespace-nowrap">
            Follow Us
          </span>
          <div className="h-px w-6 sm:w-10 bg-white/30 group-hover:bg-yellow-500 transition-all" />
        </button>

        <div
          className={`flex items-center gap-2 sm:gap-4 transition-all duration-500 ease-in-out overflow-hidden ${
            followOpen
              ? "max-w-[160px] sm:max-w-xs opacity-100"
              : "max-w-0 opacity-0"
          }`}
        >
          {SOCIALS.map(({ icon, label, href }) => (
            <a
              key={label}
              href={href}
              className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full border border-white/20 flex items-center justify-center hover:border-yellow-500 hover:bg-yellow-500/10 transition-all"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white"
              >
                <path d={icon} />
              </svg>
            </a>
          ))}
        </div>
      </div>

      {/* ── VERTICAL SIDEBAR ── */}
      <div className="absolute top-0 right-0 h-full w-10 sm:w-12 md:w-16 z-30 flex items-center justify-center border-l border-white/10 group/sidebar hover:bg-white transition-all duration-500 cursor-pointer">
        <span className="[writing-mode:vertical-lr] rotate-180 uppercase tracking-[0.4em] sm:tracking-[0.6em] text-[9px] sm:text-[10px] md:text-xs font-bold text-white group-hover/sidebar:text-black transition-colors duration-500">
          Home
        </span>
      </div>

      <style>{`
        .fade-up { 
          animation: fUp 0.8s ease-out forwards; 
          opacity: 0; 
          transform: translateY(30px); 
        }
        @keyframes fUp { 
          to { opacity: 1; transform: translateY(0); } 
        }
      `}</style>
    </div>
  );
}
