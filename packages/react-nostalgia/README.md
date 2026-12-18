# React Nostalgia (`@lott-campuzano/react-nostalgia`)

Implementación oficial en **React** del sistema de diseño **Nostalgia UI**: 13 componentes con slots anatómicos por `[data-theme]`, los 8 estados obligatorios (`default`, `hover`, `active`, `focus-visible`, `disabled`, `loading`, `error`, `empty`), 5 hooks de motores (`useFractal`, `useBokeh`, `usePigmento`, `useSerifa`, `useAudaz`) y el adaptador React del motor de animaciones propio **Audaz**.

> **MOTOR DE UTILIDADES CSS INTEGRADO (REEMPLAZO DE TAILWIND CSS EXTERNO):**
> Al instalar Nostalgia UI no necesitas instalar `tailwindcss`: el repositorio incluye **Nostalgia Tailwind Engine** ([`engines/tailwind`](../../engines/tailwind)) con Preflight, escalas completas, tokens semánticos RGB, compilador JIT, `@apply`, plugin de PostCSS 8 (`@lott-campuzano/nostalgia-ui/tailwind/postcss`) y CLI `nostalgia-tw`.
> **Créditos y proyecto base:** Basado en **[Tailwind CSS](https://github.com/tailwindlabs/tailwindcss)** (*Tailwind Labs Inc.*, licencia **MIT**).
>
> **MOTOR DE ANIMACIONES AUDAZ (REEMPLAZO DE FRAMER MOTION):**
> `react-nostalgia` **ya no depende de `framer-motion`**. Todas sus animaciones, físicas de resortes, gestos, arrastre, layout FLIP (`layout` / `layoutId`) y transiciones de presencia (`AudazPresence` / `AnimatePresence`) son ejecutadas por **Audaz** ([`engines/audaz`](../../engines/audaz) + [`src/audaz/`](./src/audaz)), sin dependencias de terceros más allá de React.
>
> **Créditos y proyecto base:** **Audaz** está basado en la arquitectura, física de resortes y diseño de API declarativa de **[Framer Motion / Motion](https://github.com/motiondivision/motion)** (*[motion.dev](https://motion.dev/)*), creado por **Framer B.V. y Matt Perry** bajo licencia **MIT**. Si tu proyecto **no usa React**, tanto **Audaz** como el runtime JIT de **Nostalgia Tailwind Engine** están disponibles en HTML/CSS/JS vanilla dentro de **[`packages/nostalgia-css`](../nostalgia-css)**.

> **Regla de versionado:** `react-nostalgia` mantiene independencia total y **no hereda la numeración de versiones ni releases de La Freqüencia**.

---

## Instalación con Wrench

```bash
wrench install nostalgia --stack react
```

## Hooks disponibles (5 motores + API completa de Audaz)

- **`useAudaz(ref, config)`** *(+ `useMotionBlur`, `useReducedMotion`, `useMotionValue` / `useAudazValue`, `useSpring`, `useTransform`, `useVelocity`, `useMotionTemplate`, `useInView`, `useScroll`, `useAnimationControls`, `useAnimate`, `usePresence`)*: conecta el motor de animaciones **Audaz** (resortes físicos compilados a CSS `linear(...)`, **Motion Blur direccional impulsado por Bokeh `movimiento`** vía SVG anisotrópico `feGaussianBlur`, gestos, arrastre elástico, FLIP `layout`/`layoutId` y presencia).
- **`useFractal(ref, config)`**: conecta el motor óptico **Fractal** (24 tipos de cristal, aberración cromática en bordes, refracción tipo popote en vaso traslúcido y fallback automático en bajo consumo / `prefers-reduced-transparency`).
- **`useBokeh(ref, config)`**: controla los **7 modos de Bokeh** (`movimiento`, `radial`, `miniatura`, `gaussiano`, `fondo`, `selectivo`, `de-lente`) con modo bajo consumo y `prefers-reduced-motion`.
- **`usePigmento(options)`**: calcula escalas OKLCH claro/oscuro, contraste dual **WCAG 2.1 AA + APCA** y activa el modo de seguridad automático ante valores extremos.
- **`useSerifa(options)`**: gestiona `data-font-preset` de forma **independiente de `data-theme`**, ofrece **30 presets de tipografía cruzada**, **3 kits de 3 fuentes** + enlaces de búsqueda y restablecimiento inmediato.

## Componentes Audaz en React

- **`audaz.<tag>`** (con alias 1:1 **`motion.<tag>`**): `audaz.div`, `audaz.button`, `audaz.aside`, `audaz.section`, `audaz.span`, `audaz.a`, `audaz.article`, etc., con `initial`, `animate`, `exit`, `variants`, `transition`, `whileHover`, `whileTap`, `whileFocus`, `whileInView`, `viewport`, `drag`, `dragConstraints`, `dragElastic`, `dragSnapToOrigin`, `layout`, `layoutId`, `magnetic` y `spatial`.
- **`AudazPresence`** (alias `AnimatePresence`) con `mode="sync" | "wait" | "popLayout"`, `initial={false}` y `onExitComplete`.
- **`AudazConfig`** (alias `MotionConfig`) y **`AudazGroup`** (alias `LayoutGroup`).

## Componentes UI (13)

Todos respetan `--ui-opacity`, `--ui-radius`, `--ui-radius-media` y los 8 estados (`default`, `hover`, `active`, `focus-visible`, `disabled`, `loading`, `error`, `empty`):

`Navbar` · `PlayerBar` · `SurfaceCard` · `Drawer` · `Modal` · `Media` · `Avatar` · `Embed` · `Button` · `Input` · `Slider` · `Badge` · `List`

## Pruebas

```bash
npm test
```

## Licencia

MIT — Lott-Campuzano. Incluye implementaciones propias con atribución explícita a **Tailwind CSS** (Tailwind Labs Inc., licencia MIT) y **Framer Motion / Motion** (Framer B.V., licencia MIT).
