"use client";

/**
 * Ejemplo completo de integración de Nostalgia UI en una aplicación React / Next.js.
 * Demuestra el selector en vivo `data-theme="[id-del-tema]"` con los 20 presets +
 * 6 estilos de radio, reproductor táctil, consola TUI y volumen.
 */
import { useState } from "react";
import {
  RadioNavbar,
  RadioPlayerCard,
  RadioTuiConsole,
  RadioVolumeControl,
  TactileButton,
  ThemeCustomizerProvider,
  useThemeCustomizer,
} from "../src";

function DemoStage() {
  const { setDrawerOpen, activePreset, resolvedTheme } = useThemeCustomizer();
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.82);
  const [muted, setMuted] = useState(false);

  return (
    <div className="min-h-screen bg-ink text-paper">
      <RadioNavbar
        brand="La Freqüencia"
        links={[
          { href: "#radio", label: "Radio", active: true },
          { href: "#presets", label: "20 Presets" },
          { href: "#tui", label: "Consola TUI" },
        ]}
        rightSlot={
          <TactileButton size="sm" variant="signal" magnetic onClick={() => setDrawerOpen(true)}>
            Tema: {activePreset.label} ({resolvedTheme})
          </TactileButton>
        }
      />

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
        <RadioPlayerCard
          title="Señal desde San José Tenería"
          artist="Artista Independiente · Estado de México"
          locutorName="SARI"
          locutorSymbol="SRI"
          locutorColor="#D32F2F"
          playing={playing}
          progressRatio={0.42}
          peaks={[0.3, 0.55, 0.8, 0.65, 0.45, 0.9, 0.72, 0.5, 0.85, 0.6, 0.4, 0.75]}
          onTogglePlay={() => setPlaying((p) => !p)}
        />

        <RadioVolumeControl
          volume={volume}
          muted={muted}
          onVolumeChange={setVolume}
          onToggleMute={() => setMuted((m) => !m)}
        />

        <RadioTuiConsole
          channel={`NOSTALGIA UI :: ${activePreset.id.toUpperCase()}`}
          bitrate="128K OPUS"
          listeners={4}
          lines={[
            `data-theme="${activePreset.id}" · data-mode="${resolvedTheme}"`,
            `Fuentes activas: ${activePreset.fontsLabel}`,
            "Contraste verificado algorítmicamente WCAG 2.1 AA >= 4.5:1",
          ]}
        />
      </main>
    </div>
  );
}

export default function NostalgiaUiExamplePage() {
  return (
    <ThemeCustomizerProvider>
      <DemoStage />
    </ThemeCustomizerProvider>
  );
}
