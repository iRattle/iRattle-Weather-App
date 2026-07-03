/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#08062B",
        card: "#2B2845",
        "card-soft": "#241F3D",
        secondary: "#39355A",
        primary: "#5666FF",
        "primary-hover": "#6B7AFF",
        muted: "#B8B8C7",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        sans: ['"Inter"', "sans-serif"],
      },
      borderRadius: {
        "4xl": "24px",
      },
    },
  },
  plugins: [],
};
