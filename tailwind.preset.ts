/**
 * Preset reutilizable de Tailwind CSS para `@lott-campuzano/frequencia-design-system`.
 *
 * Conecta las variables CSS reactivas (Claro/Oscuro, presets, acento WCAG AA,
 * transparencias y tipografías) directamente a las utilidades de Tailwind.
 */
const frequenciaTailwindPreset = {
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
        signal: "rgb(var(--signal-rgb) / <alpha-value>)",
        acid: "rgb(var(--acid-rgb) / <alpha-value>)",
        live: "rgb(var(--live-rgb) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", '"Times New Roman"', "Times", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      borderRadius: {
        fq: "var(--fq-radius)",
        "fq-btn": "var(--fq-radius-btn)",
      },
    },
  },
};

export default frequenciaTailwindPreset;
