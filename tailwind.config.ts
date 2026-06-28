import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        mist: "#F4F6F8",
        ink: "#0E1B2E",
        navy: {
          50: "#EAF0F7",
          100: "#CFDCEC",
          400: "#2C4A6E",
          500: "#1B3454",
          700: "#10223D",
          900: "#0A1626",
        },
        gold: {
          50: "#FDF3E2",
          100: "#FBE8C9",
          400: "#F0B24E",
          500: "#E8A33D",
          600: "#C9842A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        cta: "0 12px 28px -8px rgba(16, 34, 61, 0.45)",
        card: "0 1px 0 rgba(14,27,46,0.05), 0 10px 28px -14px rgba(14,27,46,0.16)",
        seal: "0 0 0 4px rgba(232,163,61,0.12)",
      },
      keyframes: {
        pulseSlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        liftRise: {
          "0%": { transform: "scaleY(0)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(1)", transformOrigin: "bottom" },
        },
      },
      animation: {
        "pulse-slow": "pulseSlow 2.4s ease-in-out infinite",
        "lift-rise": "liftRise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
