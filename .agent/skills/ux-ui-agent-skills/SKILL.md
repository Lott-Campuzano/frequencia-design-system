---
name: ux-ui-agent-skills
description: Auditoría heurística UX/UI adaptada de `plugin87/ux-ui-agent-skills` para flujos de reproducción, personalización y administración sin fricción.
source: https://github.com/plugin87/ux-ui-agent-skills
category: Tokens y Arquitectura
adapted_for: nostalgia-ui
version: 3.1.0
---

# ux-ui-agent-skills (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills) · Categoría: **Tokens y Arquitectura**

## Propósito en Nostalgia UI

Auditoría heurística UX/UI adaptada de `plugin87/ux-ui-agent-skills` para flujos de reproducción, personalización y administración sin fricción.

## Reglas aplicadas en el repositorio

1. Asegura retroalimentación inmediata en todos los estados: idle, loading, playing, paused, error y listo para radio.
2. Mantén jerarquía visual clara en 375px, 768px y 1440px sin desbordamiento horizontal.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
