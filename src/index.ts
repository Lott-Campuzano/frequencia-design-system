/**
 * Nostalgia UI Core — Exportaciones públicas agnósticas del sistema de diseño.
 * Incluye los motores Fractal, Bokeh, Pigmento, Audaz (reemplazo propio de Framer Motion, licencia MIT),
 * Nostalgia Tailwind Engine (réplica interna de Tailwind CSS, licencia MIT) y el selector Serifa.
 * Para React, usar `packages/react-nostalgia` (impulsado por Audaz + Nostalgia Tailwind Engine).
 * Para HTML/CSS/JS vanilla sin React, usar `packages/nostalgia-css` (impulsado por Audaz + JIT Tailwind).
 */
export * from "./presets/catalog.ts";
export * from "./presets/typography-presets.ts";
export * from "../engines/fractal/index.ts";
export * from "../engines/bokeh/index.ts";
export * from "../engines/pigmento/index.ts";
export * from "../engines/audaz/index.ts";
export * from "../engines/tailwind/index.ts";
export * from "../selectors/serifa/index.ts";
export {
  createGlass,
  createSpring,
  renderLensMap,
  DEFAULTS,
  engine,
  reducedMotion,
} from "./liquid-glass.js";
