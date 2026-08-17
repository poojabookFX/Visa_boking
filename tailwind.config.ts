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
        ink: {
          DEFAULT: "#122A4B",
          950: "#0A1830",
          900: "#0F2340",
          800: "#14315A",
          700: "#1C4174",
        },
        paper: {
          DEFAULT: "#F5F5F0",
          dim: "#ECEBE3",
        },
        coral: {
          DEFAULT: "#E1592C",
          600: "#C94A21",
          50: "#FDEEE7",
        },
        teal: {
          DEFAULT: "#1F7A6C",
          50: "#E7F3F0",
        },
        gold: {
          DEFAULT: "#BD8F2A",
          50: "#F8F0DD",
        },
        line: "#D9D6C9",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["'Plus Jakarta Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
