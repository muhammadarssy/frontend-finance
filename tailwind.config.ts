import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Minimalist color palette
        background: "var(--background)",
        surface: "var(--surface)",
        border: "var(--border)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-muted": "var(--text-muted)",
        // Semantic colors (sparse usage)
        success: "var(--success)",
        danger: "var(--danger)",
        // Standard Tailwind colors for compatibility
        black: "#000000",
        white: "#ffffff",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      spacing: {
        // Generous spacing for minimalist design
      },
      borderRadius: {
        // Minimal border radius
        DEFAULT: "0px",
        sm: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
