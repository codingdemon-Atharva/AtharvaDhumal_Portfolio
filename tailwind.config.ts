import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#F8FAFE",
          secondary: "#FFFFFF",
          elevated: "#F0F4FC",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          soft: "#F7F9FE",
          muted: "#EEF2FA",
        },
        accent: {
          primary: "#4B6BFB",
          secondary: "#7B61FF",
          soft: "#EEF2FF",
          lavender: "#F3F0FF",
        },
        ink: {
          DEFAULT: "#0F172A",
          muted: "#475569",
          subtle: "#64748B",
        },
        unveil: {
          sky: "#DBEAFE",
          lavender: "#EDE9FE",
          frost: "#FFFFFF",
        },
        line: {
          DEFAULT: "rgba(15, 23, 42, 0.08)",
          strong: "rgba(15, 23, 42, 0.14)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.08)",
        "card-hover":
          "0 4px 12px rgba(15, 23, 42, 0.05), 0 20px 44px -16px rgba(75, 107, 251, 0.14)",
        glass: "0 10px 34px -18px rgba(15, 23, 42, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
