/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#0D0D0F",
          card: "#1A1A1E",
          card2: "#242428",
          border: "#2A2A2E",
        },
        accent: {
          blue: "#3B82F6",
          orange: "#F97316",
          green: "#22C55E",
          red: "#EF4444",
        },
      },
    },
  },
  plugins: [],
};
