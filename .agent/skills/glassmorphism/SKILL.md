---
name: glassmorphism
description: Reglas de vidrio traslúcido, profundidad y contraste sobre fondos vibrantes adaptadas de `bergside/awesome-design-skills`.
source: https://github.com/bergside/awesome-design-skills
category: Cristal y Plataformas
adapted_for: nostalgia-ui
version: 3.1.0
---

# glassmorphism (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/bergside/awesome-design-skills](https://github.com/bergside/awesome-design-skills) · Categoría: **Cristal y Plataformas**

## Propósito en Nostalgia UI

Reglas de vidrio traslúcido, profundidad y contraste sobre fondos vibrantes adaptadas de `bergside/awesome-design-skills`.

## Reglas aplicadas en el repositorio

1. Controla la transparencia entre 0% y 65% garantizando legibilidad >= 4.5:1 mediante tinte de superficie.
2. Añade borde especular superior (`inset 0 1px 0`) y desactiva blur en temas flat.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
