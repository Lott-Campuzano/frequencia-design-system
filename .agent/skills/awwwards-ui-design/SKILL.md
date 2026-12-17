---
name: awwwards-ui-design
description: Estándar visual y coreográfico Awwwards adaptado a Nostalgia UI: movimiento en 3 capas, seguridad espacial sin texto absoluto sobre tarjetas, física de resortes y UI-Max Scorecard (>= 88/100).
source: https://github.com/Nyx-abu/awwwards-ui-skill
category: Core Design & Motion
adapted_for: nostalgia-ui
version: 3.1.0
---

# awwwards-ui-design (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/Nyx-abu/awwwards-ui-skill](https://github.com/Nyx-abu/awwwards-ui-skill) · Categoría: **Core Design & Motion**

## Propósito en Nostalgia UI

Estándar visual y coreográfico Awwwards adaptado a Nostalgia UI: movimiento en 3 capas, seguridad espacial sin texto absoluto sobre tarjetas, física de resortes y UI-Max Scorecard (>= 88/100).

## Reglas aplicadas en el repositorio

1. Mantén 3 capas de movimiento: acción primaria (botones magnéticos rAF), seguimiento espacial (`StaggerReveal` 40-120 ms) y atmósfera ambiental GPU (`AmbientRadioStage`, `aria-hidden="true"`).
2. Nunca uses `position: absolute` en textos (`p`, `span`, `h1-h6`) dentro de tarjetas de altura fija; utiliza flex/grid.
3. Respeta `prefers-reduced-motion` desactivando animaciones espaciales y cursor magnético.
4. Evalúa cada entrega con el **UI-Max Scorecard** exigiendo >= 88/100.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
