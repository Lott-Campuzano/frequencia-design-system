---
name: platform-design-skills
description: Convenciones nativas de plataformas (iOS, Android, macOS, Windows, Linux KDE/GNOME) adaptadas de `ehmo/platform-design-skills` para los 20 presets de Nostalgia UI.
source: https://github.com/ehmo/platform-design-skills
category: Cristal y Plataformas
adapted_for: nostalgia-ui
version: 3.1.0
---

# platform-design-skills (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/ehmo/platform-design-skills](https://github.com/ehmo/platform-design-skills) · Categoría: **Cristal y Plataformas**

## Propósito en Nostalgia UI

Convenciones nativas de plataformas (iOS, Android, macOS, Windows, Linux KDE/GNOME) adaptadas de `ehmo/platform-design-skills` para los 20 presets de Nostalgia UI.

## Reglas aplicadas en el repositorio

1. Respeta la identidad geométrica de cada SO: píldoras en iOS 27 / Android 16, biseles 3D en Windows 95/XP, rectángulos 0px en Metro y TUI.
2. Conserva controles web estándar y accesibles por teclado en todos los temas.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
