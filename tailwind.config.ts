import type { Config } from "tailwindcss";

/**
 * Must equal `narrowPhoneMinWidthPx` in ./app/config/layoutViewportBreakpoints.ts (PostCSS cannot
 * reliably import that module from this config).
 */
const narrowPhoneUpScreenMinWidthPx = 420;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./design-system/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        narrowPhoneUp: `${narrowPhoneUpScreenMinWidthPx}px`,
      },
      colors: {
        backgroundPage: "rgb(var(--color-background-page) / <alpha-value>)",
        textPrimary: "rgb(var(--color-text-primary) / <alpha-value>)",
        textSecondary: "rgb(var(--color-text-secondary) / <alpha-value>)",
        textMuted: "rgb(var(--color-text-muted) / <alpha-value>)",
        accentPrimary: "rgb(var(--color-accent-primary) / <alpha-value>)",
        accentSecondary: "rgb(var(--color-accent-secondary) / <alpha-value>)",
        borderDefault: "rgb(var(--color-border-default) / <alpha-value>)",
        surfaceElevated: "rgb(var(--color-surface-elevated) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        full: "var(--radius-full)",
        chip: "var(--radius-chip)",
        control: "var(--radius-control)",
        card: "var(--radius-card)",
        shell: "var(--radius-shell)",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        caseStudyElevated: "var(--shadow-case-study-elevated)",
      },
    },
  },
  plugins: [],
};

export default config;


