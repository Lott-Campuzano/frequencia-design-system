# La Freqüencia — Design System (`frequencia-design-system`)

Sistema de diseño modular, táctil y completamente personalizable construido con **Tailwind CSS** y **Framer Motion** para [La Freqüencia](https://github.com/Lott-Campuzano/frequencia) y reutilizable en cualquier aplicación web React / Next.js.

## Filosofía de diseño (cero "IA Slop")

- **Inspiración honesta y precisa:** toma referentes de usabilidad y claridad de **Deezer**, **Apple Music**, **OpenTune (Material You)**, **Spotify** y **SoundCloud** sin copiar clones genéricos ni rellenar pantallas con tarjetas innecesarias.
- **Física táctil tangible:** cada botón, superficie e interruptor usa resortes calibrados (`TACTILE_SPRING` y `SOFT_SPRING`) con presión, elevación y retroalimentación elástica que dan ganas de tocar los controles como hardware real (respetando automáticamente `prefers-reduced-motion`).
- **Claro / Oscuro bidireccional:** cambiar entre **Claro**, **Oscuro** o **Automático por hora** reacciona de forma coherente sobre **todos** los controles personalizables (presets, acento con auto-contraste WCAG AA, transparencia/desenfoque, textura de fondo y geometría).
- **Directriz tipográfica estricta:** **`Times New Roman`** para títulos y **`Inter`** para cuerpo/interfaz como base por defecto, combinaciones curadas de **Google Fonts** cargadas bajo demanda, y **cero rastros de `Helvetica`**.
- **Distintivo propio de locutores (`LocutorSealBadge`):** elimina la invasión global de paleta por color de locutor y la sustituye por un sello editorial con anillo orbital de señal en vivo que convive limpiamente con el tema que eligió el oyente.

---

## Estructura del paquete

```text
frequencia-design-system/
├── src/
│   ├── index.ts          # Exportación pública unificada
│   ├── tokens.ts         # Presets, paletas, Google Fonts y motor WCAG AA adaptAccentForTheme()
│   ├── primitives.tsx    # TactileButton, TactileSurface, TactileSwitch, LocutorSealBadge
│   └── customizer.tsx    # ThemeCustomizerProvider, useThemeCustomizer y panel lateral reactivo
├── styles/
│   └── frequencia-design.css  # Variables CSS reactivas Claro/Oscuro, presets, fondos y superficies
├── tailwind.preset.ts    # Preset reutilizable para Tailwind CSS
└── examples/
    └── nextjs-app-example.tsx # Ejemplo completo listo para copiar
```

---

## Instalación e integración rápida

### 1. Instalar desde GitHub o clonar como submódulo

```bash
pnpm add framer-motion
# Opción A: dependencia directa desde GitHub
pnpm add github:Lott-Campuzano/frequencia-design-system
# Opción B: copiar src/design-system en tu proyecto (como hace La Freqüencia)
```

### 2. Conectar el preset de Tailwind (`tailwind.config.ts`)

```ts
import type { Config } from "tailwindcss";
import frequenciaPreset from "@lott-campuzano/frequencia-design-system/tailwind-preset";

const config: Config = {
  presets: [frequenciaPreset],
  content: ["./src/**/*.{ts,tsx}"],
};

export default config;
```

### 3. Importar la hoja de tokens CSS (`globals.css`)

```css
@import "@lott-campuzano/frequencia-design-system/styles.css";
```

### 4. Envolver tu aplicación con `ThemeCustomizerProvider`

```tsx
import { ThemeCustomizerProvider } from "@lott-campuzano/frequencia-design-system";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX">
      <body>
        <ThemeCustomizerProvider>{children}</ThemeCustomizerProvider>
      </body>
    </html>
  );
}
```

---

## Presets incluidos (reactivos a Claro y Oscuro)

| Preset (`data-preset`) | Referencia visual | Transparencia base | Fondo base | Geometría |
|---|---|---:|---|---|
| `editorial` | La Freqüencia Original | 8% | Grano editorial | Equilibrada |
| `material-you` | OpenTune · Android Expressive | 14% | Lavado tonal | Orgánica (`pill`) |
| `liquid-glass` | Vidrio refractivo con bisel especular | 46% | Atmósfera difusa | Orgánica (`pill`) |
| `apple-music` | Apple Music · Claridad limpia | 30% | Lavado tonal | Equilibrada |
| `spotify` | Spotify · Contraste directo | 6% | Sólido limpio | Equilibrada |
| `soundcloud` | SoundCloud · Estudio independiente | 10% | Grano editorial | Precisa (`compact`) |

## Combinaciones tipográficas (Google Fonts)

1. **Clásica Editorial (Base):** `Times New Roman` + `Inter` (precargada sin costo extra).
2. **Editorial Contemporánea:** `Fraunces` + `Plus Jakarta Sans`.
3. **Estudio Suizo:** `Instrument Serif` + `DM Sans`.
4. **Revista Sonora:** `Playfair Display` + `Manrope`.
5. **Hardware Geométrico:** `Space Grotesk` + `Inter`.

> Todas las fuentes adicionales se inyectan bajo demanda cuando el usuario las elige, manteniendo un LCP rápido en el arranque inicial.

## Componentes exportados

- **`TactileButton`**: variantes `default`, `signal`, `ghost` y `hardware`, tamaños `sm | md | lg | icon`.
- **`TactileSurface`**: contenedor reactivo a transparencia (`--fq-surface-alpha`), desenfoque (`--fq-blur`) y elevación.
- **`TactileSwitch`**: interruptor físico accesible (`role="switch"`, `aria-checked`) con deslizamiento elástico.
- **`LocutorSealBadge`**: distintivo editorial compacto o completo con indicador orbital animado al hablar.
- **`ThemeCustomizerProvider` / `useThemeCustomizer`**: persiste la configuración en `localStorage` (`fq_ui_custom_v3`) y adapta automáticamente la luminosidad del acento mediante `adaptAccentForTheme()` para preservar contraste WCAG AA en modo claro y oscuro.

## Conexión con `frequencia`

Este repositorio aloja la extracción independiente del sistema de diseño vivo dentro de [`Lott-Campuzano/frequencia`](https://github.com/Lott-Campuzano/frequencia) (`src/design-system/` y `src/app/globals.css`), pensado para reciclarse en futuros proyectos web y aplicaciones musicales/editoriales de la comunidad.

## Licencia

MIT — Proyecto Open Source de la comunidad de **La Freqüencia**.
