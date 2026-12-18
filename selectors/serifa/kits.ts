/**
 * Serifa — Selector tipográfico con regla estricta de máximo 3 tipografías por paleta.
 * Devuelve siempre 3 kits de 3 fuentes (display, ui, mono) + enlaces de búsqueda.
 */

import { buildKitSearchLinks, type FontSearchLink } from "./search-links.ts";

export type SerifaMood = "editorial" | "moderno" | "expresivo" | "retro" | "tecnico";

export interface SerifaFontKit {
  id: string;
  name: string;
  mood: SerifaMood;
  rationale: string;
  /** Exactamente 3 tipografías: [Display, UI/Cuerpo, Monoespaciada] */
  fonts: readonly [string, string, string];
  displayStack: string;
  sansStack: string;
  monoStack: string;
  googleFontsHref: string | null;
  searchLinks: FontSearchLink[];
}

export const MAX_FONTS_PER_PALETTE = 3 as const;

/** Valida la regla estricta de máximo 3 tipografías y prohibición de Helvetica. */
export function assertValidFontPalette(fonts: readonly string[]): void {
  const unique = new Set(fonts.map((f) => f.trim().toLowerCase()).filter(Boolean));
  if (unique.size === 0 || unique.size > MAX_FONTS_PER_PALETTE) {
    throw new Error(
      `Serifa exige entre 1 y ${MAX_FONTS_PER_PALETTE} tipografías por paleta (recibidas: ${unique.size}).`,
    );
  }
  for (const font of unique) {
    if (font.includes("helvetica")) {
      throw new Error(`Tipografía prohibida detectada en Serifa: "${font}".`);
    }
  }
}

const CURATED_KITS: readonly Omit<SerifaFontKit, "searchLinks">[] = [
  {
    id: "serifa-editorial-portales",
    name: "Kit Editorial Clásico",
    mood: "editorial",
    rationale: "Contraste de prensa atemporal con titulares serif y cuerpo altamente legible.",
    fonts: ["Fraunces", "Inter", "JetBrains Mono"],
    displayStack: '"Fraunces", "Times New Roman", Georgia, serif',
    sansStack: '"Inter", system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    id: "serifa-suizo-moderno",
    name: "Kit Estudio Moderno",
    mood: "moderno",
    rationale: "Geometría limpia de producto digital con jerarquía técnica clara.",
    fonts: ["Space Grotesk", "DM Sans", "IBM Plex Mono"],
    displayStack: '"Space Grotesk", "DM Sans", system-ui, sans-serif',
    sansStack: '"DM Sans", "Inter", system-ui, sans-serif',
    monoStack: '"IBM Plex Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=DM+Sans:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500&display=swap",
  },
  {
    id: "serifa-revista-expresiva",
    name: "Kit Revista Sonora",
    mood: "expresivo",
    rationale: "Personalidad musical de alto impacto combinada con sans humanista fluida.",
    fonts: ["Playfair Display", "Manrope", "Fira Code"],
    displayStack: '"Playfair Display", Georgia, serif',
    sansStack: '"Manrope", "Inter", system-ui, sans-serif',
    monoStack: '"Fira Code", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Manrope:wght@400;500;600;700&family=Fira+Code:wght@400;500&display=swap",
  },
  {
    id: "serifa-hardware-retro",
    name: "Kit Consola y Hardware",
    mood: "retro",
    rationale: "Carácter táctil de consola y sistemas históricos sin perder legibilidad AA.",
    fonts: ["Chakra Petch", "Work Sans", "Space Mono"],
    displayStack: '"Chakra Petch", "Work Sans", system-ui, sans-serif',
    sansStack: '"Work Sans", system-ui, sans-serif',
    monoStack: '"Space Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Work+Sans:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap",
  },
  {
    id: "serifa-terminal-tecnico",
    name: "Kit Estudio TUI / DAW",
    mood: "tecnico",
    rationale: "Alineación tabular precisa para interfaces de audio, consolas y telemetría.",
    fonts: ["Syne", "Barlow", "JetBrains Mono"],
    displayStack: '"Syne", "Barlow", system-ui, sans-serif',
    sansStack: '"Barlow", "Inter", system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Barlow:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  },
];

/**
 * Devuelve exactamente 3 kits de 3 fuentes + enlaces de búsqueda,
 * priorizando el ánimo (`mood`) solicitado para acompañar el preset activo.
 */
export function generateSerifaKits(preferredMood: SerifaMood = "editorial"): [SerifaFontKit, SerifaFontKit, SerifaFontKit] {
  const ordered = [
    ...CURATED_KITS.filter((k) => k.mood === preferredMood),
    ...CURATED_KITS.filter((k) => k.mood !== preferredMood),
  ].slice(0, 3);

  const hydrated = ordered.map((kit) => {
    assertValidFontPalette(kit.fonts);
    return {
      ...kit,
      searchLinks: buildKitSearchLinks(kit.fonts),
    };
  });

  return [hydrated[0], hydrated[1], hydrated[2]];
}
