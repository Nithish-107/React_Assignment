import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        heading: ["Poppins", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#10b981", // emerald green
          light: "#34d399",
          dark: "#059669",
        },
      },
      boxShadow: {
        soft: "0 4px 12px rgba(0,0,0,0.08)",
        glow: "0 0 15px rgba(16,185,129,0.4)",
      },
      borderRadius: {
        pro: "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
