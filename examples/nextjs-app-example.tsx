/**
 * Ejemplo completo de integración en Next.js App Router + Tailwind CSS.
 * Copia este archivo en tu proyecto, importa `@lott-campuzano/frequencia-design-system/styles.css`
 * y agrega `frequenciaTailwindPreset` en tu `tailwind.config.ts`.
 */
"use client";

import { useState } from "react";
import {
  LocutorSealBadge,
  TactileButton,
  TactileSurface,
  TactileSwitch,
  ThemeCustomizerProvider,
  useThemeCustomizer,
} from "../src";

function DemoConsole() {
  const { setDrawerOpen, resolvedTheme, config } = useThemeCustomizer();
  const [liveMode, setLiveMode] = useState(true);

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <TactileSurface elevated className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">
              Preset activo: {config.preset} · Modo {resolvedTheme}
            </p>
            <h1 className="font-display text-3xl font-bold text-paper">
              Consola táctil de demostración
            </h1>
          </div>
          <LocutorSealBadge symbol="XND" color="#0F766E" name="Xander" active={liveMode} />
        </div>

        <div className="mt-5 space-y-4">
          <TactileSwitch
            checked={liveMode}
            onChange={setLiveMode}
            label="Señal al aire"
            description="Ejemplo de interruptor físico con física de resorte Framer Motion."
          />

          <div className="flex flex-wrap gap-2">
            <TactileButton variant="signal" onClick={() => setDrawerOpen(true)}>
              Abrir personalizador visual
            </TactileButton>
            <TactileButton variant="hardware" size="md">
              Botón físico de hardware
            </TactileButton>
          </div>
        </div>
      </TactileSurface>
    </main>
  );
}

export default function ExamplePage() {
  return (
    <ThemeCustomizerProvider>
      <DemoConsole />
    </ThemeCustomizerProvider>
  );
}
