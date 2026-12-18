/**
 * Serifa — Controlador de tipografía cruzada (`data-font-preset`) independiente de `data-theme`.
 * Permite combinar cualquier tema visual con cualquiera de los 30 presets tipográficos o kits Serifa,
 * y ofrece un reset inmediato a la tipografía nativa del tema activo.
 */

import {
  getTypographyPreset,
  TYPOGRAPHY_PRESETS,
  type CanonicalPresetId,
  type FontPresetId,
  type TypographyPreset,
} from "../../src/presets/typography-presets.ts";
import { assertValidFontPalette, type SerifaFontKit } from "./kits.ts";

export interface ResolvedTypography {
  fontPresetId: FontPresetId;
  sourceLabel: string;
  fonts: readonly [string, string, string];
  displayStack: string;
  sansStack: string;
  monoStack: string;
  googleFontsHref: string | null;
}

export function loadGoogleFontStylesheet(id: string, href: string | null): void {
  if (!href || typeof document === "undefined") return;
  const linkId = `serifa-gfont-${id}`;
  if (document.getElementById(linkId)) return;
  const link = document.createElement("link");
  link.id = linkId;
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}

export function resolveCrossTypography(
  fontPresetId: FontPresetId,
  activeThemeId: CanonicalPresetId,
  customKit?: SerifaFontKit | null,
): ResolvedTypography {
  if (customKit) {
    assertValidFontPalette(customKit.fonts);
    return {
      fontPresetId,
      sourceLabel: customKit.name,
      fonts: customKit.fonts,
      displayStack: customKit.displayStack,
      sansStack: customKit.sansStack,
      monoStack: customKit.monoStack,
      googleFontsHref: customKit.googleFontsHref,
    };
  }

  const chosen: TypographyPreset =
    (fontPresetId !== "theme-default" ? getTypographyPreset(fontPresetId) : null) ??
    getTypographyPreset(activeThemeId) ??
    TYPOGRAPHY_PRESETS[0];

  assertValidFontPalette(chosen.fonts);

  return {
    fontPresetId: fontPresetId === "theme-default" ? "theme-default" : chosen.id,
    sourceLabel:
      fontPresetId === "theme-default"
        ? `Nativa del tema (${chosen.label})`
        : chosen.label,
    fonts: chosen.fonts,
    displayStack: chosen.displayStack,
    sansStack: chosen.sansStack,
    monoStack: chosen.monoStack,
    googleFontsHref: chosen.googleFontsHref,
  };
}

/**
 * Aplica `data-font-preset` al elemento raíz sin modificar `data-theme`.
 */
export function applyCrossFontPreset(
  root: HTMLElement,
  fontPresetId: FontPresetId,
  activeThemeId: CanonicalPresetId,
  customKit?: SerifaFontKit | null,
): ResolvedTypography {
  const resolved = resolveCrossTypography(fontPresetId, activeThemeId, customKit);
  root.dataset.fontPreset = customKit ? customKit.id : resolved.fontPresetId;
  root.style.setProperty("--font-display", resolved.displayStack);
  root.style.setProperty("--font-sans", resolved.sansStack);
  root.style.setProperty("--font-mono", resolved.monoStack);
  loadGoogleFontStylesheet(
    customKit ? customKit.id : resolved.fontPresetId === "theme-default" ? activeThemeId : resolved.fontPresetId,
    resolved.googleFontsHref,
  );
  return resolved;
}

/** Restablece la tipografía cruzada a la nativa del tema activo (`data-font-preset="theme-default"`). */
export function resetCrossFontPreset(
  root: HTMLElement,
  activeThemeId: CanonicalPresetId,
): ResolvedTypography {
  return applyCrossFontPreset(root, "theme-default", activeThemeId, null);
}

export { TYPOGRAPHY_PRESETS };
