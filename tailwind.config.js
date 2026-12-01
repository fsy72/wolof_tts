/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['Manrope', 'sans-serif'],
        mono: ['Manrope', 'sans-serif'],
      },
      colors: {
        slate: {
          850: '#131b2e',
          950: '#070a12',
        },
      },
    },
  },
  plugins: [],
};
