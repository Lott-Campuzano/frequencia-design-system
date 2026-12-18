# Nostalgia CSS (`@lott-campuzano/nostalgia-css`)

Réplica completa de **Nostalgia UI** construida **sin React** ni dependencias de framework: **HTML semántico**, **CSS ordenado por capas (`@layer`)**, **JavaScript vanilla ES modules** (`src/runtime/engines.js`), motor de animaciones **Audaz** (`src/audaz/`) y **Nostalgia Tailwind Engine JIT** (`src/tailwind/`), todo sin depender externamente de `tailwindcss` ni `framer-motion`.

> **Créditos y proyecto base — Nostalgia Tailwind Engine:**
> El módulo [`src/tailwind/`](./src/tailwind) integra la réplica propia de **[Tailwind CSS](https://github.com/tailwindlabs/tailwindcss)** (*[tailwindcss.com](https://tailwindcss.com/)*, creado por **Tailwind Labs Inc.** bajo licencia **MIT**): incluye `preflight.css` (cero `Helvetica`), todas las escalas y tokens semánticos Nostalgia, compilador JIT en JavaScript puro y observador reactivo del DOM (`initNostalgiaTailwind` / `createTailwindRuntime`) para usar clases utilitarias directamente en HTML sin build step ni dependencias externas.

> **Créditos y proyecto base — Motor Audaz:**
> El motor **Audaz** ([`src/audaz/`](./src/audaz), también accesible vía el alias retrocompatible [`src/motion/`](./src/motion)) reemplaza a **Framer Motion** y está basado en la arquitectura, física de resortes y API declarativa de **[Framer Motion / Motion](https://github.com/motiondivision/motion)** (*[motion.dev](https://motion.dev/)*), creado por **Framer B.V. y Matt Perry** bajo licencia **MIT**.
> Audaz ejecuta físicas de resortes reales, valores reactivos, gestos, arrastre elástico, layout FLIP, `AudazPresence` (`AnimatePresence`), scroll y coreografía Awwwards sobre **CSS `linear()`, `@starting-style`, `animation-timeline`, Web Animations API y Pointer Events**, con cero dependencias y respeto estricto a `prefers-reduced-motion` y `prefers-reduced-transparency`.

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
- `src/tailwind/`: **Nostalgia Tailwind Engine** en JavaScript puro (`theme.js`, `compiler.js`, `preflight.css`, `index.js` con `initNostalgiaTailwind` / `createTailwindRuntime` + `MutationObserver` y `TAILWIND_CREDITS`).
- `src/audaz/`: motor de animaciones **Audaz** en CSS + JS vanilla (con re-exportaciones retrocompatibles en `src/motion/`):
  - `spring.js`: oscilador armónico amortiguado (`solveSpring`), compilador a CSS `linear(...)` (`springToCssLinear`), runner rAF interrumpible (`createSpringRunner`), presets (`TACTILE_SPRING`, `SOFT_SPRING`, `HERO_SPRING`, `MAGNETIC_SPRING`, `SNAPPY_SPRING`, `BOUNCY_SPRING`, `AWWWARDS_EASE`) y valores reactivos (`audazValue`/`motionValue`, `springValue`, `transformValue`, `velocityValue`, `motionTemplate`).
  - `motion-blur.js`: **Motion Blur direccional impulsado por Bokeh (modo `movimiento`)** (`computeBokehMotionBlur`, `createBokehMotionBlur`) con filtro SVG anisotrópico `feGaussianBlur stdDeviation="bx by"` sensible al vector de velocidad `(vx, vy)`, tope `lowPower` de Bokeh y degradación a `0px` en `prefers-reduced-motion`.
  - `animate.js`: `animate()` (DOM vía WAAPI + resortes compilados + pulso Motion Blur automático + arreglos de keyframes por propiedad y modo numérico en rAF), `stagger()`, `sequence()`, `setAudazConfig()`/`setMotionConfig()`, `getAudazConfig()`, `isReducedMotion()`.
  - `gestures.js`: `attachGestures()` (`initial`, `animate`, `variants`, `whileHover`, `whileTap`, `whileFocus`, `whileInView`), `enableDrag()` (Pointer Events + restricciones elásticas + retorno con resorte), `inView()`, `scrollProgress()`, `flipLayout()`, `sharedLayoutTransition()`, `createLayoutGroup()`, `presenceEnter()`, `presenceExit()`, `createAnimationControls()`.
  - `choreography.js`: coreografía Awwwards/Nostalgia (`createStaggerReveal`, `attachMagneticPull`, `attachSpatialArtworkStage`, `mountAmbientRadioStage`, `mountPrecisionCursor`, `enhanceTactileSwitch`, `initAudaz` / `initNostalgiaMotion`).
  - `audaz.css`: capa `@layer motion` con resortes `linear(...)` precompilados (`--audaz-spring-*` + alias `--motion-spring-*`), `@starting-style` para `<dialog class="ns-modal">` y `.ns-drawer`, Scroll-Driven Animations (`animation-timeline: view() / scroll()`) y estilos de gestos/coreografía.
  - `index.js`: exportaciones unificadas, `AUDAZ_CREDITS` y fábrica `audaz(el, config)` (con alias `motion`).
- `docs/index.html`: demostración interactiva autocontenida en HTML/CSS/JS puro (30 presets, motores, laboratorio Audaz y laboratorio Nostalgia Tailwind JIT).

---

## Tabla de equivalencia: Framer Motion (proyecto base) ↔ Motor Audaz

| Framer Motion (proyecto base MIT) | Motor Audaz (`@lott-campuzano/nostalgia-css/audaz` + `audaz.css`) |
|---|---|
| `<motion.div initial animate whileHover whileTap whileFocus whileInView variants />` | `audaz(el, { initial, animate, whileHover, whileTap, whileFocus, whileInView, variants })` o `data-audaz="button\|card\|fade-up\|scale-in"` |
| `TACTILE_SPRING`, `SOFT_SPRING`, `HERO_SPRING`, `MAGNETIC_SPRING` | Presets en `spring.js` + variables CSS `--audaz-spring-tactile`, `--audaz-spring-soft`, `--audaz-spring-hero`, `--audaz-spring-magnetic`, `--audaz-spring-snappy`, `--audaz-spring-bouncy` |
| `useMotionValue` / `useSpring` / `useTransform` / `useVelocity` / `useMotionTemplate` | `audazValue()` / `motionValue()` / `springValue()` / `transformValue()` / `velocityValue()` / ``motionTemplate`...` `` |
| `animate()`, `stagger()`, `useAnimate()` timeline | `animate()`, `stagger()`, `sequence()` |
| `useAnimationControls()` | `createAnimationControls()` |
| `<MotionConfig reducedMotion="user">` / `useReducedMotion()` | `setAudazConfig({ reducedMotion })` / `isReducedMotion()` |
| `drag`, `dragConstraints`, `dragElastic`, `dragSnapToOrigin` | `enableDrag(el, { axis, constraints, elastic, snapToOrigin })` o `data-audaz="drag"` |
| `useInView` / `whileInView` | `inView(target, onEnter, { once, amount, margin })` |
| `useScroll` / `scroll` | `scrollProgress(onProgress, { target, container, axis })` o `data-audaz-scroll="progress\|reveal"` |
| `layout` / `layoutId` / `<LayoutGroup>` | `flipLayout(els, mutateDom)` / `sharedLayoutTransition(from, to)` / `createLayoutGroup(root)` / `data-audaz-layout-group` |
| `<AnimatePresence>` (`exit`) | `presenceEnter(parent, el, opts)` / `presenceExit(el, opts)` y `@starting-style` en CSS |
| `<StaggerReveal>` + `<StaggerItem>` | `createStaggerReveal(container)` o `data-audaz="stagger"` + `data-audaz="stagger-item"` |
| `useMagneticPull` / `<SpatialArtworkStage>` | `attachMagneticPull(el)` / `attachSpatialArtworkStage(el)` o `data-audaz="magnetic\|spatial"` |
| `<AmbientRadioStage>` / `<AwwwardsCursor>` / `<TactileSwitch>` | `mountAmbientRadioStage()` / `mountPrecisionCursor()` / `enhanceTactileSwitch()` |

---

## Uso rápido

### 1. Declarativo (HTML + CSS + 1 línea JS)

```html
<link rel="stylesheet" href="@lott-campuzano/nostalgia-css/layers.css" />

<button class="ns-btn" data-audaz="button" data-magnetic="true">Sintonizar</button>
<div class="ns-card" data-audaz="spatial">Carátula 3D</div>
<div data-audaz="stagger">
  <article class="ns-card" data-audaz="stagger-item">Elemento 1</article>
  <article class="ns-card" data-audaz="stagger-item">Elemento 2</article>
</div>

<script type="module">
  import { initAudaz } from "@lott-campuzano/nostalgia-css/audaz";
  initAudaz(document);
</script>
```

### 2. Programático

```js
import {
  animate,
  audaz,
  stagger,
  TACTILE_SPRING,
} from "@lott-campuzano/nostalgia-css/audaz";

const card = audaz(document.querySelector(".ns-card"), {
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

MIT — Lott-Campuzano. Incluye implementaciones propias con atribución explícita a **Tailwind CSS** (Tailwind Labs Inc., licencia MIT) y **Framer Motion / Motion** (Framer B.V., licencia MIT).
