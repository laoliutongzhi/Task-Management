/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: "#0a0a0a",
        card: "rgba(255,255,255,0.04)",
        muted: "#94a3b8",
        borderdark: "rgba(148,163,184,0.25)",
        "electric-blue": "#3b82f6",
        mint: "#34d399",
      },
      boxShadow: {
        glow: "0 0 24px rgba(59,130,246,0.25)",
      },
    },
  },
  plugins: [],
};
