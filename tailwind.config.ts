import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff8ed",
          100: "#ffefd4",
          200: "#ffd9a7",
          300: "#ffbe6f",
          400: "#ff9c38",
          500: "#ff7e11",
          600: "#f06007",
          700: "#c74608",
          800: "#9e3910",
          900: "#7f3111"
        },
        ink: "#1f2a37"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(20, 22, 30, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
