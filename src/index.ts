/**
 * Nostalgia UI Core — Exportaciones públicas agnósticas del sistema de diseño.
 * Para la implementación en React (con `motion` exclusivo de React), usar `react-nostalgia`.
 * Para proyectos sin React (HTML/CSS por capas + JS vanilla), usar `nostalgia-css`.
 */
export * from "./presets/catalog.ts";
export * from "./presets/typography-presets.ts";
export * from "../engines/fractal/index.ts";
export * from "../engines/bokeh/index.ts";
export * from "../engines/pigmento/index.ts";
export * from "../selectors/serifa/index.ts";
export {
  createGlass,
  createSpring,
  renderLensMap,
  DEFAULTS,
  engine,
  reducedMotion,
} from "./liquid-glass.js";
