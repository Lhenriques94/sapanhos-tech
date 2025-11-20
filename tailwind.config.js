/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "sap-bg": "var(--sap-bg)",
        "sap-surface": "var(--sap-surface)",
        "sap-foreground": "var(--sap-foreground)",
        "sap-muted": "var(--sap-muted)",
        "sap-border": "var(--sap-border)",
        "sap-gold": "var(--sap-gold)",
        "sap-accent": "var(--sap-accent)",
      },
      boxShadow: {
        "sap-card": "0 18px 45px rgba(0,0,0,0.6)",
        "sap-glow": "0 0 40px rgba(203, 175, 127, 0.35)",
      },
    },
  },
  plugins: [],
};
