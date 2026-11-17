import React from "react";

const ContactForm = () => {
  const inputStyle =
    "w-full bg-[#f4f4f4] border-none py-4 px-4 text-sm focus:ring-2 focus:ring-gray-200 outline-none transition-all placeholder:text-gray-400";
  const labelStyle =
    "block text-[11px] font-bold uppercase tracking-widest text-gray-700 mb-2";

  return (
    <form className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* First Name */}
        <div>
          <label className={labelStyle}>First Name *</label>
          <input
            type="text"
            placeholder="First Name"
            className={inputStyle}
            required
          />
        </div>

        {/* Last Name */}
        <div>
          <label className={labelStyle}>Last Name *</label>
          <input
            type="text"
            placeholder="Last Name"
            className={inputStyle}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Email */}
        <div>
          <label className={labelStyle}>Email Address *</label>
          <input
            type="email"
            placeholder="Email Address"
            className={inputStyle}
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className={labelStyle}>Phone No *</label>
          <input
            type="tel"
            placeholder="Phone No"
            className={inputStyle}
            required
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label className={labelStyle}>I would like to discuss *</label>
        <textarea
          rows="5"
          placeholder="Your Message"
          className={`${inputStyle} resize-none`}
          required
        ></textarea>
      </div>

      {/* Submit Button */}
      <div className="pt-4 flex justify-center items-center">
        <button
          type="submit"
          className="bg-[#333333]  text-white text-[11px] font-bold uppercase tracking-[0.2em] px-10 py-4 hover:bg-black transition-colors duration-300 shadow-lg"
        >
          Send Message
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
