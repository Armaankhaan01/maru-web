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
        maru: {
          primary: "#1E5631",
          accent: "#D4A017",
          bg: "#FAF8F5",
          surface: "#FFFFFF",
          border: "#E6E2DA",
          text: "#1A1A1A",
          muted: "#5F6660",
          error: "#C53030",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
