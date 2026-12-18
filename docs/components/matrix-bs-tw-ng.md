# Matriz de Paridad de Componentes: Bootstrap vs. Tailwind vs. Angular vs. Nostalgia UI

Esta matriz alinea la anatomía, slots, controles globales (`--ui-opacity`, `--ui-radius`, `--ui-radius-media`) y los **8 estados obligatorios** (`default`, `hover`, `active`, `focus-visible`, `disabled`, `loading`, `error`, `empty`) entre `react-nostalgia` (React + `motion` exclusivo) y `nostalgia-css` (HTML/CSS por capas + JS vanilla).

| Componente | Equivalente Bootstrap | Equivalente Tailwind UI | Equivalente Angular Material | Implementación React (`react-nostalgia`) | Implementación Vanilla (`nostalgia-css`) | Controles globales aplicados | Slots anatómicos por `[data-theme]` |
|---|---|---|---|---|---|---|---|
| **Navbar** | `.navbar` | Sticky header bar | `mat-toolbar` | `Navbar` | `.ns-navbar` (`navbar.css`) | `--ui-opacity`, `--ui-radius`, `--ui-blur` | `brand`, `links`, `actions`, `mobile-drawer` |
| **PlayerBar** | Media bar / Card | Audio player bar | Custom toolbar + slider | `PlayerBar` | `.ns-player` (`player-bar.css`) | `--ui-opacity`, `--ui-radius`, `--ui-radius-media`, Fractal | `status`, `artwork`, `transport`, `volume`, `telemetry` |
| **SurfaceCard** | `.card` | Surface panel card | `mat-card` | `SurfaceCard` | `.ns-card` (`surface-card.css`) | `--ui-opacity`, `--ui-radius`, Fractal | `header`, `body`, `footer`, `chrome-accent` |
| **Drawer** | `.offcanvas` | Slide-over panel | `mat-sidenav` / `mat-drawer` | `Drawer` | `.ns-drawer` (`drawer.css`) | `--ui-opacity`, `--ui-radius`, `--ui-blur` | `backdrop`, `header`, `content`, `footer` |
| **Modal** | `.modal` | Dialog overlay | `MatDialog` | `Modal` | `.ns-modal` (`modal.css`) | `--ui-opacity`, `--ui-radius`, `--ui-blur` | `backdrop`, `title`, `body`, `actions` |
| **Media** | `.figure` / `.ratio` | Aspect media frame | Card media | `Media` | `.ns-media` (`media.css`) | `--ui-radius-media`, Bokeh opcional | `frame`, `caption`, `fallback` |
| **Avatar** | `.rounded-circle` / badge | Avatar frame | Avatar token | `Avatar` | `.ns-avatar` (`avatar.css`) | `--ui-radius-media` | `image`, `initials`, `presence-dot` |
| **Embed** | `.ratio` iframe wrapper | Responsive embed | CDK overlay/frame | `Embed` | `.ns-embed` (`embed.css`) | `--ui-radius-media`, `--ui-opacity` | `chrome-bar`, `viewport`, `fallback-error` |
| **Button** | `.btn` | Interactive button | `mat-button` / `mat-flat-button` | `Button` (`motion`) | `.ns-btn` (`button.css`) | `--ui-radius` (`--ui-radius-btn`), `--ui-opacity` | `icon-start`, `label`, `spinner`, `icon-end` |
| **Input** | `.form-control` | Form input | `mat-form-field` | `Input` | `.ns-input` (`input.css`) | `--ui-radius` (`--ui-radius-btn`), `--ui-opacity` | `label`, `control`, `hint`, `error-message` |
| **Slider** | `.form-range` | Range input | `mat-slider` | `Slider` | `.ns-slider` (`slider.css`) | `--ui-radius`, `--signal` | `label`, `track`, `thumb`, `value-readout` |
| **Badge** | `.badge` | Status pill | `mat-chip` / `mat-badge` | `Badge` | `.ns-badge` (`badge.css`) | `--ui-radius` | `dot`, `label`, `dismiss` |
| **List** | `.list-group` | Stacked list | `mat-list` | `List` | `.ns-list` (`list.css`) | `--ui-opacity`, `--ui-radius`, `--ui-radius-media` | `header`, `item`, `leading-media`, `trailing-meta`, `empty-slot` |

---

## Contrato de los 8 Estados Obligatorios

| Estado | Atributo / Pseudoclase | Comportamiento visual y a11y requerido |
|---|---|---|
| `default` | `[data-state="default"]` | Paleta verificada WCAG AA + APCA, bordes del preset activo. |
| `hover` | `:hover` / `[data-state="hover"]` | Contraste de borde o superficie incrementado; en React resorte suave (respetando `prefers-reduced-motion`). |
| `active` | `:active` / `[data-state="active"]` | Retroalimentación táctil inmediata (`translateY(1px)` / compresión leve). |
| `focus-visible` | `:focus-visible` / `[data-state="focus-visible"]` | Anillo exterior `2px solid var(--signal)` con `outline-offset: 2px`. |
| `disabled` | `:disabled` / `[aria-disabled="true"]` / `[data-state="disabled"]` | Opacidad reducida (`0.48`), `cursor: not-allowed`, sin eventos de puntero. |
| `loading` | `[aria-busy="true"]` / `[data-state="loading"]` | Indicador visible (`role="status"`), prevención de doble envío, sin animaciones infinitas si `prefers-reduced-motion`. |
| `error` | `[aria-invalid="true"]` / `[data-state="error"]` | Borde `--error`, mensaje accesible con `role="alert"` y contraste AA/APCA garantizado. |
| `empty` | `[data-state="empty"]` | Contenedor con borde discontinuo, texto explicativo `--muted` y acción sugerida opcional. |
