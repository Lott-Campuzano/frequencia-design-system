/**
 * Nostalgia CSS — Runtime JavaScript vanilla (cero React, cero Framer Motion).
 * Controla:
 * - Los 30 presets canónicos (`data-theme`) + modo claro/oscuro (`data-mode`)
 * - Controles globales `--ui-opacity`, `--ui-radius`, `--ui-radius-media`
 * - Fractal (24 tipos de cristal, aberración cromática, efecto popote)
 * - Bokeh (7 modos + modo bajo consumo + prefers-reduced-motion)
 * - Pigmento (contraste dual WCAG AA + APCA + alerta modo seguridad)
 * - Serifa (30 presets de tipografía cruzada vía `data-font-preset` + 3 kits de 3 fuentes)
 */

export const STORAGE_KEY = "nostalgia_css_state";

export const PRESET_CATALOG = [
  { id: "editorial-clasico", label: "Portales", inspiration: "Editorial Clásico", mode: "light", signalLight: "#b83d0d", signalDark: "#ff7a3d", display: '"Times New Roman", Times, Georgia, serif', sans: '"Inter", system-ui, sans-serif', mono: '"JetBrains Mono", ui-monospace, monospace' },
  { id: "nintendo-wii", label: "Metepec", inspiration: "Nintendo Wii", mode: "light", signalLight: "#00699c", signalDark: "#49c6ff", display: '"M PLUS Rounded 1c", "Nunito", sans-serif', sans: '"Nunito", system-ui, sans-serif', mono: '"Roboto Mono", ui-monospace, monospace' },
  { id: "nintendo-gamecube", label: "Ixtapan", inspiration: "Nintendo GameCube", mode: "dark", signalLight: "#5638b8", signalDark: "#9d8cff", display: '"Orbitron", sans-serif', sans: '"Plus Jakarta Sans", system-ui, sans-serif', mono: '"JetBrains Mono", ui-monospace, monospace' },
  { id: "xbox-original", label: "Toluca", inspiration: "Xbox Original (1ra Gen)", mode: "dark", signalLight: "#1f6b14", signalDark: "#72eb54", display: '"Chakra Petch", sans-serif', sans: '"Exo 2", system-ui, sans-serif', mono: '"Share Tech Mono", ui-monospace, monospace' },
  { id: "spotify", label: "Pedregal", inspiration: "Spotify Style", mode: "dark", signalLight: "#0e7332", signalDark: "#1ed760", display: '"Plus Jakarta Sans", sans-serif', sans: '"Inter", system-ui, sans-serif', mono: '"JetBrains Mono", ui-monospace, monospace' },
  { id: "soundcloud", label: "Matorrales", inspiration: "SoundCloud Style", mode: "light", signalLight: "#ba3e00", signalDark: "#ff7230", display: '"Archivo", sans-serif', sans: '"Inter", system-ui, sans-serif', mono: '"Space Mono", ui-monospace, monospace' },
  { id: "ios-27", label: "Tenancingo", inspiration: "iOS 27", mode: "light", signalLight: "#0052c2", signalDark: "#66b0ff", display: '"Plus Jakarta Sans", sans-serif', sans: '"Inter", system-ui, sans-serif', mono: '"JetBrains Mono", ui-monospace, monospace' },
  { id: "android-16", label: "Bosques", inspiration: "Android 16", mode: "light", signalLight: "#0c694c", signalDark: "#67dfa9", display: '"Outfit", sans-serif', sans: '"DM Sans", system-ui, sans-serif', mono: '"Roboto Mono", ui-monospace, monospace' },
  { id: "nothing-os", label: "Lerma", inspiration: "Nothing OS", mode: "dark", signalLight: "#c4141c", signalDark: "#ff525a", display: '"Silkscreen", monospace', sans: '"Space Grotesk", system-ui, sans-serif', mono: '"Space Mono", ui-monospace, monospace' },
  { id: "ios-7", label: "Villa", inspiration: "iOS 7", mode: "light", signalLight: "#0056b8", signalDark: "#5aaaff", display: '"Work Sans", sans-serif', sans: '"Work Sans", system-ui, sans-serif', mono: '"IBM Plex Mono", ui-monospace, monospace' },
  { id: "macos-x-aqua", label: "Manantiales", inspiration: "Mac OS X Aqua", mode: "light", signalLight: "#1053b0", signalDark: "#6bb8ff", display: '"Nunito Sans", sans-serif', sans: '"Nunito Sans", system-ui, sans-serif', mono: '"Source Code Pro", ui-monospace, monospace' },
  { id: "coloros-14", label: "Guerrero", inspiration: "ColorOS 14", mode: "light", signalLight: "#09686e", signalDark: "#56dce4", display: '"Manrope", sans-serif', sans: '"Manrope", system-ui, sans-serif', mono: '"Fira Code", ui-monospace, monospace' },
  { id: "emui-8", label: "Malinalco", inspiration: "EMUI 8", mode: "light", signalLight: "#1059a8", signalDark: "#66b2ff", display: '"Roboto", sans-serif', sans: '"Roboto", system-ui, sans-serif', mono: '"Roboto Mono", ui-monospace, monospace' },
  { id: "windows-xp", label: "Teneria", inspiration: "Windows XP Luna", mode: "light", signalLight: "#1c52c7", signalDark: "#72a7ff", display: '"Noto Sans", Tahoma, sans-serif', sans: 'Tahoma, "Noto Sans", sans-serif', mono: '"Courier Prime", ui-monospace, monospace' },
  { id: "catppuccin-gnome", label: "Zitacuaro", inspiration: "GNOME / Catppuccin", mode: "dark", signalLight: "#7229d6", signalDark: "#cba6f7", display: '"Cantarell", sans-serif', sans: '"Inter", system-ui, sans-serif', mono: '"JetBrains Mono", ui-monospace, monospace' },
  { id: "opencode-tui", label: "Cienega", inspiration: "OpenCode TUI", mode: "dark", signalLight: "#146346", signalDark: "#4fd6a8", display: '"JetBrains Mono", monospace', sans: '"IBM Plex Mono", monospace', mono: '"Fira Code", monospace' },
  { id: "mac-system-1", label: "Trinidad", inspiration: "Macintosh System 1", mode: "light", signalLight: "#000000", signalDark: "#ffffff", display: '"Pixelify Sans", monospace', sans: '"VT323", monospace', mono: '"Silkscreen", monospace' },
  { id: "windows-95", label: "Ixtapita", inspiration: "Windows 95", mode: "light", signalLight: "#000080", signalDark: "#7fa8ff", display: '"Work Sans", sans-serif', sans: '"Noto Sans", sans-serif', mono: '"Courier Prime", monospace' },
  { id: "beos", label: "Acapulco", inspiration: "BeOS", mode: "light", signalLight: "#8a5a00", signalDark: "#ffd24d", display: '"Archivo", sans-serif', sans: '"DM Sans", sans-serif', mono: '"Space Mono", monospace' },
  { id: "windows-aero", label: "Tonatico", inspiration: "Windows Vista / 7", mode: "light", signalLight: "#0b5ba8", signalDark: "#6bc2ff", display: '"Open Sans", sans-serif', sans: '"Segoe UI", sans-serif', mono: '"Inconsolata", monospace' },
  { id: "iphone-os-1", label: "Coatepec", inspiration: "iPhone OS 1", mode: "light", signalLight: "#1c4ea6", signalDark: "#72b0ff", display: '"Inter", sans-serif', sans: '"DM Sans", sans-serif', mono: '"IBM Plex Mono", monospace' },
  { id: "webos", label: "Madero", inspiration: "webOS Palm", mode: "dark", signalLight: "#9a4f00", signalDark: "#ffad42", display: '"Montserrat", sans-serif', sans: '"Inter", sans-serif', mono: '"Fira Code", monospace' },
  { id: "windows-phone-metro", label: "Cerrito", inspiration: "Windows Phone Frutiger Metro", mode: "dark", signalLight: "#006399", signalDark: "#39c0ff", display: '"Oswald", sans-serif', sans: '"Work Sans", sans-serif', mono: '"Roboto Mono", monospace' },
  { id: "android-lollipop", label: "Quiroga", inspiration: "Android 5.0 Lollipop", mode: "light", signalLight: "#283593", signalDark: "#4dd0e1", display: '"Roboto", sans-serif', sans: '"Roboto", sans-serif', mono: '"Roboto Mono", monospace' },
  { id: "arch-kde", label: "Janitzio", inspiration: "Arch + KDE Plasma", mode: "dark", signalLight: "#0e6694", signalDark: "#4cc2ff", display: '"Plus Jakarta Sans", sans-serif', sans: '"Noto Sans", sans-serif', mono: '"JetBrains Mono", monospace' },
  { id: "teletext-crt", label: "Reforma", inspiration: "Teletext / CRT", mode: "dark", signalLight: "#166111", signalDark: "#4dff75", display: '"Press Start 2P", monospace', sans: '"VT323", monospace', mono: '"Share Tech Mono", monospace' },
  { id: "deezer", label: "Tampico", inspiration: "Deezer Style", mode: "dark", signalLight: "#7a1ed6", signalDark: "#c07dff", display: '"Syne", sans-serif', sans: '"Plus Jakarta Sans", sans-serif', mono: '"Space Mono", monospace' },
  { id: "fl-studio", label: "Altamira", inspiration: "FL Studio", mode: "dark", signalLight: "#b54800", signalDark: "#ff9b42", display: '"Barlow Condensed", sans-serif', sans: '"Barlow", sans-serif', mono: '"JetBrains Mono", monospace' },
  { id: "framer", label: "Chiapas", inspiration: "Framer", mode: "dark", signalLight: "#005ec4", signalDark: "#4db8ff", display: '"Space Grotesk", sans-serif', sans: '"Inter", sans-serif', mono: '"JetBrains Mono", monospace' },
  { id: "apple-music", label: "Veracruz", inspiration: "Apple Music style", mode: "light", signalLight: "#c41230", signalDark: "#ff667d", display: '"Instrument Serif", Georgia, serif', sans: '"DM Sans", sans-serif', mono: '"IBM Plex Mono", monospace' },
];

export const FRACTAL_GLASS_TYPES = [
  "extra-claro", "acanalado", "lluvia-cascada", "martillado", "esmerilado", "laminado-malla",
  "lacado", "tintado", "arenado", "escarchado", "crackelado", "burbuja",
  "piel-de-naranja", "martele-fino", "estuco", "enrejado", "diacroico", "espejo-antiguo",
  "antirreflejante", "serigrafiado", "biselado", "laminado-tela-papel", "fundido-molde", "opalino",
];

export const BOKEH_MODES = [
  "movimiento", "radial", "miniatura", "gaussiano", "fondo", "selectivo", "de-lente",
];

export const SERIFA_KITS = [
  { id: "kit-editorial", name: "Editorial", fonts: ["Fraunces", "Inter", "JetBrains Mono"], search: "https://fonts.google.com/?query=Fraunces" },
  { id: "kit-moderno", name: "Estudio Moderno", fonts: ["Space Grotesk", "DM Sans", "IBM Plex Mono"], search: "https://fonts.google.com/?query=Space+Grotesk" },
  { id: "kit-sonoro", name: "Revista Sonora", fonts: ["Playfair Display", "Manrope", "Fira Code"], search: "https://fonts.google.com/?query=Playfair+Display" },
];

const LEGACY_MAP = {
  editorial: "editorial-clasico",
  "material-you-expressive": "nintendo-wii",
  "liquid-glass": "nintendo-gamecube",
  nothing: "xbox-original",
  portales: "editorial-clasico",
  metepec: "nintendo-wii",
  ixtapan: "nintendo-gamecube",
  toluca: "xbox-original",
  pedregal: "spotify",
  matorrales: "soundcloud",
  tenancingo: "ios-27",
  bosques: "android-16",
  lerma: "nothing-os",
  villa: "ios-7",
  manantiales: "macos-x-aqua",
  guerrero: "coloros-14",
  malinalco: "emui-8",
  teneria: "windows-xp",
  zitacuaro: "catppuccin-gnome",
  cienega: "opencode-tui",
  trinidad: "mac-system-1",
  ixtapita: "windows-95",
  acapulco: "beos",
  tonatico: "windows-aero",
  coatepec: "iphone-os-1",
  madero: "webos",
  cerrito: "windows-phone-metro",
  quiroga: "android-lollipop",
  janitzio: "arch-kde",
  reforma: "teletext-crt",
  tampico: "deezer",
  altamira: "fl-studio",
  chiapas: "framer",
  veracruz: "apple-music",
};

function hexToRgb(hex) {
  const clean = String(hex || "#000000").replace("#", "");
  return [
    Number.parseInt(clean.slice(0, 2), 16) || 0,
    Number.parseInt(clean.slice(2, 4), 16) || 0,
    Number.parseInt(clean.slice(4, 6), 16) || 0,
  ];
}

export function wcagContrast(fgHex, bgHex) {
  const lum = (hex) => {
    const [r, g, b] = hexToRgb(hex).map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const l1 = lum(fgHex);
  const l2 = lum(bgHex);
  return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
}

export function apcaContrast(fgHex, bgHex) {
  const yOf = (hex) => {
    const [r, g, b] = hexToRgb(hex);
    let y = Math.pow(r / 255, 2.4) * 0.2126729 + Math.pow(g / 255, 2.4) * 0.7151522 + Math.pow(b / 255, 2.4) * 0.072175;
    if (y < 0.022) y += Math.pow(0.022 - y, 1.414);
    return y;
  };
  const yTxt = yOf(fgHex);
  const yBg = yOf(bgHex);
  if (Math.abs(yBg - yTxt) < 0.0005) return 0;
  const sapc = yBg > yTxt
    ? (Math.pow(yBg, 0.56) - Math.pow(yTxt, 0.57)) * 1.14
    : (Math.pow(yBg, 0.65) - Math.pow(yTxt, 0.62)) * 1.14;
  const out = yBg > yTxt ? (sapc < 0.1 ? 0 : sapc - 0.027) : (sapc > -0.1 ? 0 : sapc + 0.027);
  return Number((out * 100).toFixed(1));
}

export function createNostalgiaRuntime(root = typeof document !== "undefined" ? document.documentElement : null) {
  let state = {
    theme: "editorial-clasico",
    fontPreset: "theme-default",
    mode: "light",
    opacity: 0.94,
    radiusPx: 12,
    mediaRadiusPx: 10,
    fractalEnabled: false,
    fractalGlass: "extra-claro",
    fractalChroma: 0.16,
    bokehEnabled: false,
    bokehMode: "fondo",
    bokehRadiusPx: 14,
    bokehLowPower: false,
  };

  function resolveTheme(id) {
    const mapped = LEGACY_MAP[id] || id;
    return PRESET_CATALOG.find((p) => p.id === mapped) || PRESET_CATALOG[0];
  }

  function apply() {
    const preset = resolveTheme(state.theme);
    const fontSource =
      state.fontPreset === "theme-default"
        ? preset
        : resolveTheme(state.fontPreset);
    const signal = state.mode === "dark" ? preset.signalDark : preset.signalLight;
    const [sr, sg, sb] = hexToRgb(signal);
    const surfaceHex = state.mode === "dark" ? "#181817" : "#ffffff";
    const textHex = state.mode === "dark" ? "#f3f2ee" : "#151514";

    const wcag = wcagContrast(textHex, surfaceHex);
    const apca = apcaContrast(textHex, surfaceHex);
    const safeMode = state.opacity < 0.36 || wcag < 4.5 || Math.abs(apca) < 60;

    if (root) {
      root.dataset.theme = preset.id;
      root.dataset.fontPreset = state.fontPreset;
      root.dataset.mode = state.mode;
      root.dataset.fractal = state.fractalEnabled ? "on" : "off";
      root.dataset.fractalGlass = state.fractalGlass;
      root.dataset.bokeh = state.bokehEnabled ? "on" : "off";
      root.dataset.bokehMode = state.bokehMode;
      root.dataset.bokehLowPower = state.bokehLowPower ? "true" : "false";
      root.dataset.pigmentoSafe = safeMode ? "warning" : "ok";

      const clampedOp = Math.max(0.1, Math.min(1, Number(state.opacity)));
      root.style.setProperty("--ui-opacity", clampedOp.toFixed(2));
      root.style.setProperty("--ui-radius", `${Math.max(0, Math.min(28, state.radiusPx))}px`);
      root.style.setProperty("--ui-radius-btn", `${Math.max(0, Math.min(24, state.radiusPx))}px`);
      root.style.setProperty("--ui-radius-media", `${Math.max(0, Math.min(28, state.mediaRadiusPx))}px`);
      root.style.setProperty("--ui-blur", clampedOp < 0.96 ? `${Math.round((1 - clampedOp) * 32)}px` : "0px");
      root.style.setProperty("--signal", signal);
      root.style.setProperty("--signal-rgb", `${sr} ${sg} ${sb}`);
      root.style.setProperty("--font-display", fontSource.display);
      root.style.setProperty("--font-sans", fontSource.sans);
      root.style.setProperty("--font-mono", fontSource.mono);
      root.style.setProperty("--fractal-chroma", String(state.fractalChroma));
      root.style.setProperty(
        "--bokeh-radius",
        `${state.bokehLowPower ? Math.min(state.bokehRadiusPx, 8) : state.bokehRadiusPx}px`,
      );
    }

    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch {
      /* almacenamiento privado */
    }

    return { state: { ...state }, wcag, apca, safeMode };
  }

  function restore() {
    try {
      if (typeof localStorage !== "undefined") {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) state = { ...state, ...JSON.parse(raw) };
      }
    } catch {
      /* ignorar */
    }
    return apply();
  }

  function update(patch) {
    state = { ...state, ...patch };
    return apply();
  }

  function resetFontPreset() {
    return update({ fontPreset: "theme-default" });
  }

  return { restore, update, resetFontPreset, getState: () => ({ ...state }) };
}
