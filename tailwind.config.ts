import type { Config } from "tailwindcss";
import { tokens } from "./src/styles/tokens";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: tokens.colors.semantic,
      spacing: tokens.spacing,
      borderRadius: tokens.radius,
    },
  },
  plugins: [],
} satisfies Config;
