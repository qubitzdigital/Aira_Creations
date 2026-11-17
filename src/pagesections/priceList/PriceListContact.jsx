import React from "react";
import ContactForm from "../../components/ContactForm";

const PriceListContact = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="section-label text-3xl text-black font-bold">
            Drop Us a Line
          </span>
        </div>
        <ContactForm title="Drop Us a Line" />
      </div>
    </section>
  );
};

export default PriceListContact;
