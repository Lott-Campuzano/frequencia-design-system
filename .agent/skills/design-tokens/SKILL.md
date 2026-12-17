---
name: design-tokens
description: Gobernanza de tokens de diseño adaptada de `Aboudjem/ui-ux-suite` para sincronizar variables CSS (`--ink`, `--surface`, `--signal`) con Tailwind CSS y `data-mode`.
source: https://github.com/Aboudjem/ui-ux-suite
category: Tokens y Arquitectura
adapted_for: nostalgia-ui
version: 3.1.0
---

# design-tokens (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/Aboudjem/ui-ux-suite](https://github.com/Aboudjem/ui-ux-suite) · Categoría: **Tokens y Arquitectura**

## Propósito en Nostalgia UI

Gobernanza de tokens de diseño adaptada de `Aboudjem/ui-ux-suite` para sincronizar variables CSS (`--ink`, `--surface`, `--signal`) con Tailwind CSS y `data-mode`.

## Reglas aplicadas en el repositorio

1. Expresa todos los colores en formato doble Hex + tupla RGB (`--signal` y `--signal-rgb`) para admitir opacidades Tailwind (`bg-signal/15`).
2. Toda evolución de tokens debe validar retrocompatibilidad con `migrateLegacyCustomization`.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
