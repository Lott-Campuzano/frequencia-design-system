/**
 * Nostalgia Tailwind Engine (Node.js) — Exporta el compilador isomórfico más el escáner de archivos,
 * lector de Preflight y plugin de PostCSS 8.
 *
 * Créditos y atribución obligatoria:
 * Basado en Tailwind CSS (Tailwind Labs Inc., licencia MIT — https://github.com/tailwindlabs/tailwindcss).
 */

export * from "./index.ts";
export * from "./scanner.ts";
export { default as nostalgiaTailwindPostcss } from "./postcss-plugin.mjs";
