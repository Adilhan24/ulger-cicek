import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: "#F6E8EA",
        clay: "#D8B4A0",
        moss: "#506D4E",
        cream: "#FFFDF9",
        ink: "#2B2B2B",
        muted: "#6B6B6B",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-poppins)", "sans-serif"],
      },
      maxWidth: {
        content: "1440px",
      },
      keyframes: {
        floatY: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(3deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-30px)" },
        },
        shine: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        drawLine: {
          to: { strokeDashoffset: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "floatY 6s ease-in-out infinite",
        "float-slow": "floatSlow 9s ease-in-out infinite",
        shine: "shine 2.5s linear infinite",
        marquee: "marquee 30s linear infinite",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(43,43,43,0.18)",
        glow: "0 0 40px rgba(216,180,160,0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
export default config;
