import React from "react";
import { Link } from "react-router-dom";
import { useInView } from "react-intersection-observer";

const AboutIntro = () => {
  // Setup intersection observers for the image section
  const { ref, inView } = useInView({
    triggerOnce: true, // Animation happens only once
    threshold: 0.2, // Triggers when 20% of the section is visible
  });

  return (
    <section
      id="about"
      data-navbg="light"
      className="relative py-24 bg-cream overflow-hidden"
    >
      {/* ── Vertical Sidebar ── */}
      <div className="absolute top-0 right-0 h-full w-12 md:w-16 z-30 flex items-center justify-center border-l border-gray-300/50 group/sidebar hover:bg-gray-900 transition-all duration-500 cursor-default">
        <span className="[writing-mode:vertical-lr] rotate-180 uppercase tracking-[0.6em] text-[10px] md:text-xs font-bold text-gray-400 group-hover/sidebar:text-white transition-colors duration-500">
          About Us
        </span>
      </div>

      {/* ── Top Header Section ── */}
      <div className="mx-auto px-6 mb-16">
        <div className="flex items-center gap-6">
          <span className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            About Us
          </span>
          <div
            className="h-px bg-gray-300 flex-grow"
            style={{ marginRight: "-100vw" }}
          />
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 pr-16 md:pr-24 grid grid-cols-1 lg:grid-cols-10 gap-16 items-start">
        {/* Left Content (40%) */}
        <div className="lg:col-span-4 font-sans pt-4">
          <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold block mb-4">
            Who We Are
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-[1.3] mb-6">
            Capturing Weddings That Feel as Beautiful as They Look
          </h2>

          <div className="w-16 h-1 bg-yellow-500 mb-8" />
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Rooted in creativity and guided by experience, our team blends
            artistry with advanced filmmaking techniques...
          </p>
          <Link
            to="/about-us"
            className="inline-block px-8 py-3 border border-yellow-600 text-yellow-700 font-semibold uppercase tracking-widest text-xs hover:bg-yellow-600 hover:text-white transition-all duration-300"
          >
            Learn More
          </Link>
        </div>

        {/* Right Images (60%) with Animations - Non-overlapping Grid */}
        <div ref={ref} className="lg:col-span-6 flex flex-col items-center">
          <div className="flex gap-8 w-full items-start">
            {/* Image 1: COMES FROM LEFT */}
            <div
              className={`flex-1 overflow-hidden rounded-sm transition-all duration-1000 ease-out ${
                inView
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-20 opacity-0"
              }`}
              style={{ filter: "drop-shadow(0 20px 20px rgba(0, 0, 0, 0.15))" }}
            >
              <img
                src="https://res.cloudinary.com/dtqsjarsl/image/upload/v1798110791/Screenshot_2026-12-24_164258_bmutxw.png"
                alt="Left Reveal"
                className="w-full h-auto block hover:scale-105 transition-transform duration-1000"
              />
            </div>

            {/* Image 2: COMES FROM RIGHT */}
            <div
              className={`flex-1 overflow-hidden rounded-sm transition-all duration-1000 ease-out delay-200 ${
                inView
                  ? "translate-x-0 opacity-100"
                  : "translate-x-20 opacity-0"
              }`}
              style={{ filter: "drop-shadow(0 20px 20px rgba(0, 0, 0, 0.15))" }}
            >
              <img
                src="https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738930/IMG_1748_zfryhh.png"
                alt="Right Reveal"
                className="w-full h-auto block hover:scale-105 transition-transform duration-1000"
              />
            </div>
          </div>

          {/* Bottom Image: Standard flow with top spacing */}
          {/* <div
            className={`w-full mt-8 overflow-hidden rounded-sm transition-all duration-1000 ease-out delay-500 ${
              inView ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
            }`}
            style={{ filter: "drop-shadow(0 20px 20px rgba(0, 0, 0, 0.15))" }}
          >
            <img
              src="https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2025/08/501352311_18048094046524777_3690891055673014268_n-e1756447977690.jpg"
              alt="Bottom Reveal"
              className="w-full h-auto block hover:scale-105 transition-transform duration-1000"
            />
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default AboutIntro;
