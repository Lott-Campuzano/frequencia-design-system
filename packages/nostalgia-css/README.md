# Nostalgia CSS (`@lott-campuzano/nostalgia-css`)

Réplica completa de **Nostalgia UI** construida **sin React** ni dependencias de framework: **HTML semántico**, **CSS ordenado por capas (`@layer`)** y **JavaScript vanilla ES modules** (`src/runtime/engines.js`).

> **Nota sobre animaciones:** `motion` (Framer Motion) es exclusivo de [`packages/react-nostalgia`](../react-nostalgia) dentro de `nostalgia-ui`. `nostalgia-css` utiliza transiciones nativas CSS y respeta estrictamente `prefers-reduced-motion` y `prefers-reduced-transparency`.

> **Regla de versionado:** `nostalgia-css` es independiente y **no hereda la numeración de versiones de La Freqüencia**.

---

## Instalación con Wrench

```bash
wrench install nostalgia --stack vanilla
```

## Estructura

- `src/styles/layers.css`: cascada `@layer reset, tokens, themes, components, utilities, overrides;`, controles globales `--ui-opacity`, `--ui-radius`, `--ui-radius-media`, variantes por `[data-theme]` (30 presets) y los 8 estados obligatorios.
- `src/styles/responsive-auto.css`: responsividad automática multi-pantalla con container queries (`@container`), escalas fluidas `clamp()`, áreas táctiles `>= 44px` y soporte `safe-area-inset`.
- `src/components/*.css`: 13 hojas modulares (`navbar`, `player-bar`, `surface-card`, `drawer`, `modal`, `media`, `avatar`, `embed`, `button`, `input`, `slider`, `badge`, `list`).
- `src/runtime/engines.js`: controlador vanilla para los 30 presets, **Fractal** (24 tipos de cristal), **Bokeh** (7 modos + bajo consumo), **Pigmento** (contraste WCAG AA + APCA + modo seguridad) y **Serifa** (3 kits de 3 fuentes + 30 presets de tipografía cruzada vía `data-font-preset`).
- `docs/index.html`: demostración interactiva autocontenida en HTML/CSS/JS puro.

## Pruebas

```bash
npm test
```

## Licencia

MIT — Lott-Campuzano.
