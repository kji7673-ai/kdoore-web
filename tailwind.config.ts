import type { Config } from "tailwindcss";

/**
 * NOTE: This project uses Tailwind CSS v4 (`@tailwindcss/postcss`), where
 * `src/app/(app)/globals.css` (`@theme`) is the Single Source of Truth for all
 * design tokens. Keep this config synchronized with `globals.css` for editor
 * tooling and compatibility only; do not introduce unaligned or Material tokens.
 */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      animation: {
        marquee: "marquee 30s linear infinite",
        "marquee-reverse": "marquee-reverse 30s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      colors: {
        brand: "#0A2540",
        "brand-light": "#1A365D",
        "brand-vivid": "#0055CC",
        "brand-sky": "#EBF8FF",
        accent: "#0F6A37",
        "accent-warm": "#F48C26",
        "accent-light": "#F7FAFC",

        "apple-primary": "#0055CC",
        "apple-primary-focus": "#003D99",
        "apple-primary-on-dark": "#63B3ED",
        "apple-ink": "#1D1D1F",
        "apple-body": "#1D1D1F",
        "apple-body-on-dark": "#FFFFFF",
        "apple-body-muted": "#CBD5E1",
        "apple-ink-muted-80": "#4A5568",
        "apple-ink-muted-60": "#525E70",
        "apple-ink-muted-48": "#525E70",
        "apple-divider-soft": "#E2E8F0",
        "apple-hairline": "#CBD5E0",
        "apple-canvas": "#FFFFFF",
        "apple-canvas-parchment": "#F5F5F7",
        "apple-surface-pearl": "#FAFAFC",
        "apple-surface-tile-1": "#0A2540",
        "apple-surface-tile-2": "#1A365D",
        "apple-surface-tile-3": "#2A4365",
        "apple-surface-black": "#0A192F",
        "apple-surface-chip-translucent": "#D2D2D7",
      },
      borderRadius: {
        "apple-none": "0px",
        "apple-xs": "5px",
        "apple-sm": "8px",
        "apple-md": "11px",
        "apple-lg": "18px",
        "apple-pill": "9999px",
        "apple-full": "9999px",
      },
      spacing: {
        "margin-desktop": "80px",
        "container-max": "1440px",
        "section-gap": "120px",
        gutter: "24px",
        "apple-section": "80px",
      },
      fontFamily: {
        sans: [
          '"Pretendard Variable"',
          '"Pretendard"',
          '"Apple SD Gothic Neo"',
          '"Noto Sans KR"',
          '"Malgun Gothic"',
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
      fontSize: {
        "apple-hero-display": ["clamp(2.125rem, 4.5vw, 3.5rem)", { lineHeight: "1.1", letterSpacing: "-0.025em", fontWeight: "700" }],
        "apple-display-lg": ["clamp(1.75rem, 3.5vw, 2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "700" }],
        "apple-display-md": ["clamp(1.5rem, 2.6vw, 2.125rem)", { lineHeight: "1.3", letterSpacing: "-0.015em", fontWeight: "600" }],
        "apple-lead": ["clamp(1.125rem, 2vw, 1.5rem)", { lineHeight: "1.45", letterSpacing: "-0.01em", fontWeight: "400" }],
        "apple-lead-airy": ["clamp(1.0625rem, 1.8vw, 1.375rem)", { lineHeight: "1.55", letterSpacing: "0em", fontWeight: "400" }],
        "apple-tagline": ["clamp(1.125rem, 1.8vw, 1.3125rem)", { lineHeight: "1.3", letterSpacing: "-0.01em", fontWeight: "600" }],
        "apple-body-strong": ["1.0625rem", { lineHeight: "1.4", letterSpacing: "-0.015em", fontWeight: "600" }],
        "apple-body": ["1.0625rem", { lineHeight: "1.6", letterSpacing: "-0.015em", fontWeight: "400" }],
        "apple-caption": ["0.875rem", { lineHeight: "1.5", letterSpacing: "-0.01em", fontWeight: "400" }],
        "apple-caption-strong": ["0.875rem", { lineHeight: "1.4", letterSpacing: "-0.01em", fontWeight: "600" }],
        "apple-fine-print": ["0.75rem", { lineHeight: "1.4", letterSpacing: "-0.01em", fontWeight: "400" }],
        "apple-nav-link": ["0.8125rem", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "500" }],
      },
    },
  },
  plugins: [],
};

export default config;
