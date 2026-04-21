import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#FF6B2B",
        "accent-hover": "#FF8550",
        dark: "#0A0B0F",
        darker: "#111318",
        card: "#16181E",
        border: "#222430",
        steel: "#8899AA",
        body: "#DAD9D9",
      },
      fontFamily: {
        heading: ["var(--font-outfit)", "sans-serif"],
        body: ["var(--font-libre)", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
