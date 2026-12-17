# Adaptación de Agent Skills en Nostalgia UI

Nostalgia UI integra **19 Agent Skills** dentro de [`.agent/skills/`](../.agent/skills/) para que tanto desarrolladores humanos como agentes de código construyan interfaces consistentes, accesibles y libres de *AI slop*.

---

## 1. Skills Principales de Diseño y Motor Visual (4)

| Skill en `.agent/skills/` | Repositorio de origen | Cómo se adaptó en Nostalgia UI |
|---|---|---|
| `awwwards-ui-design` | [`Nyx-abu/awwwards-ui-skill`](https://github.com/Nyx-abu/awwwards-ui-skill) | Se implementó `src/awwwards-motion.tsx` con movimiento en 3 capas (`StaggerReveal`, `SpatialArtworkStage`, `AmbientRadioStage`), cursor magnético opcional en `rAF` con `mix-blend-mode: difference`, auditoría espacial sin texto absoluto y rúbrica **UI-Max Scorecard**. |
| `material-design-3-ui` | [`skydashnet/material-design-3-ui-skill`](https://github.com/skydashnet/material-design-3-ui-skill) | Se tradujo a los roles tonales semánticos de `material-you-expressive` y `android-16` en `src/tokens.ts`, evitando "Materializar" solo con bordes redondos. |
| `liquid-glass-web` | [`gentpan/liquidglass`](https://github.com/gentpan/liquidglass) | Se integró el motor oficial `src/liquid-glass.js` **sin reescribirlo de memoria**, envuelto en `useLiquidGlass(...)` y activado en `liquid-glass`, `ios-27`, `macos-x-aqua` y `windows-aero`. |
| `nothing-design` | [`dominikmartn/nothing-design-skill`](https://github.com/dominikmartn/nothing-design-skill) | Se creó el preset `nothing` (reemplazando por completo el antiguo Apple Music) y `nothing-os`: OLED `#000` / `#F5F5F5`, cero sombras/blur/gradientes, `#D71921` como interrupción y tipografía `Silkscreen` + `Space Grotesk` + `Space Mono`. |

---

## 2. Tokens y Arquitectura (4)

| Skill en `.agent/skills/` | Origen | Adaptación concreta |
|---|---|---|
| `design-system` | [`nextlevelbuilder/ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Disciplina anti-*AI slop*, escala espacial 4px/8px y jerarquía editorial limpia. |
| `design-tokens` | [`Aboudjem/ui-ux-suite`](https://github.com/Aboudjem/ui-ux-suite) | Doble emisión CSS Hex + tupla RGB (`--signal` / `--signal-rgb`) compatible con opacidad de Tailwind. |
| `design-system-patterns` | [`wshobson/agents`](https://github.com/wshobson/agents) | Primitivas componibles (`TactileButton`, `TactileModal`, `RadioPlayerCard`) y preset Tailwind desacoplado. |
| `ux-ui-agent-skills` | [`plugin87/ux-ui-agent-skills`](https://github.com/plugin87/ux-ui-agent-skills) | Reglas de estados completos (idle/loading/playing/error) y verificación responsiva en 375px, 768px y 1440px. |

---

## 3. Cristal y Plataformas (4)

| Skill en `.agent/skills/` | Origen | Adaptación concreta |
|---|---|---|
| `glassmorphism` | [`bergside/awesome-design-skills`](https://github.com/bergside/awesome-design-skills) | Tinte de contraste sobre fondos complejos, transparencia controlada (0–65 %) y reflejos de borde especular. |
| `kmp-glassmorphism-skill` | [`Aks-4125/kmp-glassmorphism-skill`](https://github.com/Aks-4125/kmp-glassmorphism-skill) | Degradación segura en `prefers-reduced-transparency` y alcance acotado de superficies filtradas. |
| `platform-design-skills` | [`ehmo/platform-design-skills`](https://github.com/ehmo/platform-design-skills) | Fidelidad estructural entre familias de sistemas operativos (iOS, Android, macOS, Windows, Linux KDE/GNOME). |
| `mobile-ios-design` | [`wshobson/agents`](https://github.com/wshobson/agents) | Objetivos táctiles >= 44px y continuidad de audio móvil con Media Session API. |

---

## 4. Retro OS y TUI (4)

| Skill en `.agent/skills/` | Origen | Adaptación concreta |
|---|---|---|
| `retro-design-system` | [`NovusGFX/retro-design-system`](https://github.com/NovusGFX/retro-design-system) | Biseles 3D (`windows-95`, `windows-xp`, `beos`), rayas *pinstripe* (`macos-x-aqua`) y estética 1-bit (`mac-system-1`). |
| `designprompt` | [`ttmouse/skills`](https://github.com/ttmouse/skills) | Contratos deterministas de estilo por tema antes de implementar nuevos componentes. |
| `tui-design-pageton` | [`pageton/tui-design-skill`](https://github.com/pageton/tui-design-skill) | Componente `TuiPanel` y `RadioTuiConsole` con cabeceras monoespaciadas `[STATUS]` y bordes nítidos 0px. |
| `tui-design-podo` | [`podo/design-agent-skills`](https://github.com/podo/design-agent-skills) | Densidad técnica legible, `tabular-nums` y modo CRT broadcast (`teletext-crt`). |

---

## 5. Skills Propias Creadas para Nostalgia UI (3)

1. **[`theme-preset-engine`](../.agent/skills/theme-preset-engine/SKILL.md):** Reglas para tokens OKLCH/Hex, verificación algorítmica de contraste mínimo WCAG AA `>= 4.5:1` y carga dinámica de Google Fonts bajo `data-theme="[id]"`.
2. **[`nostalgia-component-builder`](../.agent/skills/nostalgia-component-builder/SKILL.md):** Guía de construcción de componentes con autenticidad histórica para `nothing-os`, `catppuccin-gnome`, `coloros-14`, `emui-8`, `iphone-os-1`, `webos`, `windows-phone-metro` y `android-lollipop`.
3. **[`design-docs-maintainer`](../.agent/skills/design-docs-maintainer/SKILL.md):** Mantenimiento sincronizado de tablas de presets, stacks tipográficos, guía del preset #21 y créditos comunitarios.
