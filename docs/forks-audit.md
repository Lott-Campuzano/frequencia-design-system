# Auditoría de Forks, Referencias Abiertas y Licencias (`nostalgia-ui`)

Este documento acompaña al registro estructurado [`forks/manifest.json`](../forks/manifest.json) y garantiza trazabilidad completa de licencias, decisiones de diseño y documentación revisada antes de construir los motores y componentes de **Nostalgia UI**.

> **Regla de cumplimiento:** Ningún activo propietario ni contenido con licencia restrictiva se copia al repositorio. Todo el código de Nostalgia UI se distribuye bajo licencia **MIT**, compatible con referencias MIT/Apache-2.0 y consultas documentales abiertas.

---

## 1. Frameworks y Bibliotecas de Componentes Auditadas

| Proyecto | Licencia | Documentación revisada | Qué adopta Nostalgia UI |
|---|---|---|---|
| **Bootstrap** | MIT | `getbootstrap.com/docs` | Anatomía consistente de `Navbar`, `Drawer` (Offcanvas), `Modal`, `Card`, `Input`, `Badge` y `List`; estados visuales coherentes en CSS sin framework. |
| **Tailwind CSS** *(Tailwind Labs Inc.)* | MIT | `tailwindcss.com/docs` · `github.com/tailwindlabs/tailwindcss` | **Replicado internamente dentro de Nostalgia UI** como **Nostalgia Tailwind Engine** (`engines/tailwind/` + `packages/nostalgia-css/src/tailwind/`): Preflight, escalas de diseño, tokens RGB componibles (`rgb(var(--surface-rgb) / <alpha-value>)`), compilador JIT, variantes, valores arbitrarios, `@apply`, directivas `@tailwind`/`@nostalgia`, plugin de PostCSS 8, CLI `nostalgia-tw` y runtime JIT de navegador, eliminando cualquier dependencia externa de `tailwindcss`. |
| **Angular Material / CDK** | MIT | `material.angular.io` | Contratos estrictos de accesibilidad (`role="dialog"`, `aria-modal`, `Escape`, foco visible, `aria-busy`, `aria-invalid`) replicados en `react-nostalgia` y `nostalgia-css`. |

---

## 2. Motores de Color y Contraste Auditados (Base de **Pigmento**)

| Sistema | Licencia | Documentación revisada | Aporte técnico a `engines/pigmento/` |
|---|---|---|---|
| **Adobe Leonardo** | Apache-2.0 | `leonardocolor.io` | Ajuste orientado a metas cuantitativas de contraste (WCAG AA y APCA) en lugar de valores hex arbitrarios. |
| **Material Theme Builder** | Apache-2.0 | `m3.material.io/styles/color` | Separación de roles `surface`, `surface-2`, `surface-3`, `signal` y `on-signal` sincronizados en Claro y Oscuro. |
| **ColorJourney** | MIT | `github.com/hchiam/colorjourney` | Curvas suaves de luminancia y croma que evitan saltos bruscos entre pasos de una escala. |
| **Radix Colors** | MIT | `radix-ui.com/colors` | Estructura de 12 pasos funcionales (`app-bg` a `high-contrast-text`) con paridad entre modo Claro y Oscuro. |
| **OKLCH Color Picker** | MIT | `oklch.com` | Espacio perceptual OKLab/OKLCH con recorte seguro a gamut sRGB mediante búsqueda binaria. |
| **Realtime Colors** | MIT | `realtimecolors.com` | Flujo de previsualización instantánea de jerarquía visual en `nostalgia-css/docs/index.html` y `CustomizerDrawer`. |
| **Catppuccin Palette** | MIT | `catppuccin.com/palette` | Paletas Latte y Mocha validadas contra WCAG AA y APCA en el preset #15 `GNOME / Catppuccin (Zitacuaro)`. |

---

## 3. Tipografía, Taxonomía de Componentes y Heurísticas UX (Base de **Serifa** y QA)

| Referencia | Licencia / Tipo | Documentación revisada | Aporte concreto |
|---|---|---|---|
| **Fontjoy** | MIT | `fontjoy.com` | Equilibrio entre contraste display/cuerpo y límite estricto de 3 familias en `selectors/serifa/kits.ts`. |
| **Typescale** | Referencia web | `typescale.com` | Escalas modulares fluidas con `clamp()` en `src/tokens/base.css` y enlaces de apoyo en `selectors/serifa/search-links.ts`. |
| **Typewolf** | Referencia web | `typewolf.com` | Curación de combinaciones tipográficas de producción, con cero `Helvetica`. |
| **The Component Gallery** | MIT | `component.gallery` | Vocabulario canónico de los 13 componentes compartidos entre `react-nostalgia` y `nostalgia-css`. |
| **Laws of UX** | Referencia editorial (CC-BY-NC-4.0, sin copia de assets) | `lawsofux.com` | Ley de Fitts (objetivos táctiles `>= 44px`), Ley de Hick (categorías claras para 30 presets), Ley de Jakob y Proximidad. |

---

## 4. Motor de Animaciones Auditado (Base de **Audaz**)

| Proyecto | Licencia | Documentación revisada | Aporte técnico a `engines/audaz/` |
|---|---|---|---|
| **Framer Motion (Motion)** *(Framer B.V. / Matt Perry)* | MIT | `motion.dev` · `github.com/motiondivision/motion` | Base arquitectónica y de diseño de API para **Audaz** (reemplazo propio sin dependencias externas): física de oscilador armónico amortiguado compilada a CSS `linear(...)`, **Motion Blur direccional acoplado a Bokeh `movimiento`**, valores reactivos (`motionValue`/`springValue`/`transformValue`/`velocityValue`/`motionTemplate`), `animate()`, `stagger()`, `sequence()`, gestos (`whileHover`/`whileTap`/`whileFocus`/`whileInView`), arrastre elástico (`drag`), FLIP (`layout`/`layoutId`/`AudazGroup`) y presencia (`AudazPresence`/`AnimatePresence` + `@starting-style`) tanto en `packages/react-nostalgia` como en `packages/nostalgia-css`. |

---

## 5. Motor de Utilidades CSS Integrado (Base de **Nostalgia Tailwind Engine**)

| Proyecto | Licencia | Documentación revisada | Aporte técnico a `engines/tailwind/` y `packages/nostalgia-css/src/tailwind/` |
|---|---|---|---|
| **Tailwind CSS** *(Tailwind Labs Inc.)* | MIT | `tailwindcss.com/docs` · `github.com/tailwindlabs/tailwindcss` | Base arquitectónica y de gramática de utilidades replicada internamente en **Nostalgia Tailwind Engine** sin dependencias externas: Preflight (`preflight.css` sin `Helvetica`), 22 paletas + tokens semánticos RGB de Nostalgia UI (`<alpha-value>`), escalas de espaciado/tipografía/layout/grid/bordes/sombras/filtros/gradientes/transformaciones componibles, variantes responsivas (`sm..2xl`), de estado (`hover`, `focus-visible`, `disabled`, `group-*`, `peer-*`), `dark:`, `@container`, valores arbitrarios `[...]`, modificadores de opacidad `/NN`, expansión de `@apply`, directivas `@tailwind`/`@nostalgia`, hoisting de `@layer`, plugin PostCSS 8 (`postcss-plugin.mjs`), CLI `nostalgia-tw` y runtime JIT reactivo de navegador (`MutationObserver`). |
