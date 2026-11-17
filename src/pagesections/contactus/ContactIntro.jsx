import React from "react";
import ContactForm from "../../components/ContactForm";

const contactDetails = [
  {
    icon: "📍",
    label: "Address",
    value: "71, Thiruganansampanthar Street, Trincomalee",
    href: null,
  },
  {
    icon: "✉",
    label: "Email",
    value: "airaa@gmail.com",
    href: "mailto:airaa@gmail.com",
  },
  {
    icon: "📞",
    label: "Phone",
    value: "+94 779 267 681",
    href: "tel:+94779267681",
  },
];

const ContactIntro = () => {
  return (
    <div>
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left – info + image */}
          <div>
            <div className="overflow-hidden aspect-[4/3] mb-10">
              <img
                src="https://darkslateblue-skunk-327161.hostingersite.com/wp-content/uploads/2025/08/b4.jpg"
                alt="Contact AIRAA"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Right – form */}
          <div>
            <h3 className="font-display text-2xl text-charcoal mb-2">
              Don't Hesitate.
            </h3>
            <p className="text-muted font-body text-base leading-relaxed mb-8">
              Contact us if you have any questions or concerns. We'll be happy
              to make a cool shot or to process your raw footage.
            </p>

            <div className="space-y-6">
              {contactDetails.map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold flex items-center justify-center text-gold text-sm flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="text-gold text-[10px] tracking-widest uppercase font-sans mb-1">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-charcoal font-sans text-sm hover:text-gold transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-charcoal font-sans text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-10 flex gap-4">
              {["Instagram", "Facebook", "YouTube"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="border border-charcoal/20 text-charcoal/60 hover:border-gold hover:text-gold text-[10px] tracking-widest uppercase font-sans px-4 py-2 transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="bg-white p-10 shadow-sm">
        <ContactForm title="Drop Us a Line" />
      </div>
    </div>
  );
};

export default ContactIntro;
