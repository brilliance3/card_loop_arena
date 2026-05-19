/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        arena: {
          bg: "#0b0a1a",
          panel: "#1a1733",
          panelLight: "#26224a",
          accent: "#a78bfa",
          gold: "#facc15",
          attack: "#ef4444",
          defend: "#3b82f6",
          skill: "#a855f7",
          poison: "#22c55e",
        },
      },
      fontFamily: {
        display: ["'Cinzel'", "serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 6px 18px rgba(0, 0, 0, 0.6)",
        glow: "0 0 18px rgba(167, 139, 250, 0.45)",
      },
      keyframes: {
        floatUp: {
          "0%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(-40px)", opacity: "0" },
        },
      },
      animation: {
        floatUp: "floatUp 0.9s ease-out forwards",
      },
    },
  },
  plugins: [],
};
