import React from "react";
import ContactForm from "../../components/ContactForm";

const Contact = () => {
  return (
    <section
      data-navbg="light"
      className="relative min-h-screen flex items-stretch overflow-hidden bg-white"
    >
      {/* ── MAIN CONTENT AREA (Image + Form) ── */}
      {/* Changed justify-center to justify-end and added md:pr-12 */}
      <div className="relative flex-grow flex items-center justify-end py-24 px-6 md:pr-16 z-10">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2025/08/a3.jpg"
            alt="Contact Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* The White Form Box (Pushed to the Right) */}
        <div className="relative z-10 w-full max-w-2xl bg-white p-8 md:p-14 shadow-2xl rounded-sm animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-10 tracking-tight">
            Get In Touch
          </h2>
          <ContactForm />
        </div>
      </div>

      {/* ── SEPARATE VERTICAL SIDEBAR SECTION ── */}
      <div className="w-12 md:w-16 flex-shrink-0 z-30 flex items-center justify-center border-l border-gray-100 bg-white group/sidebar hover:bg-black transition-all duration-500">
        <span className="[writing-mode:vertical-lr] rotate-180 uppercase tracking-[0.6em] text-[10px] md:text-xs font-bold text-gray-400 group-hover/sidebar:text-white transition-colors duration-500">
          Get In Touch
        </span>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Contact;
