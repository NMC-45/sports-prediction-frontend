import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#05070d",
          900: "#0a0e1a",
          800: "#0f1424",
          700: "#161c30",
          600: "#1f2740",
        },
        gold: {
          400: "#f5d27a",
          500: "#e6b94a",
          600: "#c69a2c",
        },
        emerald: {
          glow: "#22d39a",
        },
        crimson: {
          glow: "#ff5577",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "radial-gold":
          "radial-gradient(circle at 30% 20%, rgba(230,185,74,0.18), transparent 55%)",
        "radial-emerald":
          "radial-gradient(circle at 80% 80%, rgba(34,211,154,0.14), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(230,185,74,0.45)",
        "glow-emerald": "0 0 40px -10px rgba(34,211,154,0.5)",
        elite:
          "0 1px 0 rgba(255,255,255,0.06) inset, 0 30px 60px -30px rgba(0,0,0,0.7)",
      },
      animation: {
        shimmer: "shimmer 2.4s linear infinite",
        pulseSoft: "pulseSoft 2.6s ease-in-out infinite",
        rise: "rise 0.6s ease-out both",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseSoft: {
          "0%,100%": { opacity: "0.9" },
          "50%": { opacity: "0.4" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
