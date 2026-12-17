---
name: tui-design-pageton
description: Diseño de interfaces de terminal (`opencode-tui`, `teletext-crt`) adaptado de `pageton/tui-design-skill`: cajas de 1px, métricas monoespaciadas y barras de estado.
source: https://github.com/pageton/tui-design-skill
category: Retro OS y TUI
adapted_for: nostalgia-ui
version: 3.1.0
---

# tui-design-pageton (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/pageton/tui-design-skill](https://github.com/pageton/tui-design-skill) · Categoría: **Retro OS y TUI**

## Propósito en Nostalgia UI

Diseño de interfaces de terminal (`opencode-tui`, `teletext-crt`) adaptado de `pageton/tui-design-skill`: cajas de 1px, métricas monoespaciadas y barras de estado.

## Reglas aplicadas en el repositorio

1. Usa `TuiPanel` y `RadioTuiConsole` con encabezados `[ESTADO]` en mayúsculas y tipografía monoespaciada.
2. Mantén contraste alto tipo fósforo en oscuro y tinta técnica en claro.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
