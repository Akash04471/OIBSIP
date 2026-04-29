/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0f172a",
        secondary: "#1e293b",
        accent: "#3b82f6",
        "accent-light": "#60a5fa",
        gold: "#f59e0b",
        "gold-dark": "#d97706",
      },
      fontFamily: {
        sora: ["Sora", "sans-serif"],
        "dm-sans": ["DM Sans", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "fade-up-1": "fadeUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s forwards",
        "fade-up-2": "fadeUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards",
        "fade-up-3": "fadeUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s forwards",
        shimmer: "shimmer 3s infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
        "slide-in": "slideIn 0.5s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(59, 130, 246, 0.5)" },
          "50%": { boxShadow: "0 0 40px rgba(59, 130, 246, 0.8)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        slideIn: {
          "0%": { transform: "translateX(-100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
