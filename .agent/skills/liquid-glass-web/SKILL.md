---
name: liquid-glass-web
description: Motor refractivo `liquid-glass.js` (SVG `feDisplacementMap`) adaptado a `liquid-glass`, `ios-27`, `macos-x-aqua` y `windows-aero` en Chromium, Safari/WebKit y Firefox.
source: https://github.com/gentpan/liquidglass
category: Core Design & Optics
adapted_for: nostalgia-ui
version: 3.1.0
---

# liquid-glass-web (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/gentpan/liquidglass](https://github.com/gentpan/liquidglass) · Categoría: **Core Design & Optics**

## Propósito en Nostalgia UI

Motor refractivo `liquid-glass.js` (SVG `feDisplacementMap`) adaptado a `liquid-glass`, `ios-27`, `macos-x-aqua` y `windows-aero` en Chromium, Safari/WebKit y Firefox.

## Reglas aplicadas en el repositorio

1. Usa `src/liquid-glass.js` sin reescribir los filtros SVG a mano (`primitiveUnits="objectBoundingBox"`, `color-interpolation-filters="sRGB"`).
2. Aplica el motor solo en cliente mediante `useLiquidGlass` y llama siempre `destroy()` al desmontar.
3. Respeta `prefers-reduced-motion` y `prefers-reduced-transparency` degradando a superficie sólida con contraste AA.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
