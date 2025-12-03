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
        primary: "#0A0A1A",
        secondary: "#6366F1",
        accent: "#8B5CF6",
        gold: "#F59E0B",
        success: "#10B981",
        background: "#FFFFFF",
        surface: "#F8F9FA",
        "text-primary": "#1A1A1A",
        "text-secondary": "#6B7280",
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        display: ["Space Grotesk", "Playfair Display", "serif"],
        serif: ["DM Serif Display", "Playfair Display", "serif"],
      },
      fontSize: {
        hero: "80px",
      },
      animation: {
        "gradient": "gradient 8s linear infinite",
        "float": "float 8s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        gradient: {
          "0%, 100%": {
            "background-size": "200% 200%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "33%": { transform: "translateY(-30px) translateX(20px)" },
          "66%": { transform: "translateY(20px) translateX(-20px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

