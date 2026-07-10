/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.tsx",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Poppins", "sans-serif"],
      },
      colors: {
        "brand-cyan": "#00d9ff",
        "brand-purple": "#b500ff",
        "dark-primary": "#0a0a0a",
        "dark-secondary": "#1a1a2e",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        "text-gradient": "text-gradient 5s ease infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          from: { boxShadow: "0 0 10px #00d9ff, 0 0 20px #00d9ff, 0 0 30px #b500ff" },
          to: { boxShadow: "0 0 20px #b500ff, 0 0 30px #b500ff, 0 0 40px #00d9ff" },
        },
        "text-gradient": {
          to: { backgroundPosition: "200% center" },
        },
      },
    },
  },
  plugins: [],
};