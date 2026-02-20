import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#080808",
        charcoal: "#111111",
        graphite: "#1a1a1a",
        gold: "#c6a66b",
        "gold-soft": "#f2dfb4",
        ivory: "#f8f5ef",
        ember: "#8d1f2c",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
        serif: ["var(--font-cormorant)", "serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(198, 166, 107, 0.2)",
      },
      backgroundImage: {
        "gold-fade":
          "radial-gradient(circle at 50% 0%, rgba(198, 166, 107, 0.22), transparent 58%)",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
