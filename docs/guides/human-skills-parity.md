# Guía Humana Espejo de Agent Skills, QA y Responsividad Automática

Este documento traduce a lenguaje claro para diseñadores y desarrolladores humanos **todas las reglas contenidas en las Agent Skills de `.agent/skills/`**, garantizando paridad total entre el trabajo humano y el asistido por agentes.

---

## 1. Mapa de Paridad: Skills → Reglas Prácticas Humanas

| Área | Skills en `.agent/skills/` | Regla práctica obligatoria para humanos |
|---|---|---|
| **Sistema de temas y tokens** | `theme-preset-engine`, `design-tokens`, `design-system` | Usar siempre variables semánticas (`--ink`, `--surface`, `--paper`, `--signal`, `--ui-opacity`, `--ui-radius`, `--ui-radius-media`) en lugar de colores o radios fijos. Jamás usar `Helvetica`. |
| **Anatomía y componentes** | `nostalgia-component-builder`, `design-system-patterns`, `ux-ui-agent-skills`, `designprompt` | Todo componente debe implementar slots por `[data-theme]` y los **8 estados obligatorios**: `default`, `hover`, `active`, `focus-visible`, `disabled`, `loading`, `error` y `empty`. |
| **Cristal y óptica (Fractal + Bokeh)** | `liquid-glass-web`, `glassmorphism`, `kmp-glassmorphism-skill` | Usar `engines/fractal/` (24 cristales, aberración cromática en bordes y efecto popote con fallback CSS) y `engines/bokeh/` (7 modos + bajo consumo). Nunca aplicar filtros pesados sobre toda la página ni bloquear la lectura cuando `prefers-reduced-transparency` o `prefers-reduced-motion` están activos. |
| **Utilidades CSS (Nostalgia Tailwind Engine)** | `design-tokens`, `design-system` | Usar **Nostalgia Tailwind Engine** (`engines/tailwind/` + `packages/nostalgia-css/src/tailwind/`, basado en Tailwind CSS MIT) integrado en Nostalgia UI — no instalar `tailwindcss` externo. Preferir tokens semánticos (`bg-surface`, `text-paper`, `border-line`, `rounded-ui`) sobre colores fijos. |
| **Coreografía y movimiento (Audaz)** | `awwwards-ui-design` | Usar el motor propio **Audaz** (`engines/audaz/`, basado en Framer Motion MIT), que reemplaza por completo a `framer-motion` tanto en React (`packages/react-nostalgia`) como en HTML/CSS/JS vanilla (`packages/nostalgia-css`), con resortes compilados a `linear()`, Motion Blur direccional impulsado por Bokeh (`movimiento`), transiciones GPU (`transform`/`opacity`) y degradación instantánea bajo `prefers-reduced-motion`. |
| **Fidelidad de plataformas y retro** | `platform-design-skills`, `mobile-ios-design`, `retro-design-system`, `material-design-3-ui`, `nothing-design`, `tui-design-pageton`, `tui-design-podo` | Respetar el carácter estructural de cada uno de los **30 presets canónicos** (p. ej. 0 sombras/0 blur en `nothing-os`, biseles 3D en `windows-95`/`xbox-original`, pestaña amarilla en `BeOS (Acapulco)`, tarjetas fluidas en `webOS Palm (Madero)`, cristal Fractal en `Nintendo GameCube (Ixtapan)`/`iOS 27`). |
| **Documentación sincronizada** | `design-docs-maintainer` | Al añadir o ajustar un preset, motor o componente, actualizar el catálogo, la matriz BS/TW/NG y las pruebas de contraste WCAG/APCA en el mismo cambio. |

---

## 2. Lista de Verificación QA (Contraste WCAG + APCA y Controles Globales)

1. **Contraste dual (Pigmento):**
   - Texto de cuerpo y controles: **WCAG 2.1 AA `>= 4.5:1`** y **APCA `|Lc| >= 60`**.
   - Texto principal: **WCAG `>= 7.0:1`** recomendado y **APCA `|Lc| >= 75`**.
   - Cuando `--ui-opacity` baja a niveles extremos (`< 0.36`), confirmar que **Modo Seguridad Pigmento** emite alerta y refuerza contraste/scrim automáticamente.
2. **Alcance global real:**
   - Mover `--ui-opacity` debe reflejarse inmediatamente en `navbar`, `drawers`, `modales`, `cards`, `paneles` y `reproductor`.
   - Mover `--ui-radius` y `--ui-radius-media` debe reflejarse en botones, contenedores, miniaturas, portadas, fotos, avatares y embeds.
3. **Independencia tipográfica (Serifa):**
   - Cambiar `data-font-preset` (30 presets o 3 kits de 3 fuentes) **no debe alterar `data-theme`**, y pulsar **Restablecer tipografía** debe volver limpiamente a la tipografía nativa del tema activo.
   - Máximo **3 familias tipográficas** por paleta.
4. **Sin FOUC en carga inicial:**
   - Recargar la página con cualquier preset, modo claro/oscuro, `data-font-preset` y controles globales debe restaurar el estado antes del primer pintado (`<head>` síncrono).

---

## 3. Estándar de Responsividad Automática Multi-Pantalla

- **Puntos de comprobación obligatorios:** móvil estrecho (`375px`), tablet (`768px`), portátil/escritorio (`1440px`) y pantallas anchas (`>= 1920px`).
- **Reglas CSS base:**
  - Contenedores con `container-type: inline-size` y rejillas adaptables con `minmax(min(100%, 16rem), 1fr)`.
  - Tipografía y espaciado fluidos mediante `clamp()` sin saltos bruscos ni desbordamiento horizontal (`scrollWidth <= innerWidth`).
  - Áreas interactivas táctiles mínimas de `44x44 px` en dispositivos táctiles (`pointer: coarse`) y `env(safe-area-inset-bottom)` en barras inferiores móviles.
  - Navegación completa por teclado (`Tab`, `Shift+Tab`, `Escape`, `:focus-visible` de alto contraste).
