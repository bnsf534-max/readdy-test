const rgb = (name: string) => `rgb(var(--f-${name}) / <alpha-value>)`;
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: rgb("bg"), foreground: rgb("fg"), card: rgb("card"),
        muted: rgb("muted"), "muted-foreground": rgb("muted-fg"),
        border: rgb("border"), primary: rgb("primary"),
        "primary-foreground": rgb("primary-fg"), "brand-deep": rgb("deep"),
      },
      fontFamily: {
        display: ["var(--f-font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--f-font-body)", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Noto Sans", "sans-serif"],
      },
      borderRadius: { card: "var(--f-radius)", btn: "var(--f-radius-btn)", field: "min(var(--f-radius-btn), 12px)" },
      boxShadow: { card: "var(--f-shadow)", lift: "var(--f-shadow-lift)" },
    },
  },
  plugins: [],
};
