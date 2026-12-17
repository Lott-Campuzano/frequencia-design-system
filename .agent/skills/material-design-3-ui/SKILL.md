---
name: material-design-3-ui
description: Sistema Google Material Design 3 y Material You Expressive adaptado a los presets `material-you-expressive` y `android-16` de Nostalgia UI.
source: https://github.com/skydashnet/material-design-3-ui-skill
category: Core Design & Presets
adapted_for: nostalgia-ui
version: 3.1.0
---

# material-design-3-ui (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/skydashnet/material-design-3-ui-skill](https://github.com/skydashnet/material-design-3-ui-skill) · Categoría: **Core Design & Presets**

## Propósito en Nostalgia UI

Sistema Google Material Design 3 y Material You Expressive adaptado a los presets `material-you-expressive` y `android-16` de Nostalgia UI.

## Reglas aplicadas en el repositorio

1. Aplica jerarquía semántica: `surface -> surface2 -> surface3 -> signal / onSignal` en lugar de colores literales dispersos.
2. Usa formas orgánicas (`pill`) y contenedores tonales expresivos solo donde refuercen jerarquía, sin sobrecargar formularios ni tablas.
3. Garantiza tamaños de objetivo táctil >= 40px, foco visible y contraste WCAG AA >= 4.5:1 en modo claro y oscuro.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
