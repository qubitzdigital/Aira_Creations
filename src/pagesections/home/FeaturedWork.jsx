import React, { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { useInView } from "react-intersection-observer";

const FeaturedWork = () => {
  const [isOpen, setIsOpen] = useState(false);
  const videoRef = useRef(null);

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // FIX: triggerOnce: false so it can pause when scrolled away
  const { ref: videoSectionRef, inView: videoInView } = useInView({
    threshold: 0.3,
    triggerOnce: false,
  });

  // FIX: Proper play/pause with playPromise guard
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (videoInView) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay blocked by browser — silently ignore
        });
      }
    } else {
      video.pause();
    }
  }, [videoInView]);

  const projects = [
    {
      id: 1,
      img: "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738981/IMG_1750_obf0gk.png",
      title: "Eternal Bond",
      cat: "Wedding",
    },
    {
      id: 2,
      img: "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738930/IMG_1748_zfryhh.png",
      title: "Golden Hour",
      cat: "Engagement",
    },
    {
      id: 3,
      img: "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738963/IMG_1767_zsvocn.png",
      title: "City Pulse",
      cat: "Urban",
    },
    {
      id: 4,
      img: "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738946/IMG_1761_vlhnof.png",
      title: "Modern Muse",
      cat: "Fashion",
    },
    {
      id: 5,
      img: "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738972/IMG_1741_ek8nud.png",
      title: "Wild Spirit",
      cat: "Nature",
    },
  ];

  const closeVideo = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") closeVideo();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEsc);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, closeVideo]);

  return (
    <section
      ref={ref}
      data-navbg="light"
      className="relative py-24 bg-white overflow-hidden"
    >
      {/* Vertical Sidebar */}
      <div className="absolute top-0 right-0 h-full w-12 md:w-16 z-30 flex items-center justify-center border-l border-gray-100 bg-white group/sidebar hover:bg-black transition-all duration-500">
        <span className="[writing-mode:vertical-lr] rotate-180 uppercase tracking-[0.6em] text-[10px] md:text-xs font-bold text-gray-400 group-hover/sidebar:text-white transition-colors duration-500">
          Featured Work
        </span>
      </div>

      {/* ── TOP HEADER SECTION ── */}
      <div className="mx-auto px-6 mb-16 pr-16 md:pr-24">
        <div
          className={`flex items-center gap-6 transition-all duration-1000 ease-out ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-12"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Featured Work
          </h2>
          <div className="h-px bg-gray-300 flex-grow" />
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 pr-16 md:pr-24">
        {/* ROW 1: VIDEO + 2 IMAGES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* FIX: videoSectionRef on the container div, videoRef on the <video> element */}
          <div
            ref={videoSectionRef}
            onClick={() => setIsOpen(true)}
            className={`lg:col-span-6 relative aspect-video bg-gray-900 overflow-hidden rounded-sm cursor-pointer group transition-all duration-1000 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <video
              ref={videoRef}
              src="https://res.cloudinary.com/dtqsjarsl/video/upload/v1778062208/IMG_1769_online-video-cutter.com_cu7o2z.mp4"
              muted
              loop
              playsInline
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            />

            {/* Play Button (Top Right) */}
            <div className="absolute top-6 right-6 z-10">
              <div className="w-12 h-12 border border-white/50 rounded-full flex items-center justify-center bg-black/20 backdrop-blur-sm group-hover:scale-110 group-hover:bg-yellow-600 group-hover:border-yellow-600 transition-all duration-500">
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1" />
              </div>
            </div>

            <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent">
              <span className="text-yellow-500 text-xs font-bold uppercase tracking-[.4em] mb-1">
                Watch Video
              </span>
              <h2 className="text-white text-xl md:text-3xl font-bold uppercase italic tracking-tighter">
                Cinematic Portfolio
              </h2>
            </div>
          </div>

          {/* 2 Side Images */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-6">
            {projects.slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="relative overflow-hidden rounded-sm bg-gray-100 h-full"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover aspect-[4/5] hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent p-6 flex flex-col justify-end text-white">
                  <p className="text-[10px] uppercase tracking-widest text-yellow-500 font-bold">
                    {item.cat}
                  </p>
                  <p className="font-bold text-sm uppercase">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ROW 2: 3 EQUAL IMAGES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.slice(2, 5).map((item) => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-sm bg-gray-100"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover aspect-square md:aspect-[4/5] hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-8 flex flex-col justify-end text-white">
                <p className="text-[10px] uppercase tracking-widest text-yellow-500 mb-1">
                  {item.cat}
                </p>
                <p className="font-bold text-lg uppercase tracking-tight">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── VIDEO MODAL ── */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-6 backdrop-blur-sm"
          onClick={closeVideo}
        >
          <div
            className="w-full max-w-4xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeVideo}
              className="absolute -top-10 right-0 md:-top-2 md:-right-12 text-white hover:text-yellow-500 transition-colors"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="aspect-video bg-black shadow-2xl border border-white/10 rounded-sm overflow-hidden">
              <video
                className="w-full h-full"
                src="https://res.cloudinary.com/dtqsjarsl/video/upload/v1778062208/IMG_1769_online-video-cutter.com_cu7o2z.mp4"
                autoPlay
                controls
                playsInline
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FeaturedWork;
