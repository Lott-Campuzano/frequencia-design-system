/**
 * Nostalgia UI — Preset de Nostalgia Tailwind Engine (réplica interna de Tailwind CSS).
 * Conecta las variables CSS reactivas a `data-theme`, `data-font-preset`, `data-mode`,
 * `--ui-opacity`, `--ui-radius` y `--ui-radius-media`. Sin dependencia externa de `tailwindcss`.
 *
 * Créditos y atribución obligatoria:
 * Basado en Tailwind CSS (Tailwind Labs Inc., licencia MIT — https://github.com/tailwindlabs/tailwindcss).
 */
import type { NostalgiaTailwindConfig } from "./engines/tailwind/types.ts";

const nostalgiaTailwindPreset: Partial<NostalgiaTailwindConfig> = {
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink-rgb) / <alpha-value>)",
        paper: "rgb(var(--paper-rgb) / <alpha-value>)",
        "paper-dim": "rgb(var(--paper-dim-rgb) / <alpha-value>)",
        surface: "rgb(var(--surface-rgb) / <alpha-value>)",
        "surface-2": "rgb(var(--surface-2-rgb) / <alpha-value>)",
        "surface-3": "rgb(var(--surface-3-rgb) / <alpha-value>)",
        line: "rgb(var(--line-rgb) / <alpha-value>)",
        "line-strong": "rgb(var(--line-strong-rgb) / <alpha-value>)",
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
        live: "rgb(var(--live-rgb) / <alpha-value>)",
        signal: "rgb(var(--signal-rgb) / <alpha-value>)",
        acid: "rgb(var(--acid-rgb) / <alpha-value>)",
      },
      borderRadius: {
        ui: "var(--ui-radius)",
        "ui-btn": "var(--ui-radius-btn)",
        "ui-media": "var(--ui-radius-media)",
      },
      fontFamily: {
        display: ["var(--font-display)", '"Times New Roman"', "Times", "Georgia", "serif"],
        sans: ["var(--font-sans)", '"Inter"', "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      keyframes: {
        pulseLive: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.85)" },
        },
      },
      animation: {
        "pulse-live": "pulseLive 1.8s ease-in-out infinite",
      },
    },
  },
};

export default nostalgiaTailwindPreset;
