/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0B1F3A",
          900: "#102A4C",
          800: "#14345F",
        },
        softBlue: {
          50: "#F2F8FF",
          100: "#E3F0FF",
          200: "#C6E1FF",
          300: "#92C7F7",
          500: "#4B9BE8",
        },
      },
      boxShadow: {
        soft: "0 18px 45px rgba(16, 42, 76, 0.08)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
