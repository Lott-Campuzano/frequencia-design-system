---
name: theme-preset-engine
description: Motor de presets de Nostalgia UI con tokens OKLCH/Hex, validación algorítmica de contraste WCAG AA (>= 4.5:1), reactividad Claro/Oscuro (`data-mode`) y carga dinámica bajo demanda de Google Fonts mediante `data-theme="[id-del-tema]"`.
adapted_for: nostalgia-ui
version: 3.1.0
---

# Theme Preset Engine (`nostalgia-ui`)

Skill propietaria de **Nostalgia UI** encargada de diseñar, validar y mantener el motor de temas reactivos (`src/tokens.ts`, `src/customizer.tsx` y `styles/nostalgia-ui.css`).

## Arquitectura de atributos DOM

- `data-theme="[id-del-tema]"`: identifica de forma unívoca el preset activo (los 20 presets obligatorios de Nostalgia UI + los 6 estilos base de radio) y se persiste en `localStorage` (`nostalgia_ui_theme_v31`).
- `data-mode="light" | "dark"`: controla la polaridad Claro/Oscuro de manera ortogonal para que **todos** los presets respondan coherentemente a ambos modos.
- `data-bg-style` y `data-radius`: controlan textura de fondo y escala de radios sin romper la identidad de los temas *flat* (`nothing`, `nothing-os`, `windows-phone-metro`, `mac-system-1`).

## Reglas obligatorias al crear o editar un preset

1. **Contraste algorítmico WCAG 2.1 AA (`>= 4.5:1`):**
   - Toda combinación `paper` sobre `surface`, `paper` sobre `ink`, `muted` sobre `surface`, `signal` sobre `surface` y `onSignal` sobre `signal` DEBE pasar `contrastRatio(fg, bg) >= 4.5`.
   - Usa siempre la fábrica `makePalette(...)` y `ensureWcagAAContrast(...)` en `src/tokens.ts` para prevenir regresiones silenciosas.
   - Recomendación de diseño de paleta: deriva rampas perceptualmente uniformes en **OKLCH** (`https://oklch.com/`) y compila a Hex sRGB verificado.
2. **Carga dinámica de Google Fonts (sin bloquear el arranque):**
   - Declara `displayStack`, `sansStack`, `monoStack` y `googleFontsHref`.
   - Inyecta `<link rel="stylesheet">` bajo demanda cuando el usuario selecciona el preset (`loadGoogleFontStylesheet`).
   - **Prohibición estricta:** jamás incluyas `Helvetica` en ningún font stack. La base editorial es `Times New Roman` (display) + `Inter` (UI).
3. **Migración hacia atrás sin ruptura:**
   - Mapea presets retirados en `findThemePreset(...)` (ej. `apple-music` -> `nothing`, `material-you` -> `material-you-expressive`).
4. **Verificación automatizada:**
   - Ejecuta la batería unitaria sobre `ALL_THEME_PRESETS` (26 temas × 2 modos = 52 paletas) comprobando contraste `>= 4.5:1` y presencia exacta de los 20 IDs obligatorios.
