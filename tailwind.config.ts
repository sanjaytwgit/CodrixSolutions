import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        codrix: {
          bg: "#0b1220",
          card: "#0f172a",
          primary: "#2563eb",
          primaryAlt: "#60a5fa",
          accent: "#22d3ee",
          text: "#e2e8f0",
          muted: "#94a3b8"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(37, 99, 235, 0.25)"
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;

