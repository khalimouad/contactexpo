import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        // Primary: forest green sampled from contactexpo.net loading splash rgb(38,122,72)
        brand: {
          50: "#eef7f1",
          100: "#d6ecdd",
          200: "#aedaba",
          300: "#7dc294",
          400: "#4ea571",
          500: "#267A48", // primary
          600: "#1f6239",
          700: "#194d2d",
          800: "#143d24",
          900: "#0f2d1b",
        },
        // Accent: Côte d'Ivoire flag orange
        accent: {
          50: "#fff5ec",
          100: "#ffe6cf",
          200: "#ffc99a",
          300: "#ffa75a",
          400: "#ff8a2b",
          500: "#F77F00",
          600: "#d96400",
          700: "#a94c00",
          800: "#7a3700",
          900: "#4f2400",
        },
        ink: {
          50: "#f7f8f8",
          100: "#eceeef",
          200: "#d4d8da",
          300: "#aab1b5",
          400: "#737d83",
          500: "#4d575c",
          600: "#363f43",
          700: "#252c2f",
          800: "#171c1e",
          900: "#0b0e0f",
        },
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-montserrat)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,14,15,0.04), 0 8px 24px rgba(11,14,15,0.06)",
      },
      backgroundImage: {
        "hero-grad": "linear-gradient(120deg, rgba(38,122,72,0.92) 0%, rgba(20,61,36,0.92) 60%, rgba(11,14,15,0.92) 100%)",
        "accent-grad": "linear-gradient(135deg, #F77F00 0%, #d96400 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
