/**
 * Nostalgia UI — 30 Presets de Tipografía Cruzada sincronizados con Serifa.
 * Regla estricta: máximo 3 familias por preset (display, ui, mono) y cero Helvetica.
 * Se aplica mediante `data-font-preset="[id]"` de forma 100% independiente de `data-theme`.
 */

export type CanonicalPresetId =
  | "editorial-clasico"
  | "nintendo-wii"
  | "nintendo-gamecube"
  | "xbox-original"
  | "spotify"
  | "soundcloud"
  | "ios-27"
  | "android-16"
  | "nothing-os"
  | "ios-7"
  | "macos-x-aqua"
  | "coloros-14"
  | "emui-8"
  | "windows-xp"
  | "catppuccin-gnome"
  | "opencode-tui"
  | "mac-system-1"
  | "windows-95"
  | "beos"
  | "windows-aero"
  | "iphone-os-1"
  | "webos"
  | "windows-phone-metro"
  | "android-lollipop"
  | "arch-kde"
  | "teletext-crt"
  | "deezer"
  | "fl-studio"
  | "framer"
  | "apple-music";

export type FontPresetId = "theme-default" | CanonicalPresetId;

export interface TypographyPreset {
  id: CanonicalPresetId;
  order: number;
  label: string;
  alias: string;
  /** Exactamente 3 roles tipográficos (máximo 3 familias) */
  fonts: readonly [string, string, string];
  fontsLabel: string;
  displayStack: string;
  sansStack: string;
  monoStack: string;
  googleFontsHref: string | null;
}

export const TYPOGRAPHY_PRESETS: readonly TypographyPreset[] = [
  {
    id: "editorial-clasico",
    order: 1,
    label: "Editorial Clásico (Portales)",
    alias: "Portales",
    fonts: ["Times New Roman", "Inter", "JetBrains Mono"],
    fontsLabel: "Times New Roman + Inter + JetBrains Mono",
    displayStack: '"Times New Roman", Times, Georgia, serif',
    sansStack: '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    id: "nintendo-wii",
    order: 2,
    label: "Nintendo Wii (Metepec)",
    alias: "Metepec",
    fonts: ["M PLUS Rounded 1c", "Nunito", "Roboto Mono"],
    fontsLabel: "M PLUS Rounded 1c + Nunito + Roboto Mono",
    displayStack: '"M PLUS Rounded 1c", "Nunito", system-ui, sans-serif',
    sansStack: '"Nunito", "Inter", system-ui, sans-serif',
    monoStack: '"Roboto Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;700;800&family=Nunito:wght@400;600;700&family=Roboto+Mono:wght@400;500&display=swap",
  },
  {
    id: "nintendo-gamecube",
    order: 3,
    label: "Nintendo GameCube (Ixtapan)",
    alias: "Ixtapan",
    fonts: ["Orbitron", "Plus Jakarta Sans", "JetBrains Mono"],
    fontsLabel: "Orbitron + Plus Jakarta Sans + JetBrains Mono",
    displayStack: '"Orbitron", "Plus Jakarta Sans", system-ui, sans-serif',
    sansStack: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    id: "xbox-original",
    order: 4,
    label: "Xbox Original (1ra Gen) (Toluca)",
    alias: "Toluca",
    fonts: ["Chakra Petch", "Exo 2", "Share Tech Mono"],
    fontsLabel: "Chakra Petch + Exo 2 + Share Tech Mono",
    displayStack: '"Chakra Petch", "Exo 2", system-ui, sans-serif',
    sansStack: '"Exo 2", "Inter", system-ui, sans-serif',
    monoStack: '"Share Tech Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Exo+2:wght@400;500;600;700&family=Share+Tech+Mono&display=swap",
  },
  {
    id: "spotify",
    order: 5,
    label: "Spotify Style (Pedregal)",
    alias: "Pedregal",
    fonts: ["Plus Jakarta Sans", "Inter", "JetBrains Mono"],
    fontsLabel: "Plus Jakarta Sans + Inter + JetBrains Mono",
    displayStack: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
    sansStack: '"Inter", system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    id: "soundcloud",
    order: 6,
    label: "SoundCloud Style (Matorrales)",
    alias: "Matorrales",
    fonts: ["Archivo", "Inter", "Space Mono"],
    fontsLabel: "Archivo + Inter + Space Mono",
    displayStack: '"Archivo", "Inter", system-ui, sans-serif',
    sansStack: '"Inter", system-ui, sans-serif',
    monoStack: '"Space Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Space+Mono:wght@400;700&display=swap",
  },
  {
    id: "ios-27",
    order: 7,
    label: "iOS 27 (Tenancingo)",
    alias: "Tenancingo",
    fonts: ["Plus Jakarta Sans", "Inter", "JetBrains Mono"],
    fontsLabel: "Plus Jakarta Sans + Inter + JetBrains Mono",
    displayStack: '"Plus Jakarta Sans", system-ui, sans-serif',
    sansStack: '"Inter", "Plus Jakarta Sans", system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    id: "android-16",
    order: 8,
    label: "Android 16 (Bosques)",
    alias: "Bosques",
    fonts: ["Outfit", "DM Sans", "Roboto Mono"],
    fontsLabel: "Outfit + DM Sans + Roboto Mono",
    displayStack: '"Outfit", system-ui, sans-serif',
    sansStack: '"DM Sans", "Outfit", system-ui, sans-serif',
    monoStack: '"Roboto Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=DM+Sans:wght@400;500;700&family=Roboto+Mono:wght@400;500&display=swap",
  },
  {
    id: "nothing-os",
    order: 9,
    label: "Nothing OS (Lerma)",
    alias: "Lerma",
    fonts: ["Silkscreen", "Space Grotesk", "Space Mono"],
    fontsLabel: "Silkscreen + Space Grotesk + Space Mono",
    displayStack: '"Silkscreen", "Space Grotesk", monospace',
    sansStack: '"Space Grotesk", system-ui, sans-serif',
    monoStack: '"Space Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&family=Space+Grotesk:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap",
  },
  {
    id: "ios-7",
    order: 10,
    label: "iOS 7 (Villa)",
    alias: "Villa",
    fonts: ["Work Sans", "Inter", "IBM Plex Mono"],
    fontsLabel: "Work Sans + Inter + IBM Plex Mono",
    displayStack: '"Work Sans", system-ui, sans-serif',
    sansStack: '"Work Sans", "Inter", system-ui, sans-serif',
    monoStack: '"IBM Plex Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Work+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap",
  },
  {
    id: "macos-x-aqua",
    order: 11,
    label: "Mac OS X Aqua (Manantiales)",
    alias: "Manantiales",
    fonts: ["Nunito Sans", "Inter", "Source Code Pro"],
    fontsLabel: "Nunito Sans + Inter + Source Code Pro",
    displayStack: '"Nunito Sans", system-ui, sans-serif',
    sansStack: '"Nunito Sans", system-ui, sans-serif',
    monoStack: '"Source Code Pro", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800&family=Source+Code+Pro:wght@400;600&display=swap",
  },
  {
    id: "coloros-14",
    order: 12,
    label: "ColorOS 14 (Guerrero)",
    alias: "Guerrero",
    fonts: ["Manrope", "Inter", "Fira Code"],
    fontsLabel: "Manrope + Inter + Fira Code",
    displayStack: '"Manrope", system-ui, sans-serif',
    sansStack: '"Manrope", "Inter", system-ui, sans-serif',
    monoStack: '"Fira Code", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Fira+Code:wght@400;500&display=swap",
  },
  {
    id: "emui-8",
    order: 13,
    label: "EMUI 8 (Malinalco)",
    alias: "Malinalco",
    fonts: ["Roboto", "Inter", "Roboto Mono"],
    fontsLabel: "Roboto + Inter + Roboto Mono",
    displayStack: '"Roboto", system-ui, sans-serif',
    sansStack: '"Roboto", "Inter", system-ui, sans-serif',
    monoStack: '"Roboto Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Mono:wght@400;500&display=swap",
  },
  {
    id: "windows-xp",
    order: 14,
    label: "Windows XP Luna (Teneria)",
    alias: "Teneria",
    fonts: ["Noto Sans", "Tahoma", "Courier Prime"],
    fontsLabel: "Noto Sans + Tahoma + Courier Prime",
    displayStack: '"Noto Sans", Tahoma, system-ui, sans-serif',
    sansStack: 'Tahoma, "Noto Sans", system-ui, sans-serif',
    monoStack: '"Courier Prime", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600;700&family=Courier+Prime:wght@400;700&display=swap",
  },
  {
    id: "catppuccin-gnome",
    order: 15,
    label: "GNOME / Catppuccin (Zitacuaro)",
    alias: "Zitacuaro",
    fonts: ["Cantarell", "Inter", "JetBrains Mono"],
    fontsLabel: "Cantarell + Inter + JetBrains Mono",
    displayStack: '"Cantarell", "Inter", system-ui, sans-serif',
    sansStack: '"Inter", "Cantarell", system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Cantarell:wght@400;700&family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    id: "opencode-tui",
    order: 16,
    label: "OpenCode TUI (Cienega)",
    alias: "Cienega",
    fonts: ["JetBrains Mono", "IBM Plex Mono", "Fira Code"],
    fontsLabel: "JetBrains Mono + IBM Plex Mono + Fira Code",
    displayStack: '"JetBrains Mono", ui-monospace, monospace',
    sansStack: '"IBM Plex Mono", "JetBrains Mono", ui-monospace, monospace',
    monoStack: '"Fira Code", "JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=IBM+Plex+Mono:wght@400;500&family=Fira+Code:wght@400;500&display=swap",
  },
  {
    id: "mac-system-1",
    order: 17,
    label: "Macintosh System 1 (Trinidad)",
    alias: "Trinidad",
    fonts: ["Pixelify Sans", "VT323", "Silkscreen"],
    fontsLabel: "Pixelify Sans + VT323 + Silkscreen",
    displayStack: '"Pixelify Sans", "VT323", monospace',
    sansStack: '"VT323", "Pixelify Sans", monospace',
    monoStack: '"Silkscreen", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500;700&family=VT323&family=Silkscreen:wght@400;700&display=swap",
  },
  {
    id: "windows-95",
    order: 18,
    label: "Windows 95 (Ixtapita)",
    alias: "Ixtapita",
    fonts: ["Work Sans", "Noto Sans", "Courier Prime"],
    fontsLabel: "Work Sans + Noto Sans + Courier Prime",
    displayStack: '"Work Sans", "Noto Sans", system-ui, sans-serif',
    sansStack: '"Noto Sans", "Work Sans", system-ui, sans-serif',
    monoStack: '"Courier Prime", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Work+Sans:wght@500;700&family=Noto+Sans:wght@400;600&family=Courier+Prime:wght@400;700&display=swap",
  },
  {
    id: "beos",
    order: 19,
    label: "BeOS (Acapulco)",
    alias: "Acapulco",
    fonts: ["Archivo", "DM Sans", "Space Mono"],
    fontsLabel: "Archivo + DM Sans + Space Mono",
    displayStack: '"Archivo", system-ui, sans-serif',
    sansStack: '"DM Sans", "Archivo", system-ui, sans-serif',
    monoStack: '"Space Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Archivo:wght@600;700&family=DM+Sans:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap",
  },
  {
    id: "windows-aero",
    order: 20,
    label: "Windows Vista / 7 (Tonatico)",
    alias: "Tonatico",
    fonts: ["Open Sans", "Segoe UI", "Inconsolata"],
    fontsLabel: "Open Sans + Segoe UI + Inconsolata",
    displayStack: '"Open Sans", "Segoe UI", system-ui, sans-serif',
    sansStack: '"Segoe UI", "Open Sans", system-ui, sans-serif',
    monoStack: '"Inconsolata", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Inconsolata:wght@400;600&display=swap",
  },
  {
    id: "iphone-os-1",
    order: 21,
    label: "iPhone OS 1 (Coatepec)",
    alias: "Coatepec",
    fonts: ["Inter", "DM Sans", "IBM Plex Mono"],
    fontsLabel: "Inter + DM Sans + IBM Plex Mono",
    displayStack: '"Inter", system-ui, sans-serif',
    sansStack: '"DM Sans", "Inter", system-ui, sans-serif',
    monoStack: '"IBM Plex Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap",
  },
  {
    id: "webos",
    order: 22,
    label: "webOS Palm (Madero)",
    alias: "Madero",
    fonts: ["Montserrat", "Inter", "Fira Code"],
    fontsLabel: "Montserrat + Inter + Fira Code",
    displayStack: '"Montserrat", system-ui, sans-serif',
    sansStack: '"Inter", "Montserrat", system-ui, sans-serif',
    monoStack: '"Fira Code", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700&family=Fira+Code:wght@400;500&display=swap",
  },
  {
    id: "windows-phone-metro",
    order: 23,
    label: "Windows Phone Frutiger Metro (Cerrito)",
    alias: "Cerrito",
    fonts: ["Oswald", "Work Sans", "Roboto Mono"],
    fontsLabel: "Oswald + Work Sans + Roboto Mono",
    displayStack: '"Oswald", "Work Sans", system-ui, sans-serif',
    sansStack: '"Work Sans", system-ui, sans-serif',
    monoStack: '"Roboto Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600&family=Work+Sans:wght@400;500;600&family=Roboto+Mono:wght@400;500&display=swap",
  },
  {
    id: "android-lollipop",
    order: 24,
    label: "Android 5.0 Lollipop (Quiroga)",
    alias: "Quiroga",
    fonts: ["Roboto", "Noto Sans", "Roboto Mono"],
    fontsLabel: "Roboto + Noto Sans + Roboto Mono",
    displayStack: '"Roboto", system-ui, sans-serif',
    sansStack: '"Roboto", "Noto Sans", system-ui, sans-serif',
    monoStack: '"Roboto Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Mono:wght@400;500&display=swap",
  },
  {
    id: "arch-kde",
    order: 25,
    label: "Arch + KDE Plasma (Janitzio)",
    alias: "Janitzio",
    fonts: ["Noto Sans", "Plus Jakarta Sans", "JetBrains Mono"],
    fontsLabel: "Noto Sans + Plus Jakarta Sans + JetBrains Mono",
    displayStack: '"Plus Jakarta Sans", "Noto Sans", system-ui, sans-serif',
    sansStack: '"Noto Sans", "Inter", system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    id: "teletext-crt",
    order: 26,
    label: "Teletext / CRT (Reforma)",
    alias: "Reforma",
    fonts: ["Press Start 2P", "VT323", "Share Tech Mono"],
    fontsLabel: "Press Start 2P + VT323 + Share Tech Mono",
    displayStack: '"Press Start 2P", "VT323", monospace',
    sansStack: '"VT323", "Share Tech Mono", monospace',
    monoStack: '"Share Tech Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&family=Share+Tech+Mono&display=swap",
  },
  {
    id: "deezer",
    order: 27,
    label: "Deezer Style (Tampico)",
    alias: "Tampico",
    fonts: ["Syne", "Plus Jakarta Sans", "Space Mono"],
    fontsLabel: "Syne + Plus Jakarta Sans + Space Mono",
    displayStack: '"Syne", "Plus Jakarta Sans", system-ui, sans-serif',
    sansStack: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
    monoStack: '"Space Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap",
  },
  {
    id: "fl-studio",
    order: 28,
    label: "FL Studio (Altamira)",
    alias: "Altamira",
    fonts: ["Barlow Condensed", "Barlow", "JetBrains Mono"],
    fontsLabel: "Barlow Condensed + Barlow + JetBrains Mono",
    displayStack: '"Barlow Condensed", "Barlow", system-ui, sans-serif',
    sansStack: '"Barlow", "Inter", system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    id: "framer",
    order: 29,
    label: "Framer (Chiapas)",
    alias: "Chiapas",
    fonts: ["Space Grotesk", "Inter", "JetBrains Mono"],
    fontsLabel: "Space Grotesk + Inter + JetBrains Mono",
    displayStack: '"Space Grotesk", "Inter", system-ui, sans-serif',
    sansStack: '"Inter", system-ui, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  },
  {
    id: "apple-music",
    order: 30,
    label: "Apple Music style (Veracruz)",
    alias: "Veracruz",
    fonts: ["Instrument Serif", "DM Sans", "IBM Plex Mono"],
    fontsLabel: "Instrument Serif + DM Sans + IBM Plex Mono",
    displayStack: '"Instrument Serif", Georgia, serif',
    sansStack: '"DM Sans", "Inter", system-ui, sans-serif',
    monoStack: '"IBM Plex Mono", ui-monospace, monospace',
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap",
  },
] as const;

export const TYPOGRAPHY_PRESET_MAP: ReadonlyMap<CanonicalPresetId, TypographyPreset> = new Map(
  TYPOGRAPHY_PRESETS.map((p) => [p.id, p]),
);

export function getTypographyPreset(id: string | null | undefined): TypographyPreset | null {
  if (!id || id === "theme-default") return null;
  return TYPOGRAPHY_PRESET_MAP.get(id as CanonicalPresetId) ?? null;
}
