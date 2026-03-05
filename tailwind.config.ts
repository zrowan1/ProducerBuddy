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
        background: "#0D0D0F",
        surface: "#16161A",
        "surface-elevated": "#1E1E24",
        border: "#2A2A35",
        accent: {
          violet: "#7C3AED",
          cyan: "#06B6D4",
          amber: "#F59E0B",
          emerald: "#10B981",
          orange: "#F97316",
          fuchsia: "#D946EF",
        },
        "text-primary": "#F1F0F5",
        "text-secondary": "#8B8B99",
        "text-muted": "#4A4A5A",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
