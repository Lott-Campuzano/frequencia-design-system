# React Nostalgia (`@lott-campuzano/react-nostalgia`)

Implementación oficial en **React** del sistema de diseño **Nostalgia UI**: 13 componentes con slots anatómicos por `[data-theme]`, los 8 estados obligatorios (`default`, `hover`, `active`, `focus-visible`, `disabled`, `loading`, `error`, `empty`) y los 4 hooks de motores (`useFractal`, `useBokeh`, `usePigmento`, `useSerifa`).

> **AVISO IMPORTANTE — `motion` (Framer Motion) ES EXCLUSIVO DE REACT:**
> La capa de física de resortes y microinteracciones (`motion` / `framer-motion`) utilizada en `react-nostalgia` es **exclusiva de aplicaciones basadas en React** (Next.js, Vite + React, Remix, Astro con islas React).
> Si tu proyecto **no usa React** (HTML, CSS y JavaScript vanilla o frameworks sin React), usa **[`packages/nostalgia-css`](../nostalgia-css)** dentro de este mismo repositorio (`nostalgia-ui`) o elige el stack `vanilla` al ejecutar **`wrench install nostalgia`**.

> **Regla de versionado:** `react-nostalgia` mantiene independencia total y **no hereda la numeración de versiones ni releases de La Freqüencia**.

---

## Instalación con Wrench

```bash
wrench install nostalgia --stack react
```

## Hooks disponibles

- **`useFractal(ref, config)`**: conecta el motor óptico **Fractal** (24 tipos de cristal, aberración cromática en bordes, refracción tipo popote en vaso traslúcido y fallback automático en bajo consumo / `prefers-reduced-transparency`).
- **`useBokeh(ref, config)`**: controla los **7 modos de Bokeh** (`movimiento`, `radial`, `miniatura`, `gaussiano`, `fondo`, `selectivo`, `de-lente`) con modo bajo consumo y `prefers-reduced-motion`.
- **`usePigmento(options)`**: calcula escalas OKLCH claro/oscuro, contraste dual **WCAG 2.1 AA + APCA** y activa el modo de seguridad automático ante valores extremos.
- **`useSerifa(options)`**: gestiona `data-font-preset` de forma **independiente de `data-theme`**, ofrece **30 presets de tipografía cruzada**, **3 kits de 3 fuentes** + enlaces de búsqueda y restablecimiento inmediato.

## Componentes (13)

Todos respetan `--ui-opacity`, `--ui-radius`, `--ui-radius-media` y los 8 estados (`default`, `hover`, `active`, `focus-visible`, `disabled`, `loading`, `error`, `empty`):

`Navbar` · `PlayerBar` · `SurfaceCard` · `Drawer` · `Modal` · `Media` · `Avatar` · `Embed` · `Button` · `Input` · `Slider` · `Badge` · `List`

## Pruebas

```bash
npm test
```

## Licencia

MIT — Lott-Campuzano.
