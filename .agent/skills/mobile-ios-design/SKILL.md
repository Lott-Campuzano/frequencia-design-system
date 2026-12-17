---
name: mobile-ios-design
description: Guía táctil para iOS (`ios-27`, `ios-7`, `iphone-os-1`) adaptada de `wshobson/agents`: áreas seguras, controles de pantalla de bloqueo y continuidad de audio móvil.
source: https://github.com/wshobson/agents
category: Cristal y Plataformas
adapted_for: nostalgia-ui
version: 3.1.0
---

# mobile-ios-design (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/wshobson/agents](https://github.com/wshobson/agents) · Categoría: **Cristal y Plataformas**

## Propósito en Nostalgia UI

Guía táctil para iOS (`ios-27`, `ios-7`, `iphone-os-1`) adaptada de `wshobson/agents`: áreas seguras, controles de pantalla de bloqueo y continuidad de audio móvil.

## Reglas aplicadas en el repositorio

1. Mantén objetivos táctiles >= 44px en el reproductor y dock móvil.
2. Sincroniza el estado de reproducción con Media Session API para pantalla bloqueada en iOS/Android.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
