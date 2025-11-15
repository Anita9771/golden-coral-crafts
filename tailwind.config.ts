import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        coral: {
          50: "#fff5f2",
          100: "#ffe8e0",
          200: "#ffd1c2",
          300: "#ffb09a",
          400: "#ff8266",
          500: "#ff5c3a",
          600: "#f03d1f",
          700: "#c72d15",
          800: "#9e2818",
          900: "#7f2819",
        },
        gold: {
          50: "#fffef7",
          100: "#fffce0",
          200: "#fff8b3",
          300: "#fff280",
          400: "#ffe84d",
          500: "#ffd700",
          600: "#e6c200",
          700: "#cc9900",
          800: "#b38600",
          900: "#996600",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;

