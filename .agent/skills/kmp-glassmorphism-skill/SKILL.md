---
name: kmp-glassmorphism-skill
description: Principios multiplataforma de capas de cristal, elevación y degradación segura adaptados de `Aks-4125/kmp-glassmorphism-skill` para web móvil y escritorio.
source: https://github.com/Aks-4125/kmp-glassmorphism-skill
category: Cristal y Plataformas
adapted_for: nostalgia-ui
version: 3.1.0
---

# kmp-glassmorphism-skill (Adaptado para Nostalgia UI)

> **Origen y crédito:** [https://github.com/Aks-4125/kmp-glassmorphism-skill](https://github.com/Aks-4125/kmp-glassmorphism-skill) · Categoría: **Cristal y Plataformas**

## Propósito en Nostalgia UI

Principios multiplataforma de capas de cristal, elevación y degradación segura adaptados de `Aks-4125/kmp-glassmorphism-skill` para web móvil y escritorio.

## Reglas aplicadas en el repositorio

1. Degrada limpiamente cuando el dispositivo activa `prefers-reduced-transparency` o ahorro de batería.
2. Evita filtrar el viewport completo; limita capas refractivas a chasis y tarjetas clave.

## Archivos vinculados en Nostalgia UI

- `src/tokens.ts` — Definición de paletas verificadas WCAG AA y tipografías Google Fonts.
- `styles/nostalgia-ui.css` — Reglas visuales por atributo `data-theme="[id-del-tema]"` y `data-mode="light" | "dark"`.
- `src/primitives.tsx` / `src/awwwards-motion.tsx` — Primitivas táctiles y coreografía de movimiento.
