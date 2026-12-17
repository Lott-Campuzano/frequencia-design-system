# Nostalgia UI — Catálogo Completo de los 20 Presets y Guía para el Preset #21

**Nostalgia UI** activa cada tema mediante el atributo `data-theme="[id-del-tema]"` junto con `data-mode="light" | "dark"` (guardado automáticamente en `localStorage` bajo `nostalgia_ui_theme_v31`). Todas las combinaciones de texto y acento son verificadas algorítmicamente contra **WCAG 2.1 AA (`>= 4.5:1`)** y cargan sus fuentes de **Google Fonts** bajo demanda sin bloquear el arranque inicial.

---

## 1. Los 20 Presets Obligatorios de Nostalgia UI

| # | `data-theme` ID | Nombre | Categoría | Google Fonts exactas | Carácter visual clave |
|---:|---|---|---|---|---|
| 1 | `ios-27` | iOS 27 | OS Modernos | `Plus Jakarta Sans` + `JetBrains Mono` | Vidrio refractivo `liquid-glass.js`, radios píldora, profundidad espacial |
| 2 | `android-16` | Android 16 | OS Modernos | `Outfit` + `Roboto Mono` | Material Expressive dinámico, contenedores tonales minerales |
| 3 | `nothing-os` | Nothing OS | OS Modernos | `Silkscreen` + `Space Grotesk` + `Space Mono` | OLED `#000` / papel `#F5F5F5`, 0 sombras, 0 blur, rojo `#D71921` interrupt |
| 4 | `ios-7` | iOS 7 | Móvil Clásico | `Work Sans` + `IBM Plex Mono` | Minimalismo plano 2013, líneas 1px y traslucidez limpia |
| 5 | `macos-x-aqua` | Mac OS X (Aqua) | Retro OS | `Nunito Sans` + `Source Code Pro` | Fondo *pinstripe* claro, cápsulas de cristal refractivo Aqua |
| 6 | `coloros-14` | ColorOS 14 | OS Modernos | `Manrope` + `Fira Code` | Estética *Aquamorphic* fluida con superficies suaves aguamarina |
| 7 | `emui-8` | EMUI 8 | Móvil Clásico | `Roboto` + `Roboto Mono` | Ingeniería clara en azul cerúleo y tarjetas equilibradas |
| 8 | `windows-xp` | Windows XP (Luna) | Retro OS | `Noto Sans` + `Courier Prime` | Beige Luna clásico, bordes cobalto definidos y tacto 2001 |
| 9 | `catppuccin-gnome` | GNOME / Cinnamon (Catppuccin) | OS Modernos | `Inter` + `JetBrains Mono` | Paleta oficial Catppuccin Latte (claro) y Mocha (oscuro) |
| 10 | `opencode-tui` | OpenCode TUI | TUI / CRT | `JetBrains Mono` + `IBM Plex Mono` | Terminal moderna, bordes 0px, barras de estado `[STATUS]` |
| 11 | `mac-system-1` | Macintosh System 1 | Retro OS | `VT323` + `Pixelify Sans` | Contraste binario 1-bit 1984, bordes negros 2px y sombra dura |
| 12 | `windows-95` | Windows 95 | Retro OS | `Work Sans` + `Courier Prime` | Superficies `#D4D0C8` con bisel 3D clásico y azul `#000080` |
| 13 | `beos` | BeOS | Retro OS | `Archivo` + `Space Mono` | Acero industrial con acento superior amarillo BeOS |
| 14 | `windows-aero` | Windows Vista / 7 (Aero) | Retro OS | `Open Sans` + `Inconsolata` | Cristal refractivo Aero celeste con reflejo especular |
| 15 | `iphone-os-1` | iPhone OS 1 | Móvil Clásico | `Inter` + `IBM Plex Mono` | Listas agrupadas 2007 en gris azulado y acento brillante |
| 16 | `webos` | webOS (Palm) | Móvil Clásico | `Montserrat` + `Fira Code` | Tarjetas redondeadas fluidas sobre carbón cálido y brillo ámbar |
| 17 | `windows-phone-metro` | Windows Phone 7/8 (Metro) | Móvil Clásico | `Oswald` + `Work Sans` + `Roboto Mono` | Geometría `0px`, títulos monumentales en minúscula y 0 sombras |
| 18 | `android-lollipop` | Android 5.0 (Lollipop) | Móvil Clásico | `Roboto` + `Roboto Mono` | Material Design 1.0 clásico con elevación de papel táctil |
| 19 | `arch-kde` | Arch + KDE Plasma (Custom) | OS Modernos | `Plus Jakarta Sans` + `JetBrains Mono` | Precisión Breeze oscura/clara con azul oficial Arch `#1793D1` |
| 20 | `teletext-crt` | Teletext / CRT Broadcast | TUI / CRT | `VT323` + `Press Start 2P` | Monitor broadcast de fósforo, scanlines sutiles y tipografía pixel |

---

## 2. Los 6 Estilos Base de Radio

Además de los 20 presets históricos, Nostalgia UI incluye 6 estilos base diseñados para aplicaciones musicales (inspirados en Deezer, OpenTune, Spotify, SoundCloud y las 4 skills obligatorias; **Nothing** reemplaza completamente al antiguo preset Apple Music):

- `editorial` — **Editorial Clásico** (`Times New Roman` + `Inter`, cero fuentes prohibidas)
- `material-you-expressive` — **Material You Expressive** (`Plus Jakarta Sans` + `Roboto Mono`)
- `liquid-glass` — **Liquid Glass** (motor real `liquid-glass.js` + `Plus Jakarta Sans` + `Inter`)
- `nothing` — **Nothing** (`Silkscreen` + `Space Grotesk` + `Space Mono`, reemplaza a Apple Music)
- `spotify` — **Spotify Style** (`Plus Jakarta Sans` + `Inter`)
- `soundcloud` — **SoundCloud Style** (`Archivo` + `Space Mono`)

---

## 2.5. Galería visual de capturas reales (Chromium + Google Fonts)

![Mosaico completo de los 20 presets de Nostalgia UI](./assets/v3.1-nostalgia-20-presets-galeria.png)

| `ios-27` | `macos-x-aqua` |
| :---: | :---: |
| ![iOS 27](./assets/v3.1-nostalgia-ios-27.png) | ![Mac OS X Aqua](./assets/v3.1-nostalgia-macos-x-aqua.png) |

| `windows-xp` | `windows-95` |
| :---: | :---: |
| ![Windows XP Luna](./assets/v3.1-nostalgia-windows-xp.png) | ![Windows 95](./assets/v3.1-nostalgia-windows-95.png) |

| `catppuccin-gnome` | `opencode-tui` |
| :---: | :---: |
| ![Catppuccin GNOME](./assets/v3.1-nostalgia-catppuccin-gnome.png) | ![OpenCode TUI](./assets/v3.1-nostalgia-opencode-tui.png) |

| `mac-system-1` | `windows-phone-metro` |
| :---: | :---: |
| ![Macintosh System 1](./assets/v3.1-nostalgia-mac-system-1.png) | ![Windows Phone Metro](./assets/v3.1-nostalgia-windows-phone-metro.png) |

| `spotify` | `soundcloud` |
| :---: | :---: |
| ![Spotify Style](./assets/v3.1-preset-spotify.png) | ![SoundCloud Style](./assets/v3.1-preset-soundcloud.png) |

---

## 3. Guía Rápida: Cómo Añadir el Preset #21

Agregar un nuevo preset toma menos de 5 minutos y hereda automáticamente la verificación WCAG AA y la persistencia en `localStorage`:

### Paso 1 — Registra el ID en `src/tokens.ts`
Añade tu nuevo identificador (en *kebab-case*) al tipo `NostalgiaPresetId`:
```ts
export type NostalgiaPresetId =
  | "ios-27"
  // ...
  | "teletext-crt"
  | "mi-nuevo-preset"; // #21
```

### Paso 2 — Define paleta Claro/Oscuro y Google Fonts en `NOSTALGIA_PRESETS`
Usa `makePalette(...)` para garantizar automáticamente contraste `>= 4.5:1` en ambos modos:
```ts
{
  id: "mi-nuevo-preset",
  label: "Mi Nuevo SO",
  category: "retro-os",
  inspiration: "Nostalgia UI #21 · Inspiración histórica",
  description: "Breve descripción de la estética del sistema.",
  fontsLabel: "Space Grotesk + JetBrains Mono",
  displayStack: '"Space Grotesk", system-ui, sans-serif',
  sansStack: '"Space Grotesk", system-ui, sans-serif',
  monoStack: '"JetBrains Mono", ui-monospace, monospace',
  googleFontsHref:
    "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  defaultTransparency: 0,
  defaultBackground: "solid",
  defaultRadius: "compact",
  light: makePalette({
    ink: "#f4f4f2",
    surface: "#ffffff",
    surface2: "#eaeae6",
    surface3: "#dcdcd6",
    paper: "#141414",
    paperDim: "#363636",
    muted: "#545454",
    line: "#cfcfc7",
    lineStrong: "#8e8e84",
    signal: "#14539a",
  }),
  dark: makePalette({
    ink: "#0f1114",
    surface: "#181c21",
    surface2: "#222830",
    surface3: "#2d3540",
    paper: "#f0f4f8",
    paperDim: "#c3cdd9",
    muted: "#95a3b3",
    line: "#2f3845",
    lineStrong: "#526378",
    signal: "#5eb3ff",
  }),
}
```

### Paso 3 — Personaliza detalles de cromo (opcional) en `styles/nostalgia-ui.css`
```css
[data-theme="mi-nuevo-preset"] {
  --fq-radius: 4px;
  --fq-radius-btn: 4px;
}
```

### Paso 4 — Actualiza documentación y valida WCAG AA
1. Añade la fila #21 en esta tabla (`docs/PRESETS.md`).
2. Ejecuta la batería de contraste (`scripts/unit-tests.mjs` en `frequencia`) para confirmar que `paper`, `paperDim`, `muted`, `signal` y `onSignal` cumplen `>= 4.5:1` en Claro y Oscuro.
