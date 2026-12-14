import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      letterSpacing: {
        eyebrow: "0.28em",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      colors: {
        brand: {
          blue: "#0C3B82",
          orange: "#F47A20",
          grey: "#EDEDED",
          navy: "#071A3D",
          ink: "#040F26",
          gold: "#C9A45C",
          "gold-soft": "#E6D3A8",
          ivory: "#F7F4EE",
        },
      },
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
        allura: ["Allura", "cursive"],
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
