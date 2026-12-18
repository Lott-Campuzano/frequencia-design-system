"use client";

/**
 * useSerifa — Hook de React para el selector Serifa:
 * máximo 3 tipografías por paleta, 3 kits de 3 fuentes + enlaces de búsqueda y
 * 30 presets de tipografía cruzada (`data-font-preset` independiente de `data-theme`).
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  applyCrossFontPreset,
  generateSerifaKits,
  resetCrossFontPreset,
  resolveCrossTypography,
  TYPOGRAPHY_PRESETS,
  type SerifaFontKit,
  type SerifaMood,
} from "@lott-campuzano/nostalgia-ui/selectors/serifa";
import type { CanonicalPresetId, FontPresetId } from "@lott-campuzano/nostalgia-ui/typography-presets";

export interface UseSerifaOptions {
  activeThemeId: CanonicalPresetId;
  initialFontPreset?: FontPresetId;
  mood?: SerifaMood;
  applyToDocument?: boolean;
}

export function useSerifa({
  activeThemeId,
  initialFontPreset = "theme-default",
  mood = "editorial",
  applyToDocument = true,
}: UseSerifaOptions) {
  const [fontPresetId, setFontPresetId] = useState<FontPresetId>(initialFontPreset);
  const [activeKit, setActiveKit] = useState<SerifaFontKit | null>(null);

  const kits = useMemo(() => generateSerifaKits(mood), [mood]);

  const resolved = useMemo(
    () => resolveCrossTypography(fontPresetId, activeThemeId, activeKit),
    [fontPresetId, activeThemeId, activeKit],
  );

  useEffect(() => {
    if (!applyToDocument || typeof document === "undefined") return;
    applyCrossFontPreset(document.documentElement, fontPresetId, activeThemeId, activeKit);
  }, [applyToDocument, fontPresetId, activeThemeId, activeKit]);

  const selectFontPreset = useCallback((next: FontPresetId) => {
    setActiveKit(null);
    setFontPresetId(next);
  }, []);

  const selectKit = useCallback((kit: SerifaFontKit) => {
    setActiveKit(kit);
  }, []);

  const resetTypography = useCallback(() => {
    setActiveKit(null);
    setFontPresetId("theme-default");
    if (applyToDocument && typeof document !== "undefined") {
      resetCrossFontPreset(document.documentElement, activeThemeId);
    }
  }, [applyToDocument, activeThemeId]);

  return {
    fontPresetId,
    activeKit,
    resolved,
    kits,
    presets: TYPOGRAPHY_PRESETS,
    selectFontPreset,
    selectKit,
    resetTypography,
  };
}
