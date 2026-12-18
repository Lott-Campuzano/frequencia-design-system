# Nostalgia CSS (`@lott-campuzano/nostalgia-css`)

Réplica completa de **Nostalgia UI** construida **sin React** ni dependencias de framework: **HTML semántico**, **CSS ordenado por capas (`@layer`)**, **JavaScript vanilla ES modules** (`src/runtime/engines.js`) y **Nostalgia Motion** (`src/motion/`), la readaptación/traducción nativa a CSS + JS vanilla de toda la biblioteca Motion de React.

> **Nota sobre `framer-motion` vs. Nostalgia CSS Motion:** el paquete original `motion` (`framer-motion`) es exclusivo de React y vive en [`packages/react-nostalgia`](../react-nostalgia) dentro de `nostalgia-ui`. En `packages/nostalgia-css`, el módulo [`src/motion/`](./src/motion) traduce sus físicas de resortes, valores reactivos, gestos, arrastre, layout FLIP, `AnimatePresence`, scroll y coreografía Awwwards a **CSS moderno (`linear()`, `@starting-style`, `animation-timeline`) + Web Animations API + Pointer Events** con cero dependencias y respeto estricto a `prefers-reduced-motion` y `prefers-reduced-transparency`.

> **Regla de versionado:** `nostalgia-css` es independiente y **no hereda la numeración de versiones de La Freqüencia**.

---

## Instalación con Wrench

```bash
wrench install nostalgia --stack vanilla
```

---

## Estructura

- `src/styles/layers.css`: cascada `@layer reset, tokens, themes, components, motion, utilities, overrides;`, controles globales `--ui-opacity`, `--ui-radius`, `--ui-radius-media`, variantes por `[data-theme]` (30 presets) y los 8 estados obligatorios.
- `src/styles/responsive-auto.css`: responsividad automática multi-pantalla con container queries (`@container`), escalas fluidas `clamp()`, áreas táctiles `>= 44px` y soporte `safe-area-inset`.
- `src/components/*.css`: 13 hojas modulares (`navbar`, `player-bar`, `surface-card`, `drawer`, `modal`, `media`, `avatar`, `embed`, `button`, `input`, `slider`, `badge`, `list`).
- `src/runtime/engines.js`: controlador vanilla para los 30 presets, **Fractal** (24 tipos de cristal), **Bokeh** (7 modos + bajo consumo), **Pigmento** (contraste WCAG AA + APCA + modo seguridad) y **Serifa** (3 kits de 3 fuentes + 30 presets de tipografía cruzada vía `data-font-preset`).
- `src/motion/`: traducción completa de React Motion a CSS + JS vanilla:
  - `spring.js`: oscilador armónico amortiguado (`solveSpring`), compilador a CSS `linear(...)` (`springToCssLinear`), runner rAF interrumpible (`createSpringRunner`), presets (`TACTILE_SPRING`, `SOFT_SPRING`, `HERO_SPRING`, `MAGNETIC_SPRING`, `SNAPPY_SPRING`, `BOUNCY_SPRING`, `AWWWARDS_EASE`), y valores reactivos (`motionValue`, `springValue`, `transformValue`, `velocityValue`, `motionTemplate`).
  - `animate.js`: `animate()` (DOM vía WAAPI + resortes compilados y numérico en rAF), `stagger()`, `sequence()`, `setMotionConfig()`, `getMotionConfig()`, `isReducedMotion()`.
  - `gestures.js`: `attachGestures()` (`initial`, `animate`, `variants`, `whileHover`, `whileTap`, `whileFocus`, `whileInView`), `enableDrag()` (Pointer Events + restricciones elásticas + retorno con resorte), `inView()`, `scrollProgress()`, `flipLayout()`, `sharedLayoutTransition()`, `createLayoutGroup()`, `presenceEnter()`, `presenceExit()`, `createAnimationControls()`.
  - `choreography.js`: traducción 1:1 de la coreografía Awwwards/Nostalgia (`createStaggerReveal`, `attachMagneticPull`, `attachSpatialArtworkStage`, `mountAmbientRadioStage`, `mountPrecisionCursor`, `enhanceTactileSwitch`, `initNostalgiaMotion`).
  - `motion.css`: capa `@layer motion` con resortes `linear(...)` precompilados, `@starting-style` para `<dialog class="ns-modal">` y `.ns-drawer`, Scroll-Driven Animations (`animation-timeline: view() / scroll()`) y estilos de gestos/coreografía.
  - `index.js`: exportaciones unificadas y fábrica `motion(el, config)`.
- `docs/index.html`: demostración interactiva autocontenida en HTML/CSS/JS puro (30 presets, motores y laboratorio Nostalgia Motion).

---

## Tabla de equivalencia: React Motion (`framer-motion`) ↔ Nostalgia CSS Motion

| React (`framer-motion` / `react-nostalgia`) | Nostalgia CSS Motion (`@lott-campuzano/nostalgia-css/motion` + `motion.css`) |
|---|---|
| `<motion.div initial animate whileHover whileTap whileFocus whileInView variants />` | `motion(el, { initial, animate, whileHover, whileTap, whileFocus, whileInView, variants })` o `data-motion="button\|card\|fade-up\|scale-in"` |
| `TACTILE_SPRING`, `SOFT_SPRING`, `HERO_SPRING`, `MAGNETIC_SPRING` | Mismos presets en `spring.js` + variables CSS `--motion-spring-tactile`, `--motion-spring-soft`, `--motion-spring-hero`, `--motion-spring-magnetic`, `--motion-spring-snappy`, `--motion-spring-bouncy` |
| `useMotionValue` / `useSpring` / `useTransform` / `useVelocity` / `useMotionTemplate` | `motionValue()` / `springValue()` / `transformValue()` / `velocityValue()` / ``motionTemplate`...` `` |
| `animate()`, `stagger()`, `useAnimate()` timeline | `animate()`, `stagger()`, `sequence()` |
| `useAnimationControls()` | `createAnimationControls()` |
| `<MotionConfig reducedMotion="user">` / `useReducedMotion()` | `setMotionConfig({ reducedMotion })` / `isReducedMotion()` |
| `drag`, `dragConstraints`, `dragElastic`, `dragSnapToOrigin` | `enableDrag(el, { axis, constraints, elastic, snapToOrigin })` o `data-motion="drag"` |
| `useInView` / `whileInView` | `inView(target, onEnter, { once, amount, margin })` |
| `useScroll` / `scroll` | `scrollProgress(onProgress, { target, container, axis })` o `data-motion-scroll="progress\|reveal"` |
| `layout` / `layoutId` / `<LayoutGroup>` | `flipLayout(els, mutateDom)` / `sharedLayoutTransition(from, to)` / `createLayoutGroup(root)` / `data-motion-layout-group` |
| `<AnimatePresence>` (`exit`) | `presenceEnter(parent, el, opts)` / `presenceExit(el, opts)` y `@starting-style` en CSS |
| `<StaggerReveal>` + `<StaggerItem>` | `createStaggerReveal(container)` o `data-motion="stagger"` + `data-motion="stagger-item"` |
| `useMagneticPull` / `<SpatialArtworkStage>` | `attachMagneticPull(el)` / `attachSpatialArtworkStage(el)` o `data-motion="magnetic\|spatial"` |
| `<AmbientRadioStage>` / `<AwwwardsCursor>` / `<TactileSwitch>` | `mountAmbientRadioStage()` / `mountPrecisionCursor()` / `enhanceTactileSwitch()` |

---

## Uso rápido

### 1. Declarativo (HTML + CSS + 1 línea JS)

```html
<link rel="stylesheet" href="@lott-campuzano/nostalgia-css/layers.css" />

<button class="ns-btn" data-motion="button" data-magnetic="true">Sintonizar</button>
<div class="ns-card" data-motion="spatial">Carátula 3D</div>
<div data-motion="stagger">
  <article class="ns-card" data-motion="stagger-item">Elemento 1</article>
  <article class="ns-card" data-motion="stagger-item">Elemento 2</article>
</div>

<script type="module">
  import { initNostalgiaMotion } from "@lott-campuzano/nostalgia-css/motion";
  initNostalgiaMotion(document);
</script>
```

### 2. Programático (API imperativa equivalente a Motion)

```js
import {
  animate,
  flipLayout,
  motion,
  presenceEnter,
  presenceExit,
  stagger,
  TACTILE_SPRING,
} from "@lott-campuzano/nostalgia-css/motion";

const card = motion(document.querySelector(".ns-card"), {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  whileHover: { y: -3, scale: 1.01 },
  whileTap: { scale: 0.98 },
  transition: TACTILE_SPRING,
});

animate(".ns-list-item", { opacity: 1, y: 0 }, { delay: stagger(0.06) });
```

## Pruebas

```bash
npm test
```

## Licencia

MIT — Lott-Campuzano.
