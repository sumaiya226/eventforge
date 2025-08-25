/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 500: "#00b3a4" },
        accent: { 500: "#7c3aed" }
      },
      boxShadow: { glass: "0 10px 30px rgba(124,58,237,.15)" }
    }
  },
  plugins: [],
};
