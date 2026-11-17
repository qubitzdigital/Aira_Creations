import React from "react";
import { Camera, Film, Users, Heart } from "lucide-react";

const OfferServices = () => {
  const services = [
    {
      id: "01",
      title: "Photography Services",
      description:
        "Our photography services are designed to capture the moments that matter most authentically, artistically, and timelessly, from romantic couple portraits to meaningful pre-wedding sessions and full-scale wedding day coverage.",
      icon: <Camera className="w-8 h-8 text-gray-500" />,
    },
    {
      id: "02",
      title: "Cinematic Videography",
      description:
        "Experience storytelling at its finest through our cinematic videography. Each film we create is carefully directed, edited, and crafted to reflect your journey with depth and emotion from beautifully shot love stories.",
      icon: <Film className="w-8 h-8 text-gray-500" />,
    },
    {
      id: "03",
      title: "Event Coverage",
      description:
        "Comprehensive coverage for your special events. We ensure every detail, from the grand entrance to the quietest emotions, is documented with a professional eye and creative flair to ensure lasting memories.",
      icon: <Users className="w-8 h-8 text-gray-500" />,
    },
    {
      id: "04",
      title: "Couple & Portraits",
      description:
        "Dedicated sessions focusing on the chemistry between you and your partner. We create a comfortable environment to capture natural expressions and intimate moments in stunning professional locations.",
      icon: <Heart className="w-8 h-8 text-gray-500" />,
    },
  ];

  return (
    <section className="py-24 bg-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            What We Offer
          </h2>
          <div className="w-16 h-1 bg-gray-200 mx-auto rounded-full" />
        </div>

        {/* Services Grid - Fixed 2 columns for professional spacing */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16">
          {services.map((service) => (
            <div
              key={service.id}
              className="relative group p-8 md:p-12 bg-gray-50/40 border border-transparent hover:border-gray-100 hover:bg-white hover:shadow-2xl transition-all duration-500 ease-in-out rounded-sm"
            >
              <div className="flex flex-col md:flex-row items-start gap-8 relative z-10">
                {/* Icon Circle */}
                <div className="flex-shrink-0 w-20 h-20 rounded-full border border-gray-200 flex items-center justify-center bg-white group-hover:border-gray-900 group-hover:scale-110 transition-all duration-500">
                  {service.icon}
                </div>

                {/* Content Area */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-5 uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-[16px] max-w-md font-light">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Background Number Accent - matching '01', '02' style */}
              <span className="absolute bottom-[-10px] right-6 text-[130px] font-extrabold text-gray-200/30 select-none pointer-events-none group-hover:text-gray-300/20 transition-colors duration-500">
                {service.id}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfferServices;
