---
name: nostalgia-component-builder
description: Constructor de componentes auténticos de Nostalgia UI para presets con personalidad marcada (`nothing-os`, `catppuccin-gnome`, `coloros-14`, `emui-8`, `iphone-os-1`, `webos`, `windows-phone-metro`, `android-lollipop`) manteniendo accesibilidad WCAG AA y arquitectura React + Tailwind + Framer Motion.
adapted_for: nostalgia-ui
version: 3.1.0
---

# Nostalgia Component Builder (`nostalgia-ui`)

Skill propietaria de **Nostalgia UI** para construir componentes reutilizables (reproductor, tarjetas, waveform, barras de navegación, modales, sliders y paneles TUI) que respeten el ADN de cada familia histórica sin sacrificar accesibilidad ni rendimiento.

## Matriz de fidelidad por familia de presets

| Preset | Reglas visuales obligatorias | Anti-patrones prohibidos |
|---|---|---|
| `nothing-os` / `nothing` | Negro OLED `#000000` o papel `#F5F5F5`, cero sombras, cero blur, cero gradientes, rojo `#D71921` solo como señal de alerta, tipografía `Silkscreen` + `Space Grotesk` + `Space Mono`. | No añadir sombras suaves, tarjetas con blur ni gradientes neón. |
| `catppuccin-gnome` | Paleta oficial Catppuccin Latte (claro) y Mocha (oscuro), `Inter` + `JetBrains Mono`, acento Mauve/Lavender, radios equilibrados. | No mezclar colores fuera de la paleta Catppuccin oficial. |
| `coloros-14` | Filosofía *Aquamorphic*: superficies suaves con tono aguamarina, `Manrope` + `Fira Code`, radios píldora y jerarquía calmada. | No usar bordes pesados de 2px ni sombras negras duras. |
| `emui-8` | Azul cerúleo técnico, tarjetas blancas nítidas en claro / pizarra profunda en oscuro, `Roboto` + `Roboto Mono`. | No exagerar transparencia ni redondeo tipo burbuja. |
| `iphone-os-1` | Listas agrupadas clásicas con separadores nítidos, bordes sutilmente biselados, `Inter` + `IBM Plex Mono`. | No aplicar blur moderno extremo en modo clásico 2007. |
| `webos` | Tarjetas fluidas con brillo cálido ámbar/naranja Palm y carbón profundo, `Montserrat` + `Fira Code`. | No aplanar los contenedores hasta hacerlos invisibles. |
| `windows-phone-metro` | Geometría `0px`, títulos monumentales en `Oswald` (minúsculas editoriales), cero sombras, bloques sólidos de color. | No redondear esquinas ni añadir efectos de cristal. |
| `android-lollipop` | Material Design 1.0 clásico: papel táctil con elevación limpia, índigo/teal clásico, `Roboto` + `Roboto Mono`. | No mezclar radios píldora de M3 Expressive en el preset Lollipop. |

## Reglas transversales de construcción

1. **Seguridad espacial (Awwwards):** jamás coloques texto (`<p>`, `<span>`, `<h1>-<h6>`) con `position: absolute` dentro de contenedores de altura fija; usa flex/grid con barras inferiores o contenedores con `padding >= 1rem`.
2. **Accesibilidad:** HTML semántico (`<button>`, `<a>`, `role="switch"`, `role="dialog"`), `focus-visible` de 2px en `--signal`, elementos decorativos con `aria-hidden="true"`, y fallback completo para `prefers-reduced-motion`.
3. **Motor refractivo real:** para presets cristalinos (`liquid-glass`, `ios-27`, `macos-x-aqua`, `windows-aero`), utiliza `useLiquidGlass` sobre el motor oficial `src/liquid-glass.js` (nunca falsifiques refracción solo con `backdrop-filter`).
