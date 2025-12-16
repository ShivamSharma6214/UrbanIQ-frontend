/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "civic-bg-main": "#0F172A",
        "civic-bg-surface": "#111827",
        "civic-bg-navbar": "#020617",
        "civic-text-primary": "#E5E7EB",
        "civic-text-secondary": "#9CA3AF",
        "civic-text-muted": "#6B7280",
        "civic-accent-primary": "#2563EB",
        "civic-accent-success": "#16A34A",
        "civic-accent-warning": "#D97706",
        "civic-accent-danger": "#DC2626",
        "civic-border": "#1F2937",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
