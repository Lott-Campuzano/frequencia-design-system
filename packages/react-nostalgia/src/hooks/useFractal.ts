"use client";

/**
 * useFractal — Hook de React para el motor Fractal (24 tipos de cristal, aberración cromática
 * en bordes, refracción tipo popote en vaso traslúcido y fallback seguro).
 * Aplica actualizaciones directo al DOM sin provocar re-renders cuadro a cuadro.
 */
import { useEffect, useMemo, useRef, type RefObject } from "react";
import {
  createFractalController,
  DEFAULT_FRACTAL_CONFIG,
  FRACTAL_GLASS_TYPES,
  getFractalGlassSpec,
  type FractalConfig,
  type FractalController,
  type FractalGlassId,
} from "@lott-campuzano/nostalgia-ui/engines/fractal";

export interface UseFractalOptions extends Partial<FractalConfig> {
  targetRef?: RefObject<HTMLElement | null>;
}

export function useFractal(options: UseFractalOptions = {}) {
  const controllerRef = useRef<FractalController | null>(null);
  const {
    targetRef,
    enabled = DEFAULT_FRACTAL_CONFIG.enabled,
    glassType = DEFAULT_FRACTAL_CONFIG.glassType,
    chromaEdge = DEFAULT_FRACTAL_CONFIG.chromaEdge,
    strawRefraction = DEFAULT_FRACTAL_CONFIG.strawRefraction,
    blurPx,
    renderMode = "auto",
    lowPower = false,
  } = options;

  const spec = useMemo(() => getFractalGlassSpec(glassType), [glassType]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const node = targetRef?.current ?? document.documentElement;
    if (!node) return;

    const controller = createFractalController(node, {
      enabled,
      glassType,
      chromaEdge,
      strawRefraction,
      blurPx,
      renderMode,
      lowPower,
    });
    controllerRef.current = controller;

    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
  }, [targetRef]);

  useEffect(() => {
    controllerRef.current?.update({
      enabled,
      glassType,
      chromaEdge,
      strawRefraction,
      blurPx,
      renderMode,
      lowPower,
    });
  }, [enabled, glassType, chromaEdge, strawRefraction, blurPx, renderMode, lowPower]);

  return {
    spec,
    glassTypes: FRACTAL_GLASS_TYPES,
    setGlassType: (next: FractalGlassId) => controllerRef.current?.update({ glassType: next }),
    update: (patch: Partial<FractalConfig>) => controllerRef.current?.update(patch),
  };
}
