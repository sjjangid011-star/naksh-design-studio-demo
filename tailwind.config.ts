import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    borderRadius: {
      none: "0px",
      control: "4px",
    },
    extend: {
      colors: {
        paper: "#F4F2EE",
        "paper-2": "#E9E6DF",
        ink: "#161513",
        "ink-2": "#5E5B54",
        line: "#D5D1C7",
        laterite: "#A8472B",
        wa: "#25D366",
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        body: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        heading: ["var(--font-newsreader)", "Georgia", "serif"],
        serif: ["var(--font-newsreader)", "Georgia", "serif"],
      },
      fontSize: {
        display: [
          "clamp(2.5rem, 1.386rem + 4.571vw, 5.5rem)",
          { lineHeight: "1.02", letterSpacing: "-0.025em", fontWeight: "400" },
        ],
        "h1-inner": [
          "clamp(2.25rem, 1.6rem + 2.667vw, 4rem)",
          { lineHeight: "1.06", letterSpacing: "-0.02em", fontWeight: "400" },
        ],
        h2: [
          "clamp(1.75rem, 1.379rem + 1.524vw, 2.75rem)",
          { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "400" },
        ],
        statement: [
          "clamp(1.5rem, 1.221rem + 1.143vw, 2.25rem)",
          { lineHeight: "1.32", letterSpacing: "-0.015em", fontWeight: "400" },
        ],
        h3: [
          "clamp(1.25rem, 1.157rem + 0.381vw, 1.5rem)",
          { lineHeight: "1.25", letterSpacing: "-0.01em", fontWeight: "500" },
        ],
        body: [
          "clamp(1rem, 0.954rem + 0.19vw, 1.125rem)",
          { lineHeight: "1.58", fontWeight: "400" },
        ],
        caption: [
          "clamp(0.8125rem, 0.789rem + 0.095vw, 0.875rem)",
          { lineHeight: "1.4", fontWeight: "400" },
        ],
      },
      maxWidth: {
        content: "1360px",
      },
      spacing: {
        gutter: "20px",
        "gutter-md": "32px",
        "gutter-lg": "64px",
        "section-sm": "64px",
        "section-lg": "128px",
      },
    },
  },
  plugins: [],
};

export default config;
