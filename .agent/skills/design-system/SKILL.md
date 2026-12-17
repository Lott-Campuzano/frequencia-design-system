---
name: design-system
description: Arquitectura de sistema de diseño anti-AI-slop adaptada de `nextlevelbuilder/ui-ux-pro-max-skill` para estructurar escalas tipográficas, densidad y composición en Nostalgia UI.
source: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
category: Tokens y Arquitectura
adapted_for: nostalgia-ui
version: 3.1.0
---

# design-system (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) · Categoría: **Tokens y Arquitectura**

## Propósito en Nostalgia UI

Arquitectura de sistema de diseño anti-AI-slop adaptada de `nextlevelbuilder/ui-ux-pro-max-skill` para estructurar escalas tipográficas, densidad y composición en Nostalgia UI.

## Reglas aplicadas en el repositorio

1. Elimina tarjetas decorativas innecesarias y textos de relleno genéricos; cada componente sirve a la escucha de radio.
2. Alinea ritmo espacial en múltiplos de 4px/8px (`4, 8, 12, 16, 24, 32, 48`).
3. Separa tokens de referencia, roles semánticos y estilos por preset en `src/tokens.ts` y `styles/nostalgia-ui.css`.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
