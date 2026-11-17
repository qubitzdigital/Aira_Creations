import React, { useState, useEffect } from "react";

const VideoPackages = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const videoSrc =
    "https://res.cloudinary.com/dtqsjarsl/video/upload/v1778062208/IMG_1769_online-video-cutter.com_cu7o2z.mp4";

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-4 block">
            Premium Add-On
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Video Packages
            <br />
            <span className="font-serif italic font-light text-gray-600">
              for Weddings
            </span>
          </h2>

          {/* Fixed closing tag / added price placeholder */}
          <p className="text-4xl font-bold text-gray-900 mb-6">$2,500</p>

          <div className="w-12 h-px bg-gray-300 mb-8" />
          <p className="text-gray-600 font-body text-base leading-relaxed mb-6">
            Our premium video package delivers a cinematic wedding film that
            captures every emotion of your special day — from preparation to
            celebration — in a beautifully edited, timeless film you'll cherish
            forever.
          </p>
          <ul className="space-y-4 mb-8">
            {[
              "11 Hours of Videography Coverage",
              "Cinematic Wedding Film",
              "Highlight Reel for Social Media",
              "Professional Audio Recording",
            ].map((f) => (
              <li
                key={f}
                className="flex items-center gap-3 text-gray-700 font-sans text-sm"
              >
                <span className="text-gray-400">✓</span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* ── VIDEO THUMBNAIL ── */}
        <div
          className="relative overflow-hidden aspect-[4/3] group cursor-pointer shadow-xl rounded-sm"
          onClick={() => setIsOpen(true)}
        >
          <video
            src={videoSrc}
            muted
            loop
            autoPlay
            playsInline
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:bg-white">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="black"
                className="ml-1"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* ── REFINED VIDEO MODAL ── */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-6 md:p-12 animate-fadeIn"
          onClick={() => setIsOpen(false)} // Close when clicking the background
        >
          {/* Close Button - Top Right Corner */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(false);
            }}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-all z-[1001]"
          >
            <div className="flex items-center gap-2 group">
              <span className="text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Close
              </span>
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </div>
          </button>

          {/* Reduced Video Container Size */}
          <div
            className="w-full max-w-4xl aspect-video bg-black shadow-2xl relative z-[1000]"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking video
          >
            <video
              src={videoSrc}
              title="Wedding Film"
              className="w-full h-full"
              autoPlay
              controls
              playsInline
            />
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default VideoPackages;
