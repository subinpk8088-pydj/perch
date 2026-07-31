/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F5F4F0",
        graphite: "#1D1D1B",
        steel: "#4A6670",
        oak: "#B8926A",
        mustard: "#D1A054",
      },
      fontFamily: {
        display: ["'Unbounded'", "sans-serif"],
        body: ["'Karla'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
