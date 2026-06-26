/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f3faf8",
          100: "#d6f0eb",
          500: "#249b86",
          600: "#1b7d6d",
          700: "#176459",
        },
        ink: "#17201f",
      },
      boxShadow: {
        soft: "0 18px 45px rgba(23, 32, 31, 0.08)",
      },
    },
  },
  plugins: [],
};
