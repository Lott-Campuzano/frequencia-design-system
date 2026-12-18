"use client";

/**
 * usePigmento — Hook de React para escalas perceptuales OKLCH claro/oscuro,
 * validación dual WCAG 2.1 AA + APCA y modo de seguridad ante valores extremos.
 */
import { useEffect, useMemo } from "react";
import {
  applyPigmentoToRoot,
  buildDualScales,
  evaluateSurfaceSafety,
  type SurfaceSafetyReport,
  type VerifiedThemePalette,
} from "@lott-campuzano/nostalgia-ui/engines/pigmento";

export interface UsePigmentoOptions {
  palette: VerifiedThemePalette;
  mode: "light" | "dark";
  accentHex?: string | null;
  opacity?: number;
  applyToDocument?: boolean;
}

export function usePigmento({
  palette,
  mode,
  accentHex = null,
  opacity = 0.92,
  applyToDocument = true,
}: UsePigmentoOptions) {
  const effectiveAccent = accentHex ?? palette.signal;

  const scales = useMemo(() => buildDualScales(effectiveAccent), [effectiveAccent]);

  const safety: SurfaceSafetyReport = useMemo(
    () =>
      evaluateSurfaceSafety({
        textHex: palette.paper,
        surfaceHex: palette.surface,
        backdropHex: palette.ink,
        accentHex: effectiveAccent,
        opacity,
        mode,
      }),
    [palette, effectiveAccent, opacity, mode],
  );

  useEffect(() => {
    if (!applyToDocument || typeof document === "undefined") return;
    applyPigmentoToRoot(document.documentElement, palette, mode, {
      accentHex,
      opacity,
    });
  }, [applyToDocument, palette, mode, accentHex, opacity]);

  return {
    scales,
    safety,
    wcagRatio: safety.textContrast.wcagRatio,
    apcaLc: safety.textContrast.apcaLc,
    safeModeActive: safety.safeModeActive,
    warning: safety.warning,
  };
}
