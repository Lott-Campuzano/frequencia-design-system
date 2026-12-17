---
name: tui-design-podo
description: Patrones de información densa en terminales y paneles técnicos adaptados de `podo/design-agent-skills` (`tui-design-skill`).
source: https://github.com/podo/design-agent-skills
category: Retro OS y TUI
adapted_for: nostalgia-ui
version: 3.1.0
---

# tui-design-podo (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/podo/design-agent-skills](https://github.com/podo/design-agent-skills) · Categoría: **Retro OS y TUI**

## Propósito en Nostalgia UI

Patrones de información densa en terminales y paneles técnicos adaptados de `podo/design-agent-skills` (`tui-design-skill`).

## Reglas aplicadas en el repositorio

1. Usa alineación tabular (`tabular-nums`), indicadores textuales compactos y jerarquía por espacio antes que adornos.
2. Desactiva desenfoques y sombras en modos TUI/CRT para nitidez absoluta.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
