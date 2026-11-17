import React from "react";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

const teamMembers = [
  {
    name: "Nirodharan",
    role: "CEO & Founder",
    image:
      "https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2020/10/496539711_9594706303917226_217427571546433342_n-1536x1536.jpg",
  },
  {
    name: "Maria Anderson",
    role: "Manager",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Robert Pattinson",
    role: "Designer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Jonas Blue",
    role: "Assistant",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Chris Hemsworth",
    role: "Assistant",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Julia Anderson",
    role: "Stylist",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
  },
];

const OurTeam = () => {
  return (
    <section className="py-24 bg-white font-sans">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight uppercase">
            We Present Our Team
          </h2>
          <div className="w-12 h-1 bg-gold mx-auto mt-4 rounded-full" />
        </div>

        {/* Staggered Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className={`group flex flex-col items-center transition-all duration-500 ${
                index % 2 !== 0 ? "lg:translate-y-12" : ""
              }`}
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-gray-100 rounded-sm mb-6 shadow-md group-hover:shadow-2xl transition-all duration-500">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />

                {/* Social Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                  <a
                    href="#"
                    className="text-white hover:text-gold transition-colors"
                  >
                    <FaInstagram size={20} />
                  </a>
                  <a
                    href="#"
                    className="text-white hover:text-gold transition-colors"
                  >
                    <FaFacebookF size={18} />
                  </a>
                  <a
                    href="#"
                    className="text-white hover:text-gold transition-colors"
                  >
                    <FaLinkedinIn size={20} />
                  </a>
                </div>
              </div>

              {/* Info Area */}
              <div className="text-center">
                <h3 className="text-lg font-bold text-gray-900 tracking-wide uppercase">
                  {member.name}
                </h3>
                <p className="text-[11px] font-bold text-gray-400 tracking-[0.2em] uppercase mt-1">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
