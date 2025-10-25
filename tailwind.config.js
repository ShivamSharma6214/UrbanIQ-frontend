/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "day-bg": "#F5F5DC",       // Beige
        "night-bg": "#2C1A0F",     // Dark coffee brown
        "day-card": "#D2B48C",     // Light tan
        "night-card": "#5C4033",   // Dark leather brown
        "primary-btn": "#8B4513",  // Saddle brown
        "secondary-btn": "#8B4513",
        "secondary-btn-dark": "#222222",
        "day-input": "#FDF5E6",
        "night-input": "#3A2A1C",
        "day-text": "#5C4033",
        "night-text": "#D2B48C",
      },
    },
  },
  plugins: [],
};
