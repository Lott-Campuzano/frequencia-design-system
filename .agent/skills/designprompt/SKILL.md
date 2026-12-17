---
name: designprompt
description: Dirección de arte sistemática y prompts visuales deterministas adaptados de `ttmouse/skills` (`designprompt`) para coherencia entre presets.
source: https://github.com/ttmouse/skills
category: Retro OS y TUI
adapted_for: nostalgia-ui
version: 3.1.0
---

# designprompt (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/ttmouse/skills](https://github.com/ttmouse/skills) · Categoría: **Retro OS y TUI**

## Propósito en Nostalgia UI

Dirección de arte sistemática y prompts visuales deterministas adaptados de `ttmouse/skills` (`designprompt`) para coherencia entre presets.

## Reglas aplicadas en el repositorio

1. Define un contrato explícito de paleta, tipografía y radio antes de codificar cada nuevo tema.
2. Evita mezclar lenguaje visual de eras incompatibles en una misma pantalla.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
