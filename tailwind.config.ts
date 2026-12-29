import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        accent2: "rgb(var(--accent2) / <alpha-value>)",
        soft: "rgb(var(--soft) / <alpha-value>)",
        onaccent: "rgb(var(--onaccent) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--display)", "Georgia", "serif"],
      },
      boxShadow: {
        paper: "0 1px 2px rgb(27 26 23 / .06), 0 12px 28px -12px rgb(27 26 23 / .22)",
        lift: "0 2px 4px rgb(27 26 23 / .08), 0 26px 50px -20px rgb(27 26 23 / .32)",
        stamp: "3px 4px 0 rgb(27 26 23 / .9)",
      },
      borderRadius: {
        paper: "1.35rem",
      },
    },
  },
  plugins: [],
};

export default config;
