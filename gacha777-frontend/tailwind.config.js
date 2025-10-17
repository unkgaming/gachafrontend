/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        darkRed: "#400505",
        midRed: "#600707",
        gold: "#ffce4d",
        orange: "#ff8c00",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        gold: "0 0 25px rgba(255, 200, 0, 0.5)",
      },
      animation: {
        pulseGlow: "pulseGlow 1.2s ease-in-out infinite alternate",
      },
      keyframes: {
        pulseGlow: {
          from: { textShadow: "0 0 10px rgba(255,200,0,0.6)" },
          to: { textShadow: "0 0 25px rgba(255,255,150,0.9)" },
        },
      },
    },
  },
  plugins: [],
};
