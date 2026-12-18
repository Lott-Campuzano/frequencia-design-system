# Nostalgia UI — Catálogo Canónico de los 30 Presets

Cada preset se activa con `data-theme="[id]"` junto con `data-mode="light" | "dark"` y permite combinar de forma independiente cualquiera de los **30 presets de tipografía cruzada** mediante `data-font-preset="[id]"` (selector **Serifa**). Las **60 paletas** (30 presets × Claro/Oscuro) pasan validación automática dual **WCAG 2.1 AA (`>= 4.5:1`)** y **APCA (`|Lc| >= 60`)** en **Pigmento**, con cero `Helvetica`.

---

## Tabla Oficial de los 30 Presets

| # | `data-theme` ID | Nombre canónico y alias | Categoría | Notas / Reemplazos / Desambiguaciones |
|---:|---|---|---|---|
| 1 | `editorial-clasico` | Editorial Clásico (Portales) | Editorial | Base tipográfica `Times New Roman + Inter + JetBrains Mono` |
| 2 | `nintendo-wii` | Nintendo Wii (Metepec) | Consola | **Reemplaza a Material You Expressive** *(migración automática)* |
| 3 | `nintendo-gamecube` | Nintendo GameCube (Ixtapan) | Consola | **Reemplaza a Liquid Glass** *(Fractal activo por defecto)* |
| 4 | `xbox-original` | Xbox Original (1ra Gen) (Toluca) | Consola | **Reemplaza a Nothing** *(migración automática)* |
| 5 | `spotify` | Spotify Style (Pedregal) | Streaming | Contraste denso de catálogo |
| 6 | `soundcloud` | SoundCloud Style (Matorrales) | Streaming | Estudio independiente y acento naranja |
| 7 | `ios-27` | iOS 27 (Tenancingo) | OS Moderno | Cristal Fractal extra claro y radios amplios |
| 8 | `android-16` | Android 16 (Bosques) | OS Moderno | Superficies tonales minerales |
| 9 | `nothing-os` | Nothing OS (Lerma) | OS Moderno | OLED puro, 0 sombras/0 blur, `Silkscreen` + `#D71921` |
| 10 | `ios-7` | iOS 7 (Villa) | Móvil Clásico | Filetes 1px y traslucidez limpia |
| 11 | `macos-x-aqua` | Mac OS X Aqua (Manantiales) | Retro OS | Rayas pinstripe + cápsulas Fractal |
| 12 | `coloros-14` | ColorOS 14 (Guerrero) | OS Moderno | Aquamorphic fluido |
| 13 | `emui-8` | EMUI 8 (Malinalco) | Móvil Clásico | Cerúleo estructurado |
| 14 | `windows-xp` | Windows XP Luna (Teneria) | Retro OS | Beige Luna + marcos cobalto |
| 15 | `catppuccin-gnome` | GNOME / Catppuccin (Zitacuaro) | OS Moderno | Catppuccin Latte y Mocha |
| 16 | `opencode-tui` | OpenCode TUI (Cienega) | TUI / CRT | Rejilla monoespaciada 0px y barras `[STATUS]` |
| 17 | `mac-system-1` | Macintosh System 1 (Trinidad) | Retro OS | 1-bit binario 1984 con sombra dura |
| 18 | `windows-95` | Windows 95 (Ixtapita) | Retro OS | Bisel 3D clásico `#D4D0C8` y esquinas 0px |
| 19 | `beos` | **BeOS (Acapulco)** | Retro OS | **Desambiguación oficial BeOS (Acapulco)** |
| 20 | `windows-aero` | Windows Vista / 7 (Tonatico) | Retro OS | Cristal Fractal celeste Aero |
| 21 | `iphone-os-1` | iPhone OS 1 (Coatepec) | Móvil Clásico | Listas agrupadas 2007 |
| 22 | `webos` | **webOS Palm (Madero)** | Móvil Clásico | **Desambiguación oficial webOS Palm (Madero)** |
| 23 | `windows-phone-metro` | Windows Phone Frutiger Metro (Cerrito) | Móvil Clásico | Bloques 0px y títulos monumentales en minúscula |
| 24 | `android-lollipop` | Android 5.0 Lollipop (Quiroga) | Móvil Clásico | Elevación de papel Material 1.0 |
| 25 | `arch-kde` | Arch + KDE Plasma (Janitzio) | OS Moderno | Breeze + azul oficial Arch `#1793D1` |
| 26 | `teletext-crt` | Teletext / CRT (Reforma) | TUI / CRT | Fósforo broadcast + scanlines opcionales |
| 27 | `deezer` | Deezer Style (Tampico) | Streaming | Negro profundo + púrpura eléctrico |
| 28 | `fl-studio` | FL Studio (Altamira) | Estudio | Consola DAW grafito/pizarra y acento ámbar |
| 29 | `framer` | Framer (Chiapas) | Estudio | Retícula geométrica ultra nítida |
| 30 | `apple-music` | Apple Music style (Veracruz) | Streaming | Superficie cristalina y acento carmesí |

---

## Verificación

Ejecuta la suite de pruebas para verificar las 60 paletas (WCAG AA + APCA), los 24 cristales de Fractal, los 7 modos de Bokeh y los 30 presets de Serifa:

```bash
node tests/presets-wcag-apca.test.ts
```
