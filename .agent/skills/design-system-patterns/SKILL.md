---
name: design-system-patterns
description: Patrones componibles de sistemas de diseño adaptados de `wshobson/agents` para primitivas reutilizables (`TactileButton`, `TactileModal`, `RadioPlayerCard`).
source: https://github.com/wshobson/agents
category: Tokens y Arquitectura
adapted_for: nostalgia-ui
version: 3.1.0
---

# design-system-patterns (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/wshobson/agents](https://github.com/wshobson/agents) · Categoría: **Tokens y Arquitectura**

## Propósito en Nostalgia UI

Patrones componibles de sistemas de diseño adaptados de `wshobson/agents` para primitivas reutilizables (`TactileButton`, `TactileModal`, `RadioPlayerCard`).

## Reglas aplicadas en el repositorio

1. Compón variantes por intención semántica (`default`, `signal`, `ghost`, `hardware`) y nunca por colores hardcodeados.
2. Exporta barril limpio en `src/index.ts` y preset independiente en `tailwind.preset.ts`.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
