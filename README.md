# Nostalgia UI (`@lott-campuzano/nostalgia-ui`)

Repositorio único y unificado de todo el ecosistema **Nostalgia UI**: núcleo agnóstico (**30 presets**, tokens globales, motores **Fractal**, **Bokeh**, **Pigmento**, selector **Serifa**, trazabilidad de forks, skills y documentación espejo), la implementación en React ([`packages/react-nostalgia`](./packages/react-nostalgia)) y la réplica sin React ([`packages/nostalgia-css`](./packages/nostalgia-css)).

> **Política estricta de versionado:** `nostalgia-ui` (incluidos `packages/react-nostalgia` y `packages/nostalgia-css`) es independiente y **no hereda la numeración de versiones ni releases de La Freqüencia**.

---

## Estructura dentro de este repositorio (`Lott-Campuzano/nostalgia-ui`)

| Ruta / Paquete | Rol | Notas clave |
|---|---|---|
| Raíz (`src/`, `engines/`, `selectors/`, `forks/`, `docs/`, `.agent/`) | Núcleo agnóstico (`@lott-campuzano/nostalgia-ui`) | 30 presets canónicos, tokens globales (`--ui-opacity`, `--ui-radius`, `--ui-radius-media`), Fractal, Bokeh, Pigmento, Serifa |
| [`packages/react-nostalgia`](./packages/react-nostalgia) | Implementación en React (`@lott-campuzano/react-nostalgia`) | **Aviso explícito: `motion` (Framer Motion) es exclusivo de React.** 4 hooks + 13 componentes completos |
| [`packages/nostalgia-css`](./packages/nostalgia-css) | Réplica sin React (`@lott-campuzano/nostalgia-css`) | HTML/CSS por capas (`@layer`), JavaScript vanilla, traducción completa **Nostalgia Motion** (`src/motion/` con CSS `linear()` + WAAPI + Pointer Events) y playground [`docs/index.html`](./packages/nostalgia-css/docs/index.html) |

### Repositorios hermanos del ecosistema

- **[`wrench`](https://github.com/Lott-Campuzano/wrench)** *(reemplaza a Venus)*: instalador en un solo comando, preflight selectivo y selector React vs. vanilla sobre este repositorio.
- **[`behemoth`](https://github.com/Lott-Campuzano/behemoth)**: suite Playwright/E2E, contraste WCAG/APCA y verificación de controles globales para La Freqüencia.
- **[`frequencia`](https://github.com/Lott-Campuzano/frequencia)**: estación de radio consumidora *(único proyecto con releases/versiones propias)*.

---

## Motores, Selectores y Controles Globales

- **Fractal (evolución de Liquid Glass):** aberración cromática en bordes, refracción/deformación (*efecto popote en vaso traslúcido*) con `engines/fractal/shader.frag`, soporte SVG `liquid-glass.js` + `fallback.css`, y **24 tipos de cristal**.
- **Bokeh:** 7 modos ópticos (`movimiento`, `radial`, `miniatura`, `gaussiano`, `fondo`, `selectivo`, `de-lente`), parámetros realistas, modo bajo consumo y respeto estricto a `prefers-reduced-motion`.
- **Pigmento:** escalas perceptuales OKLCH claro/oscuro automáticas (12 pasos), validación dual **WCAG 2.1 AA (`>= 4.5:1`)** y **APCA (`|Lc| >= 60`)**, más modo de seguridad automático ante valores extremos.
- **Serifa:** máximo 3 tipografías por paleta (cero `Helvetica`), generador de **3 kits de 3 fuentes** + enlaces de búsqueda y **30 presets de tipografía cruzada** (`data-font-preset` independiente de `data-theme`).
- **Controles globales:** `--ui-opacity` afecta `navbar`, `drawers`, `modales`, `cards`, `paneles` y `reproductor`; `--ui-radius` y `--ui-radius-media` afectan botones, contenedores, miniaturas, portadas, fotos, avatares y embeds.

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
# Ejecuta todas las pruebas (core + react-nostalgia + nostalgia-css)
npm test
```

## Licencia

Publicado bajo licencia **MIT** por **Lott-Campuzano**.
