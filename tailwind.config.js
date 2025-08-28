/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: require('tailwindcss/colors').slate,
        indigo: require('tailwindcss/colors').indigo,
      }
    },
  },
  plugins: [],
};
