/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        body: ['"Cormorant Garamond"', "serif"],
        sans: ['"Jost"', "sans-serif"],
        custom: ['"Playwrite IE"', "normal"],
      },
      colors: {
        gold: {
          light: "#d4af6e",
          DEFAULT: "#b8954a",
          dark: "#8a6e33",
        },
        cream: "#f9f5ef",
        charcoal: "#1a1a1a",
        muted: "#6b6b6b",
      },
      letterSpacing: {
        widest2: "0.3em",
      },
    },
  },
  plugins: [],
};
