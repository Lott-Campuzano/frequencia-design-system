# Nostalgia UI (`@lott-campuzano/nostalgia-ui`)

Repositorio único y unificado de todo el ecosistema **Nostalgia UI**: núcleo agnóstico (**30 presets**, tokens globales, motores **Fractal**, **Bokeh**, **Pigmento**, **Audaz**, **Nostalgia Tailwind Engine**, selector **Serifa**, trazabilidad de forks, skills y documentación espejo), la implementación en React ([`packages/react-nostalgia`](./packages/react-nostalgia)) y la réplica sin React ([`packages/nostalgia-css`](./packages/nostalgia-css)).

> **Política estricta de versionado:** `nostalgia-ui` (incluidos `packages/react-nostalgia` y `packages/nostalgia-css`) es independiente y **no hereda la numeración de versiones ni releases de La Freqüencia**.

---

## Estructura dentro de este repositorio (`Lott-Campuzano/nostalgia-ui`)

| Ruta / Paquete | Rol | Notas clave |
|---|---|---|
| Raíz (`src/`, `engines/`, `selectors/`, `forks/`, `docs/`, `.agent/`) | Núcleo agnóstico (`@lott-campuzano/nostalgia-ui`) | 30 presets canónicos, tokens globales (`--ui-opacity`, `--ui-radius`, `--ui-radius-media`), **Fractal**, **Bokeh**, **Pigmento**, **Audaz**, **Nostalgia Tailwind Engine** y **Serifa** |
| [`engines/tailwind`](./engines/tailwind) | Motor de utilidades **Nostalgia Tailwind Engine** | **Replica por completo Tailwind CSS dentro de Nostalgia UI**: Preflight, escalas completas, tokens semánticos RGB, compilador JIT, variantes, `@apply`, PostCSS 8 y CLI `nostalgia-tw`, **sin depender externamente de `tailwindcss`** |
| [`engines/audaz`](./engines/audaz) | Motor de animaciones propio **Audaz** | **Reemplaza completamente a Framer Motion** en todo el ecosistema (React + HTML/CSS/JS vanilla), sin dependencias externas |
| [`packages/react-nostalgia`](./packages/react-nostalgia) | Implementación en React (`@lott-campuzano/react-nostalgia`) | 5 hooks (`useFractal`, `useBokeh`, `usePigmento`, `useSerifa`, `useAudaz`), 13 componentes completos y adaptador React de **Audaz** (`audaz.*`, `motion.*`, `AudazPresence`/`AnimatePresence`), sin `tailwindcss` ni `framer-motion` externos |
| [`packages/nostalgia-css`](./packages/nostalgia-css) | Réplica sin React (`@lott-campuzano/nostalgia-css`) | HTML/CSS por capas (`@layer`), JavaScript vanilla, motor **Audaz** (`src/audaz/`), **runtime JIT de Nostalgia Tailwind Engine** (`src/tailwind/`) y playground [`docs/index.html`](./packages/nostalgia-css/docs/index.html) |

### Repositorios hermanos del ecosistema

- **[`wrench`](https://github.com/Lott-Campuzano/wrench)** *(reemplaza a Venus)*: instalador en un solo comando, preflight selectivo y selector React vs. vanilla sobre este repositorio.
- **[`behemoth`](https://github.com/Lott-Campuzano/behemoth)**: suite Playwright/E2E, contraste WCAG/APCA y verificación de controles globales para La Freqüencia.
- **[`frequencia`](https://github.com/Lott-Campuzano/frequencia)**: estación de radio consumidora *(único proyecto con releases/versiones propias)*.

---

## Motores, Selectores y Controles Globales

- **Nostalgia Tailwind Engine (réplica integrada de Tailwind CSS):** motor de utilidades CSS autocontenido en [`engines/tailwind/`](./engines/tailwind) y runtime JIT para navegador en [`packages/nostalgia-css/src/tailwind/`](./packages/nostalgia-css/src/tailwind). Al instalar Nostalgia UI se incluyen Preflight (cero `Helvetica`), todas las paletas y escalas de espaciado/tipografía/layout/grid/bordes/sombras/filtros/gradientes/transformaciones + tokens semánticos Nostalgia (`ink`, `paper`, `surface`, `surface-2`, `surface-3`, `line`, `muted`, `signal`, `acid`, `live`, `rounded-ui`, `rounded-ui-btn`, `rounded-ui-media`), compilador JIT de utilidades y variantes (`sm..2xl`, `hover`, `focus-visible`, `disabled`, `group-*`, `peer-*`, `dark:`, `@container`, valores arbitrarios `[...]`, opacidad `/NN`), expansión de `@apply`, directivas `@tailwind`/`@nostalgia`, plugin de PostCSS 8 (`@lott-campuzano/nostalgia-ui/tailwind/postcss`) y CLI `nostalgia-tw`, eliminando por completo la dependencia externa de `tailwindcss`.
- **Audaz (reemplazo de Framer Motion + Motion Blur con Bokeh):** motor de animaciones unificado en [`engines/audaz/`](./engines/audaz), [`packages/react-nostalgia/src/audaz/`](./packages/react-nostalgia/src/audaz) y [`packages/nostalgia-css/src/audaz/`](./packages/nostalgia-css/src/audaz). Incluye física de resortes real (oscilador armónico amortiguado compilado a CSS `linear(...)` y runner rAF interrumpible), **Motion Blur direccional impulsado por Bokeh (modo `movimiento`)** con filtro SVG anisotrópico `feGaussianBlur stdDeviation="bx by"` sensible al vector de velocidad `(vx, vy)` en arrastres, FLIP y transiciones (con tope `lowPower` de Bokeh y degradación a `0px` en `prefers-reduced-motion`), `animate()` con arreglos de keyframes por propiedad, `stagger()`, `sequence()`, valores reactivos (`motionValue`/`audazValue`, `springValue`, `transformValue`, `velocityValue`, `motionTemplate`), gestos (`whileHover`, `whileTap`, `whileFocus`, `whileInView`, `variants`), arrastre elástico con Pointer Events (`drag`, `dragConstraints`, `dragElastic`, `dragSnapToOrigin`), layout FLIP (`layout`, `layoutId`, `AudazGroup`/`LayoutGroup`), presencia al montar/desmontar (`AudazPresence`/`AnimatePresence`, `presenceEnter`/`presenceExit`, `@starting-style`), scroll (`useScroll`/`scrollProgress`, `animation-timeline`) y coreografía Awwwards.
- **Fractal (evolución de Liquid Glass):** aberración cromática en bordes, refracción/deformación (*efecto popote en vaso traslúcido*) con `engines/fractal/shader.frag`, soporte SVG `liquid-glass.js` + `fallback.css`, y **24 tipos de cristal**.
- **Bokeh:** 7 modos ópticos (`movimiento`, `radial`, `miniatura`, `gaussiano`, `fondo`, `selectivo`, `de-lente`), parámetros realistas, modo bajo consumo y respeto estricto a `prefers-reduced-motion`.
- **Pigmento:** escalas perceptuales OKLCH claro/oscuro automáticas (12 pasos), validación dual **WCAG 2.1 AA (`>= 4.5:1`)** y **APCA (`|Lc| >= 60`)**, más modo de seguridad automático ante valores extremos.
- **Serifa:** máximo 3 tipografías por paleta (cero `Helvetica`), generador de **3 kits de 3 fuentes** + enlaces de búsqueda y **30 presets de tipografía cruzada** (`data-font-preset` independiente de `data-theme`).
- **Controles globales:** `--ui-opacity` afecta `navbar`, `drawers`, `modales`, `cards`, `paneles` y `reproductor`; `--ui-radius` y `--ui-radius-media` afectan botones, contenedores, miniaturas, portadas, fotos, avatares y embeds.

---

## Créditos y Atribuciones Obligatorias

### 1. Nostalgia Tailwind Engine — Basado en Tailwind CSS (Licencia MIT)

> **Proyecto base declarado:** El motor interno **Nostalgia Tailwind Engine** (`engines/tailwind/` y `packages/nostalgia-css/src/tailwind/`) replica la arquitectura de utilidades, Preflight, escalas de diseño, variantes, `@apply` y flujo PostCSS de **[Tailwind CSS](https://github.com/tailwindlabs/tailwindcss)** (*[tailwindcss.com](https://tailwindcss.com/)*), creado por **Tailwind Labs Inc.** bajo licencia **MIT**.
>
> Nostalgia UI integra esta implementación propia sin dependencias externas para que al instalar Nostalgia ya se cuente con todas las utilidades de Tailwind sin instalar `tailwindcss` por separado, preservando el reconocimiento explícito al proyecto original en código (`TAILWIND_CREDITS`), manifiesto ([`forks/manifest.json`](./forks/manifest.json)), auditoría ([`docs/forks-audit.md`](./docs/forks-audit.md)) y documentación.

### 2. Motor Audaz — Basado en Framer Motion / Motion (Licencia MIT)

> **Proyecto base declarado:** El motor de animaciones **Audaz** está basado en la arquitectura, física de resortes y diseño de API declarativa de **[Framer Motion / Motion](https://github.com/motiondivision/motion)** (*[motion.dev](https://motion.dev/)*), creado por **Framer B.V. y Matt Perry** bajo licencia **MIT**.
>
> **Audaz** reimplementa y adapta ese modelo desde cero sin dependencias externas (`framer-motion` ha sido reemplazado por completo en `nostalgia-ui`, `packages/react-nostalgia`, `packages/nostalgia-css` y consumidores del ecosistema), unificando el motor tanto para React como para HTML/CSS/JS vanilla y preservando el reconocimiento explícito al proyecto original en código (`AUDAZ_CREDITS`), auditoría ([`forks/manifest.json`](./forks/manifest.json) y [`docs/forks-audit.md`](./docs/forks-audit.md)) y documentación.

---

## Documentación

- [Catálogo completo de los 30 presets (`docs/PRESETS.md`)](./docs/PRESETS.md)
- [Auditoría de forks, referencias y licencias (`docs/forks-audit.md`)](./docs/forks-audit.md) y [`forks/manifest.json`](./forks/manifest.json)
- [Guía humana espejo de Agent Skills, QA y responsividad (`docs/guides/human-skills-parity.md`)](./docs/guides/human-skills-parity.md)
- [Matriz de paridad Bootstrap / Tailwind / Angular / Nostalgia UI (`docs/components/matrix-bs-tw-ng.md`)](./docs/components/matrix-bs-tw-ng.md)
- [React Nostalgia (`packages/react-nostalgia/README.md`)](./packages/react-nostalgia/README.md)
- [Nostalgia CSS (`packages/nostalgia-css/README.md`)](./packages/nostalgia-css/README.md)

---

## Pruebas automatizadas

```bash
# Ejecuta todas las pruebas (core + audaz + tailwind-engine + react-nostalgia + nostalgia-css)
npm test
```

## Licencia

Publicado bajo licencia **MIT** por **Lott-Campuzano**. Incluye implementaciones propias con atribución explícita a **Tailwind CSS** (Tailwind Labs Inc., MIT) y **Framer Motion / Motion** (Framer B.V., MIT).
