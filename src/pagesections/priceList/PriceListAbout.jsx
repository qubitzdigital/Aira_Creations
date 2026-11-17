import React, { useEffect, useState, useRef } from "react";

const PriceListAbout = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      className="relative py-24 bg-white overflow-hidden"
      ref={sectionRef}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-stretch bg-white shadow-[0_30px_100px_rgba(0,0,0,0.08)] rounded-sm overflow-hidden">
          {/* ── LEFT SIDE: REDUCED IMAGE SIZE (40%) ── */}
          <div className="w-full lg:w-[40%] relative min-h-[400px] lg:min-h-full overflow-hidden">
            <img
              src="https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2025/08/WhatsApp-Image-2025-08-22-at-11.29.42-1-e1765357513443.jpeg"
              alt="Moments into Memories"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out 
                ${isVisible ? "translate-y-0 opacity-100 scale-100" : "translate-y-20 opacity-0 scale-105"}`}
            />
          </div>

          {/* ── RIGHT SIDE: INCREASED TEXT WIDTH (60%) ── */}
          <div className="w-full lg:w-[60%] flex flex-col justify-center p-10 md:p-20 bg-white relative z-10">
            <div
              className={`transition-all duration-1000 delay-300 ease-out 
                ${isVisible ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"}`}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-[1.2] mb-8">
                Hello! We Turn Moments into <br className="hidden md:block" />{" "}
                Memories
              </h2>

              <div className="space-y-6 max-w-xl">
                <p className="text-gray-600 text-[15px] leading-loose">
                  At AIRAA, our pricing reflects more than just a service—it
                  represents the care, creativity, and expertise poured into
                  every project. We believe in transparent, thoughtful pricing
                  that aligns with the quality of our work and the experience we
                  deliver.
                </p>

                <p className="text-gray-600 text-[15px] leading-loose">
                  Each shoot is tailored, each detail considered, and our rates
                  are structured to ensure you're not just paying for
                  images—you're investing in visuals with lasting impact. No
                  hidden costs, no generic packages—just honest value for
                  intentional, beautiful work.
                </p>
              </div>

              {/* Signature Accent Line */}
              <div
                className={`mt-12 w-12 h-px bg-gray-400 transition-all duration-1000 delay-700 
                ${isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"} origin-left`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceListAbout;
