/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#fbf8f2",
          100: "#f4ecdf",
          200: "#e7d6bc",
          300: "#d3b486",
          400: "#be945e",
          500: "#a87946",
          600: "#835b36",
          700: "#64462c",
          800: "#443021",
          900: "#241811",
          950: "#120b08",
        },
        forest: "#16362f",
        ember: "#8a3412",
        gold: "#c7a03c",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        sans: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        panel: "0 18px 60px rgba(18, 11, 8, 0.22)",
      },
    },
  },
  plugins: [],
};
