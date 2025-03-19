import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    "text-red-500",
    "text-blue-500",
    "text-green-500",
    "text-yellow-500",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: "#335faa",
        black: "#191919",
        white: "#f7f7f7"
      },
    },
  },
  plugins: [],
} satisfies Config;
