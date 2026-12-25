/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        surface: "#0a0a0a",
        foreground: "#ffffff",
        muted: "#9e9e9e",
        line: "rgba(255, 255, 255, 0.22)",
        "line-strong": "#ffffff",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};
