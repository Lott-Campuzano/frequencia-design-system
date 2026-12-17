# Nostalgia UI (`@lott-campuzano/nostalgia-ui`)

Sistema de diseño Open Source de **La Freqüencia** (antes *Freqüencia Design System*), construido con **Tailwind CSS**, **Framer Motion**, el motor refractivo real **`liquid-glass.js`** (`SVG feDisplacementMap`) y **20 presets históricos de sistemas operativos, móviles y TUI + 6 estilos de radio** reactivos a modo **Claro / Oscuro** y verificados algorítmicamente contra **WCAG 2.1 AA (`>= 4.5:1`)**.

<p align="center">
  <img src="docs/assets/v3.1-nostalgia-20-presets-galeria.png" alt="Nostalgia UI v3.1.0 — Galería completa de los 20 presets" width="100%" />
</p>

---

## Capturas en vivo (`v3.1.0`)

| Selector en vivo (`data-theme` + AA ratio + 26 temas) | Controles granulares (transparencia, textura, cursor y Google Fonts) |
| :---: | :---: |
| ![Selector Nostalgia UI](docs/assets/v3.1-personalizacion-nostalgia-ui.png) | ![Controles granulares Nostalgia UI](docs/assets/v3.1-personalizacion-controles-granulares.png) |

| **Nothing** (OLED `#000` · `#D71921` · reemplaza Apple Music) | **Material You Expressive** (M3 tonal) |
| :---: | :---: |
| ![Preset Nothing](docs/assets/v3.1-preset-nothing.png) | ![Preset Material You Expressive](docs/assets/v3.1-preset-material-you-expressive.png) |

| **Liquid Glass** (motor refractivo real `liquid-glass.js`) | **Teletext / CRT Broadcast** (`Press Start 2P` + scanlines) |
| :---: | :---: |
| ![Preset Liquid Glass](docs/assets/v3.1-preset-liquid-glass.png) | ![Preset Teletext CRT](docs/assets/v3.1-nostalgia-teletext-crt.png) |

*(Explora las capturas a pantalla completa de `ios-27`, `macos-x-aqua`, `windows-xp`, `windows-95`, `catppuccin-gnome`, `opencode-tui`, `mac-system-1`, `windows-phone-metro`, `spotify` y `soundcloud` en [`docs/PRESETS.md`](./docs/PRESETS.md)).*

---

## Características principales (v3.1.0)

- **Selector en vivo `data-theme="[id-del-tema]"` + `data-mode="light" | "dark"`** persistido automáticamente en `localStorage` (`nostalgia_ui_theme_v31`).
- **20 presets obligatorios de Nostalgia UI:** `ios-27`, `android-16`, `nothing-os`, `ios-7`, `macos-x-aqua`, `coloros-14`, `emui-8`, `windows-xp`, `catppuccin-gnome`, `opencode-tui`, `mac-system-1`, `windows-95`, `beos`, `windows-aero`, `iphone-os-1`, `webos`, `windows-phone-metro`, `android-lollipop`, `arch-kde` y `teletext-crt`.
- **6 estilos base de radio:** `editorial` (`Times New Roman` + `Inter`, cero fuentes prohibidas), `material-you-expressive`, `liquid-glass`, `nothing` (**reemplaza al antiguo Apple Music**), `spotify` y `soundcloud`.
- **Componentes reutilizables de radio y UI táctil:** `RadioPlayerCard`, `RadioWaveform`, `RadioNavbar`, `RadioVolumeControl`, `RadioTuiConsole`, `TactileButton` (con atracción magnética en `rAF`), `TactileSurface`, `TactileSwitch`, `TactileSlider`, `TactileModal`, `TuiPanel` y `LocutorSealBadge`.
- **Coreografía Awwwards en 3 capas:** `StaggerReveal`, `StaggerItem`, `SpatialArtworkStage`, `AmbientRadioStage` y cursor de precisión `AwwwardsCursor` (desactivados automáticamente con `prefers-reduced-motion`).
- **19 Agent Skills listas en `.agent/skills/`:** 16 skills comunitarias adaptadas + 3 skills propias (`theme-preset-engine`, `nostalgia-component-builder` y `design-docs-maintainer`).

---

## Instalación e integración rápida

### 1. En `tailwind.config.ts`
```ts
import type { Config } from "tailwindcss";
import nostalgiaPreset from "@lott-campuzano/nostalgia-ui/tailwind-preset";

const config: Config = {
  presets: [nostalgiaPreset],
  content: ["./src/**/*.{ts,tsx}"],
};
export default config;
```

### 2. En tu hoja global CSS (`globals.css`)
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
@import "@lott-campuzano/nostalgia-ui/styles.css";
```

### 3. Envuelve tu aplicación con `ThemeCustomizerProvider`
```tsx
import {
  ThemeCustomizerProvider,
  RadioPlayerCard,
  useThemeCustomizer,
} from "@lott-campuzano/nostalgia-ui";

export function App() {
  return (
    <ThemeCustomizerProvider>
      <RadioPlayerCard
        title="Señal 24/7"
        artist="Artista Independiente"
        locutorName="SARI"
        playing={true}
        onTogglePlay={() => {}}
      />
    </ThemeCustomizerProvider>
  );
}
```

Revisa un ejemplo completo en [`examples/radio-player-demo.tsx`](./examples/radio-player-demo.tsx).

---

## Documentación completa

- **[Tabla de los 20 Presets y Guía para añadir el Preset #21](./docs/PRESETS.md)**
- **[Cómo se adaptó cada Agent Skill en `.agent/skills/`](./docs/SKILLS-ADAPTATION.md)**
- **[Recursos de Diseñadores, Agradecimientos y Créditos](./docs/CREDITOS-Y-RECURSOS.md)**

---

## Ecosistema de La Freqüencia

- **Estación web principal:** [`Lott-Campuzano/frequencia`](https://github.com/Lott-Campuzano/frequencia)
- **Programa de Pruebas y Seguridad (ISO/CVE):** [`Lott-Campuzano/frequencia-security-qa`](https://github.com/Lott-Campuzano/frequencia-security-qa)

## Licencia y Autoría

Publicado bajo licencia **MIT** por **Lott-Campuzano** y la comunidad Open Source de **La Freqüencia**. Consulta todos los créditos y enlaces originales en [`docs/CREDITOS-Y-RECURSOS.md`](./docs/CREDITOS-Y-RECURSOS.md).
