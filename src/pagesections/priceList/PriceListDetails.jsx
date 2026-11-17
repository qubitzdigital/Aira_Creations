import React, { useEffect, useState, useRef } from "react";

const pricingPackages = [
  {
    id: 1,
    name: "Standard",
    price: "$1100",
    image:
      "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738976/IMG_1734_lznhnu.png",
    features: [
      "1 Photographer (3-4 Hours)",
      "1 Videographer (3-4 Hours)",
      "150-200 Edited Pictures",
      "1-1.5 hours Edited Video",
      "2-3 Minutes Highlights",
      "Wedding Album 12x18 Inches (30Sheets)",
    ],
  },
  {
    id: 2,
    name: "Premium",
    price: "$1700",
    image:
      "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738974/IMG_1745_eptlwu.png",
    features: [
      "2 Photographers (3-4 Hours)",
      "2 Videographers (3-4 Hours)",
      "200-300 Edited Pictures",
      "30-40 minutes Edited Video",
      "2-3 Minutes Highlights",
      "Drone | Candid Videography",
      "Wedding Album 14x22 Inches (30Sheets)",
    ],
  },
  {
    id: 3,
    name: "Pre Shoot Session",
    price: "$400",
    image:
      "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738950/IMG_1762_qa4shf.png",
    features: [
      "1 Photographer (2-3 Hours)",
      "1 Videographer",
      "30-60 Edited Pictures",
      "1 Reel (30-45 Sec)",
      "2-3 minutes Edited Videos",

      "Additional Services",
      "Drone - $100",
      "Additional Reels - $25 / per Reel",
    
    ],
  },
  {
    id: 4,
    name: "Standard Wedding Package",
    price: "$2000",
    image:
      "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738976/IMG_1734_lznhnu.png",
    features: [
      "Wedding Day",
       "2 Photographers (8-9 Hours)",
      "2 Videographers (8-9 Hours)",
      "400-800 Edited Pictures",
      "1-1.5 hours Edited Video",
      "2-3 Minutes Highlights",


      "Wedding Pre-Shoot",
      "1 Photographer (2-3 Hours)",
      "1 Videographer",
      "30-60 Edited Pictures",
      "1 Reel (30-45 Sec)",
      "2-3 minutes Edited Videos",


      "Wedding Album",
      "14x22 Inches Album (30Sheets)",
    ],
  },
  {
    id: 5,
    name: "Premium Wedding Package",
    price: "$3000",
    image:
      "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738974/IMG_1745_eptlwu.png",
    features: [
             "Wedding Day",
       "2 Photographers (8-9 Hours)",
      "2 Videographers (8-9 Hours)",
      "400-800 Edited Pictures",
      "1-1.5 hours Edited Video",
      "2-3 Minutes Highlights",
      "Drone | Candid Videography | 3 Reels",

      "Wedding Pre-Shoot (2 Sessions)",
      "1 Photographer (2-3 Hours)",
      "1 Videographer",
      "30-60 Edited Pictures",
      "1 Reel (30-45 Sec)",
      "2-3 minutes Edited Videos",


      "Wedding Pre Events (2 Events)",
      "1 Photographer (2 Hours)",
      "1 Videographer (2 Hours)",


      "Wedding Album",
      "16x24 Inches Album (30Sheets)",
      
    ],
  },
  {
    id: 6,
    name: "Premium Wedding & Reception",
    price: "$4500",
    image:
      "https://res.cloudinary.com/dtqsjarsl/image/upload/v1776738950/IMG_1762_qa4shf.png",
    features: [
        "Wedding Day",
       "2 Photographers (8-9 Hours)",
      "2 Videographers (8-9 Hours)",
      "400-800 Edited Pictures",
      "1-1.5 hours Edited Video",
      "2-3 Minutes Highlights",
      "Drone | Candid Videography",

      "Wedding Reception",
       "2 Photographers (5-6 Hours)",
      "2 Videographers (5-6 Hours)",
      "200-300 Edited Pictures",
      "30-40 minutes Edited Video",
      "1-2 Minutes Highlights",

      "Wedding Pre-Shoot (2 Sessions)",
      "1 Photographer (2-3 Hours)",
      "1 Videographer",
      "30-60 Edited Pictures",
      "1 Reel (30-45 Sec)",
      "2-3 minutes Edited Videos",

      "Wedding Pre Events (2 Events)",
      "1 Photographer (2 Hours)",
      "1 Videographer (2 Hours)",

      "Album",
      "Wedding - 16x24 Inches Album (30Sheets)",
      "Reception - 16x24 Inches Album (30 Sheets)",
    
    ],
  },
];

const PriceListDetails = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Trigger when the cards section starts entering the screen
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }, // Triggers early for a smoother feel
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden font-sans">
      {/* ── TOP SECTION: CINEMATIC BACKGROUND ── */}
      <div className="relative h-[60vh] bg-black flex flex-col items-center justify-center text-center px-6">
        <img
          src="https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2025/08/a4.jpg"
          alt="Transparent Pricing"
          className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="relative z-10 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Transparent Pricing, Timeless Value
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Our pricing is transparent and tailored to reflect the creativity
            and care behind every project. With AIRAA, you invest in more than
            photos—you invest in meaningful, lasting visuals.
          </p>
        </div>
      </div>

      {/* ── PRICING CARDS SECTION (Observed for Scroll) ── */}
      <div
        ref={sectionRef}
        className="relative -mt-32 z-20 max-w-7xl mx-auto px-6 pb-24"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPackages.map((pkg, index) => (
            <div
              key={pkg.id}
              /* Dynamic Classes:
                 1. Starts at translate-y-24 (hidden below)
                 2. Transitions to translate-y-0 when isVisible is true
                 3. 'delay' is staggered based on the index (0ms, 200ms, 400ms)
              */
              style={{
                transitionDelay: isVisible ? `${index * 200}ms` : "0ms",
              }}
              className={`bg-white shadow-2xl rounded-sm overflow-hidden flex flex-col transition-all duration-1000 ease-out 
                ${isVisible ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"}
                hover:-translate-y-4 group`}
            >
              {/* Package Image (Grayscale) */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                />
                <div className="absolute bottom-0 left-0 bg-[#222] text-white px-6 py-2 text-xs font-bold uppercase tracking-widest">
                  {pkg.name}
                </div>
              </div>

              {/* Package Details */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-gray-900 font-bold text-lg mb-6 uppercase tracking-wider">
                  Includes
                </h3>

                <ul className="space-y-4 mb-10 flex-grow">
                  {pkg.features.map((feature, fIndex) => (
                    <li
                      key={fIndex}
                      className="flex items-start gap-3 text-gray-500 text-sm leading-snug"
                    >
                      <span className="text-gray-900 mt-1">▶</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-gray-100 mt-auto">
                  <span className="text-4xl font-bold text-gray-900">
                    {pkg.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PriceListDetails;
