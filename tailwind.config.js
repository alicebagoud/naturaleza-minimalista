/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        arena: {
          claro: "#fbf7f0",
          DEFAULT: "#f2eadc",
          oscuro: "#d8c7ab",
        },
        tierra: {
          claro: "#8c583a",
          DEFAULT: "#5c3a21",
          oscuro: "#3b2312",
        },
        musgo: {
          claro: "#6f7d5c",
          DEFAULT: "#4f5d3e",
          oscuro: "#364129",
        },
      },
    },
  },
  plugins: [],
};
