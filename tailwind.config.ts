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
        primary:      "var(--color-primary)",
        "primary-dark":  "var(--color-primary-dark)",
        "primary-light": "var(--color-primary-light)",
        secondary:    "var(--color-secondary)",
        accent:       "var(--color-accent)",
        bg:           "var(--color-bg)",
        surface:      "var(--color-surface)",
        "surface-2":  "var(--color-surface-2)",
        border:       "var(--color-border)",
        "border-light": "var(--color-border-light)",
        "text-main":  "var(--color-text)",
        muted:        "var(--color-muted)",
        success:      "var(--color-success)",
      },
      fontFamily: {
        primary:   ["var(--font-primary)", "system-ui", "sans-serif"],
        secondary: ["var(--font-secondary)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
        "gradient-hero":    "linear-gradient(135deg, var(--color-bg) 0%, #0d1526 50%, var(--color-bg) 100%)",
        "gradient-radial":  "radial-gradient(ellipse at center, var(--tw-gradient-stops))",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to:   { height: "var(--radix-accordion-content-height)" },
        },
      },
      boxShadow: {
        glow:   "0 0 30px rgba(108, 58, 250, 0.35)",
        "glow-sm": "0 0 15px rgba(108, 58, 250, 0.25)",
        "glow-cyan": "0 0 30px rgba(0, 212, 255, 0.25)",
        card:   "0 4px 24px rgba(0, 0, 0, 0.4)",
        "card-hover": "0 20px 60px rgba(108, 58, 250, 0.2)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
