# Nostalgia UI Core (`@lott-campuzano/nostalgia-ui`)

Núcleo agnóstico y compartido del sistema de diseño **Nostalgia UI**: catálogo canónico de **30 presets**, tokens globales (`--ui-opacity`, `--ui-radius`, `--ui-radius-media`), motores ópticos y perceptuales (**Fractal**, **Bokeh**, **Pigmento**), selector tipográfico (**Serifa**), trazabilidad de forks, Agent Skills y documentación espejo para humanos.

> **Política de versionado:** `nostalgia-ui` es independiente y **no hereda la numeración de versiones ni releases de La Freqüencia**.

---

## Arquitectura del Ecosistema

| Repositorio | Rol | Nota clave |
|---|---|---|
| **`nostalgia-ui`** *(este repo)* | Catálogo canónico de 30 presets, tokens, motores, selectores, forks, skills y docs espejo | Base agnóstica compartida (cero acoplamiento a framework) |
| **[`react-nostalgia`](https://github.com/Lott-Campuzano/react-nostalgia)** | Implementación en React de componentes, estados y hooks | **`motion` (Framer Motion) es exclusivo de React** |
| **[`nostalgia-css`](https://github.com/Lott-Campuzano/nostalgia-css)** | Réplica de componentes, estados, capas CSS y runtime vanilla | HTML/CSS por capas + JavaScript vanilla (sin React) |
| **[`wrench`](https://github.com/Lott-Campuzano/wrench)** | Instalador en un solo comando y base del gestor de paquetes propio | Preflight selectivo, selector React vs. vanilla, `registry/` |
| **[`behemoth`](https://github.com/Lott-Campuzano/behemoth)** | Programa de pruebas E2E, contraste WCAG/APCA y controles globales | Auditoría automatizada de La Freqüencia |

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
- [Créditos y recursos comunitarios (`docs/CREDITOS-Y-RECURSOS.md`)](./docs/CREDITOS-Y-RECURSOS.md)

---

## Pruebas automatizadas

```bash
npm test
# o directamente con Node 22+:
node tests/presets-wcag-apca.test.ts
```

## Licencia

Publicado bajo licencia **MIT** por **Lott-Campuzano**.
