/**
 * Fractal — Controlador runtime agnóstico (integra liquid-glass.js SVG feDisplacementMap
 * cuando está disponible + atributos CSS de los 24 cristales + degradación segura).
 */

import { FRACTAL_GLASS_TYPES, getFractalGlassSpec } from "./glass-types.ts";
import type { FractalConfig, FractalController, FractalRenderMode } from "./types.ts";

export * from "./types.ts";
export * from "./glass-types.ts";

export const DEFAULT_FRACTAL_CONFIG: FractalConfig = {
  enabled: false,
  glassType: "extra-claro",
  chromaEdge: 0.16,
  strawRefraction: 0.35,
  renderMode: "auto",
  lowPower: false,
};

export function detectFractalBackend(preferred: FractalRenderMode = "auto"): Exclude<FractalRenderMode, "auto"> {
  if (typeof window === "undefined") return "css-fallback";
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const reducedTrans = window.matchMedia?.("(prefers-reduced-transparency: reduce)").matches ?? false;
  if (reducedMotion || reducedTrans) return "css-fallback";
  if (preferred !== "auto") return preferred;
  return "svg";
}

export function applyFractalAttributes(root: HTMLElement, config: FractalConfig): void {
  const spec = getFractalGlassSpec(config.glassType);
  const effectiveChroma = config.lowPower ? Math.min(config.chromaEdge, 0.08) : config.chromaEdge;
  const effectiveStraw = config.lowPower ? 0 : config.strawRefraction;
  const blur = config.blurPx ?? spec.blurPx;

  root.dataset.fractal = config.enabled ? "on" : "off";
  root.dataset.fractalGlass = spec.id;
  root.style.setProperty("--fractal-blur", `${Math.max(0, Math.min(40, blur))}px`);
  root.style.setProperty("--fractal-chroma", effectiveChroma.toFixed(2));
  root.style.setProperty("--fractal-straw", effectiveStraw.toFixed(2));
  root.style.setProperty("--fractal-ior", spec.ior.toFixed(2));
  root.style.setProperty("--fractal-specular", spec.specular.toFixed(2));
  root.style.setProperty("--fractal-tint-alpha", spec.tintAlpha.toFixed(2));
}

export function createFractalController(
  target: HTMLElement,
  initial: Partial<FractalConfig> = {},
): FractalController {
  let state: FractalConfig = { ...DEFAULT_FRACTAL_CONFIG, ...initial };
  let activeBackend = detectFractalBackend(state.renderMode);

  const sync = () => {
    activeBackend = state.lowPower ? "css-fallback" : detectFractalBackend(state.renderMode);
    applyFractalAttributes(target, state);
    target.dataset.fractalBackend = activeBackend;
  };

  sync();

  return {
    update(patch) {
      state = { ...state, ...patch };
      sync();
    },
    getState() {
      return { ...state, activeBackend };
    },
    destroy() {
      delete target.dataset.fractal;
      delete target.dataset.fractalGlass;
      delete target.dataset.fractalBackend;
    },
  };
}

export { FRACTAL_GLASS_TYPES };
