import React, { useState, useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";

const ServiceAbout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const videoRef = useRef(null);
  const modalVideoRef = useRef(null);

  const { ref: sectionRef, inView } = useInView({
    threshold: 0.3,
    triggerOnce: false,
  });

  const videoSrc =
    "https://res.cloudinary.com/dtqsjarsl/video/upload/v1778062208/IMG_1769_online-video-cutter.com_cu7o2z.mp4";

  // Inline video: play/pause based on scroll visibility
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inView]);

  // Modal: play with sound when opened, pause when closed
  useEffect(() => {
    const modal = modalVideoRef.current;
    if (!modal) return;
    if (isOpen) {
      document.body.style.overflow = "hidden";
      modal.currentTime = 0;
      modal.play().catch(() => {});
    } else {
      document.body.style.overflow = "unset";
      modal.pause();
      modal.currentTime = 0;
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close modal on Escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <section className="py-20 bg-white font-sans">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center">
        {/* TEXT CONTENT AREA */}
        <div className="max-w-4xl text-center mb-16">
          <p className="text-gray-700 text-base md:text-lg leading-relaxed font-light">
            We offer a range of creative services designed to capture life's
            most meaningful moments with authenticity and artistry. Whether
            you're looking for a cinematic couple shoot, elegant event coverage,
            or custom visual storytelling, our team is here to bring your vision
            to life. At AIRAA, every service is thoughtfully crafted to reflect
            your story, your emotions, and your unique style through the lens of
            timeless photography and film.
          </p>
          <div className="mt-10 w-12 h-px bg-gray-200 mx-auto" />
        </div>

        {/* INLINE AUTOPLAYING VIDEO */}
        <div
          ref={sectionRef}
          className="w-full aspect-video overflow-hidden rounded-sm shadow-2xl relative group cursor-pointer"
          onClick={() => setIsOpen(true)}
        >
          <video
            ref={videoRef}
            src={videoSrc}
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Play icon overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-2xl">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="black"
                className="ml-2"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL — always in DOM so ref is always attached */}
      <div
        className={`fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 p-4 md:p-12 transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      >
        <button
          className="absolute top-8 right-8 text-white/50 hover:text-white transition-all flex items-center gap-2 group"
          onClick={() => setIsOpen(false)}
        >
          <span className="text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            Close
          </span>
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div
          className="w-full max-w-5xl aspect-video bg-black shadow-2xl relative"
          onClick={(e) => e.stopPropagation()}
        >
          <video
            ref={modalVideoRef}
            src={videoSrc}
            className="absolute top-0 left-0 w-full h-full"
            controls
            playsInline
          />
        </div>
      </div>
    </section>
  );
};

export default ServiceAbout;
