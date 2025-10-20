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
        // Your 4-color scheme
        primary: {
          DEFAULT: "#FDB71C", // Golden yellow for primary buttons
          foreground: "#000000", // Black text on primary
          hover: "#EB9D02", // Hover color
        },
        secondary: {
          DEFAULT: "#F5F5F5", // Light gray secondary background
          foreground: "#000000", // Black text
        },
        accent: {
          DEFAULT: "#402530", // Dark burgundy for primary backgrounds
          foreground: "#FFFFFF", // White text on dark backgrounds
        },
        muted: {
          DEFAULT: "#F5F5F5", // Light gray muted
          foreground: "#666666", // Gray text
        },
        // Custom color utilities
        golden: "#FDB71C",
        "golden-hover": "#EB9D02",
        burgundy: "#402530",
        "light-gray": "#F5F5F5",
        // Background variants
        "bg-primary": "#402530",
        "bg-secondary": "#F5F5F5",
        // Text variants
        "text-on-dark": "#FFFFFF",
        "text-on-light": "#000000",
        "text-muted": "#666666",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-primary": "linear-gradient(135deg, #FDB71C 0%, #EB9D02 100%)",
        "gradient-burgundy": "linear-gradient(135deg, #402530 0%, #2A1A1A 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "bounce-gentle": "bounceGentle 2s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        bounceGentle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
