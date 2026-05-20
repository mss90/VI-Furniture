/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
      },
      colors: {
        gold: {
          50: "#fff8e7",
          100: "#fdecbf",
          200: "#f3d57e",
          300: "#e6bd54",
          400: "#caa14a",
          500: "#a98238",
          600: "#7d5f25",
        },
        ink: {
          900: "#070707",
          800: "#0d0d0e",
          700: "#141416",
          600: "#1c1c20",
          500: "#26262c",
        },
      },
      animation: {
        "glow-pulse": "glowPulse 4s ease-in-out infinite",
        "float-slow": "floatSlow 9s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
        "marquee": "marquee 40s linear infinite",
      },
      keyframes: {
        glowPulse: {
          "0%, 100%": { opacity: 0.55, transform: "scale(1)" },
          "50%": { opacity: 1, transform: "scale(1.08)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-18px,0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-300% 0" },
          "100%": { backgroundPosition: "300% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
