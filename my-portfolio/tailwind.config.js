const plugin = require("tailwindcss/plugin");

/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  future: { hoverOnlyWhenSupported: true },
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./public/**/*.svg"],
  theme: {
    extend: {
      colors: {
        bg: token("bg"),
        ink: token("ink"),
        mute: token("mute"),
        faint: token("faint"),
        line: token("line"),
        hi: token("hi"),
        surface: token("surface"),
        "accent-now": token("accent-now"),
        diagram: {
          panel: token("diagram-panel"),
          text: token("diagram-text"),
          water: token("diagram-water"),
        },
        board: {
          panel: token("board-panel"),
          off: token("board-off"),
          1: token("board-1"),
          2: token("board-2"),
          3: token("board-3"),
          4: token("board-4"),
        },
      },
      fontFamily: {
        sans: ["var(--font-roboto-flex)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    plugin(({ addVariant }) => addVariant("no-js", "@media (scripting: none)")),
  ],
};
