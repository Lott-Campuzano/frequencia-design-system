---
name: retro-design-system
description: Diseño de interfaces clásicas (`mac-system-1`, `windows-95`, `windows-xp`, `beos`, `macos-x-aqua`, `windows-aero`) adaptado de `NovusGFX/retro-design-system`.
source: https://github.com/NovusGFX/retro-design-system
category: Retro OS y TUI
adapted_for: nostalgia-ui
version: 3.1.0
---

# retro-design-system (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/NovusGFX/retro-design-system](https://github.com/NovusGFX/retro-design-system) · Categoría: **Retro OS y TUI**

## Propósito en Nostalgia UI

Diseño de interfaces clásicas (`mac-system-1`, `windows-95`, `windows-xp`, `beos`, `macos-x-aqua`, `windows-aero`) adaptado de `NovusGFX/retro-design-system`.

## Reglas aplicadas en el repositorio

1. Emula biseles 3D clásicos (`inset 2px 2px`), patrones pinstripe (Aqua) y contrastes binarios 1-bit (Mac System 1) únicamente mediante variables CSS.
2. Mantén legibilidad moderna WCAG AA en modo claro y oscuro incluso en temas retro.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
