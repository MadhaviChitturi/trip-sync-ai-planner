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
        navy: {
          950: "#050814",
          900: "#080D1F",
          850: "#0D1630",
          800: "#131F3F",
          700: "#1C2D5A",
          600: "#273D77",
        },
        charcoal: {
          950: "#0A0E17",
          900: "#111726",
          800: "#1B2338",
          700: "#27324D",
        },
        gold: {
          300: "#FBE6AC",
          400: "#F3CD75",
          500: "#E2B15E",
          600: "#C69340",
          700: "#9E722C",
        },
        coral: {
          400: "#F28F79",
          500: "#E06D53",
          600: "#C15138",
        },
        sky: {
          50: "#F0F9FF",
          100: "#E0F2FE",
          200: "#BAE6FD",
          300: "#7DD3FC",
          400: "#38BDF8",
          500: "#0EA5E9",
          600: "#0284C7",
        },
        pink: {
          50: "#FDF2F8",
          100: "#FCE7F3",
          200: "#FBCFE8",
          300: "#F9A8D4",
          400: "#F472B6",
          500: "#EC4899",
          600: "#DB2777",
        },
        mint: {
          50: "#F0FDF4",
          100: "#DCFCE7",
          200: "#BBF7D0",
          300: "#86EFAC",
          400: "#4ADE80",
          500: "#22C55E",
          600: "#16A34A",
        },
        lavender: {
          50: "#FAF5FF",
          100: "#F3E8FF",
          200: "#E9D5FF",
          300: "#D8B4FE",
          400: "#C084FC",
          500: "#A855F7",
        },
        peach: {
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
        },
        surface: {
          subtle: "rgba(255, 255, 255, 0.6)",
          card: "rgba(255, 255, 255, 0.85)",
          cardHover: "rgba(255, 255, 255, 0.95)",
          border: "rgba(255, 255, 255, 0.7)",
          borderHover: "rgba(56, 189, 248, 0.4)",
        },
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "radial-pastel": "radial-gradient(circle at 50% 30%, rgba(186, 230, 253, 0.4) 0%, rgba(252, 231, 243, 0.25) 50%, transparent 80%)",
        "radial-mint": "radial-gradient(circle at 50% 50%, rgba(220, 252, 231, 0.5) 0%, transparent 70%)",
        "gradient-pastel": "linear-gradient(135deg, #E0F2FE 0%, #FCE7F3 50%, #DCFCE7 100%)",
        "gradient-pastel-btn": "linear-gradient(135deg, #38BDF8 0%, #F472B6 50%, #34D399 100%)",
        "gradient-pastel-btn-hover": "linear-gradient(135deg, #0EA5E9 0%, #EC4899 50%, #22C55E 100%)",
      },
      boxShadow: {
        "pastel-glow": "0 10px 30px -5px rgba(56, 189, 248, 0.25)",
        "pastel-glow-pink": "0 10px 30px -5px rgba(244, 114, 182, 0.25)",
        "pastel-card": "0 10px 25px -5px rgba(14, 165, 233, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)",
        "pastel-card-hover": "0 20px 35px -10px rgba(56, 189, 248, 0.15), 0 10px 15px -5px rgba(244, 114, 182, 0.1)",
        "card-subtle": "0 10px 30px -10px rgba(0, 0, 0, 0.06)",
      },
      letterSpacing: {
        cinematic: "0.2em",
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};

export default config;
