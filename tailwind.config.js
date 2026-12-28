/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Garamond', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
      colors: {
        // warm black of an unlit hall, silk ivory, and the kumkum red of a wedding saree
        ink: '#150e0d',
        ivory: '#f4ede3',
        sand: '#e9ded0',
        gold: { DEFAULT: '#e0946f', deep: '#97382a' },
      },
    },
  },
  plugins: [],
}
