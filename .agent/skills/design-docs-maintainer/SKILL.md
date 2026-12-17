---
name: design-docs-maintainer
description: Mantiene sincronizada la documentación en español de Nostalgia UI (README, tabla de los 20 presets, guía del preset #21, registro de adaptación de skills, recursos de diseñadores y sección de agradecimientos y créditos).
adapted_for: nostalgia-ui
version: 3.1.0
---

# Design Docs Maintainer (`nostalgia-ui`)

Skill propietaria de **Nostalgia UI** encargada de garantizar que cada cambio en tokens, presets o componentes se refleje con exactitud en la documentación Open Source en español.

## Inventario de documentación obligatoria

1. **`README.md`**: propósito, instalación rápida, integración `data-theme="[id-del-tema]"` + `localStorage`, resumen de componentes reutilizables y enlace al repositorio principal `Lott-Campuzano/frequencia`.
2. **`docs/PRESETS.md`**: tabla exacta de los **20 presets obligatorios** de Nostalgia UI + los 6 estilos de radio (ID, nombre, fuentes Google Fonts, polaridad Claro/Oscuro y carácter visual) + **Guía rápida paso a paso para añadir el preset #21**.
3. **`docs/SKILLS-ADAPTATION.md`**: mapa completo de cómo se adaptó cada skill en `.agent/skills/` (Tokens y Arquitectura, Cristal y Plataformas, Retro OS y TUI, y las 3 skills propias).
4. **`docs/CREDITOS-Y-RECURSOS.md`**: herramientas de diseño (Radix Colors, Realtime Colors, OKLCH Color Picker, Catppuccin Palette, Fontjoy, Typescale, Typewolf, Component Gallery, Laws of UX) y **Agradecimientos y Créditos** completos a todos los repositorios comunitarios, `VoltAgent/awesome-design-md`, **GitLab Pajamas Design System** y **GitLab Agent Skills**.

## Lista de verificación antes de publicar una versión

- [ ] Ninguna referencia obsoleta a `frequencia-design-system` o `apple-music` en guías activas.
- [ ] Cero apariciones de `Helvetica` en stacks tipográficos documentados o CSS.
- [ ] Todos los enlaces de créditos apuntan a los repositorios públicos oficiales verificados.
- [ ] La tabla de `docs/PRESETS.md` coincide 1 a 1 con `NOSTALGIA_PRESETS` en `src/tokens.ts`.
