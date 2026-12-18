"use client";

/**
 * useBokeh — Hook de React para el motor Bokeh (7 modos ópticos, apertura realista,
 * modo bajo consumo y respeto estricto a `prefers-reduced-motion`).
 */
import { useEffect, useMemo, useRef, type RefObject } from "react";
import {
  BOKEH_MODES,
  createBokehController,
  DEFAULT_BOKEH_CONFIG,
  getBokehModeSpec,
  type BokehConfig,
  type BokehController,
  type BokehModeId,
} from "@lott-campuzano/nostalgia-ui/engines/bokeh";

export interface UseBokehOptions extends Partial<BokehConfig> {
  targetRef?: RefObject<HTMLElement | null>;
}

export function useBokeh(options: UseBokehOptions = {}) {
  const controllerRef = useRef<BokehController | null>(null);
  const {
    targetRef,
    enabled = DEFAULT_BOKEH_CONFIG.enabled,
    mode = DEFAULT_BOKEH_CONFIG.mode,
    lowPower = DEFAULT_BOKEH_CONFIG.lowPower,
    radiusPx = DEFAULT_BOKEH_CONFIG.radiusPx,
    aperture = DEFAULT_BOKEH_CONFIG.aperture,
    angleDeg = DEFAULT_BOKEH_CONFIG.angleDeg,
    focalX = DEFAULT_BOKEH_CONFIG.focalX,
    focalY = DEFAULT_BOKEH_CONFIG.focalY,
    focalBand = DEFAULT_BOKEH_CONFIG.focalBand,
    bladeCount = DEFAULT_BOKEH_CONFIG.bladeCount,
    highlightGain = DEFAULT_BOKEH_CONFIG.highlightGain,
  } = options;

  const modeSpec = useMemo(() => getBokehModeSpec(mode), [mode]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const node = targetRef?.current ?? document.documentElement;
    if (!node) return;

    const controller = createBokehController(node, {
      enabled,
      mode,
      lowPower,
      radiusPx,
      aperture,
      angleDeg,
      focalX,
      focalY,
      focalBand,
      bladeCount,
      highlightGain,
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
      mode,
      lowPower,
      radiusPx,
      aperture,
      angleDeg,
      focalX,
      focalY,
      focalBand,
      bladeCount,
      highlightGain,
    });
  }, [
    enabled,
    mode,
    lowPower,
    radiusPx,
    aperture,
    angleDeg,
    focalX,
    focalY,
    focalBand,
    bladeCount,
    highlightGain,
  ]);

  return {
    modeSpec,
    modes: BOKEH_MODES,
    setMode: (next: BokehModeId) => controllerRef.current?.update({ mode: next }),
    update: (patch: Partial<BokehConfig>) => controllerRef.current?.update(patch),
  };
}
