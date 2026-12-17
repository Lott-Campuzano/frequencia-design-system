---
name: nothing-design
description: Lenguaje monocromático industrial de Nothing adaptado a los presets `nothing` (reemplaza Apple Music) y `nothing-os` de Nostalgia UI.
source: https://github.com/dominikmartn/nothing-design-skill
category: Core Design & Presets
adapted_for: nostalgia-ui
version: 3.1.0
---

# nothing-design (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/dominikmartn/nothing-design-skill](https://github.com/dominikmartn/nothing-design-skill) · Categoría: **Core Design & Presets**

## Propósito en Nostalgia UI

Lenguaje monocromático industrial de Nothing adaptado a los presets `nothing` (reemplaza Apple Music) y `nothing-os` de Nostalgia UI.

## Reglas aplicadas en el repositorio

1. Negro OLED `#000000` en oscuro y papel mate `#F5F5F5` en claro; cero sombras, cero blur y cero gradientes.
2. Rojo `#D71921` exclusivamente como señal de interrupción o estado en vivo.
3. Tipografía disciplinada: `Silkscreen` (display dot-matrix), `Space Grotesk` (interfaz) y `Space Mono` (etiquetas técnicas en mayúsculas).

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
