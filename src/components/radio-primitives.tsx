/**
 * Nostalgia UI — Componentes reutilizables específicos de radio y audio:
 * reproductor táctil, espectro/waveform, barra de navegación, control de volumen
 * y panel de consola TUI. Todos responden automáticamente a `data-theme="[id]"`
 * y `data-mode="light" | "dark"`.
 */
"use client";

import type { ReactNode } from "react";
import { motion } from "../../packages/react-nostalgia/src/audaz/index.tsx";
import { SpatialArtworkStage } from "../awwwards-motion";
import {
  LocutorSealBadge,
  SOFT_SPRING,
  TACTILE_SPRING,
  TactileButton,
  TactileSlider,
  TactileSurface,
  TuiPanel,
} from "../primitives";

export type RadioNavLink = {
  href: string;
  label: string;
  active?: boolean;
};

/** Barra de navegación superior adaptable a los 26 temas de Nostalgia UI. */
export function RadioNavbar({
  brand,
  logoSrc,
  links,
  rightSlot,
}: {
  brand: string;
  logoSrc?: string;
  links: RadioNavLink[];
  rightSlot?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
        <div className="inline-flex items-center gap-2 font-display text-lg font-bold text-paper">
          {logoSrc ? <img src={logoSrc} alt="" width={22} height={22} className="h-5 w-5" /> : null}
          <span>{brand}</span>
        </div>
        <nav aria-label="Navegación principal" className="hidden items-center gap-1 md:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
                item.active ? "font-semibold text-signal" : "text-muted hover:text-paper"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">{rightSlot}</div>
      </div>
    </header>
  );
}

/** Espectrómetro ligero basado en picos precalculados (waveform JSON) sin decodificar audio. */
export function RadioWaveform({
  peaks,
  progressRatio = 0,
  label = "Espectro de audio",
}: {
  peaks: number[];
  progressRatio?: number;
  label?: string;
}) {
  const safePeaks = peaks.length ? peaks : [0.25, 0.5, 0.72, 0.4, 0.85, 0.62, 0.35, 0.78, 0.55, 0.3];
  const clamped = Math.max(0, Math.min(1, progressRatio));

  return (
    <div
      role="img"
      aria-label={label}
      className="flex h-12 w-full items-end gap-1 rounded-xl border border-line bg-surface-2/60 px-2.5 py-2"
    >
      {safePeaks.map((p, idx) => {
        const played = idx / safePeaks.length <= clamped;
        const heightPct = Math.max(14, Math.min(100, Math.round(p * 100)));
        return (
          <motion.span
            key={idx}
            initial={false}
            animate={{ height: `${heightPct}%` }}
            transition={SOFT_SPRING}
            className={`flex-1 rounded-full ${played ? "bg-signal" : "bg-line-strong"}`}
          />
        );
      })}
    </div>
  );
}

/** Control táctil de volumen con acceso rápido a silencio. */
export function RadioVolumeControl({
  volume,
  muted,
  onVolumeChange,
  onToggleMute,
}: {
  volume: number;
  muted: boolean;
  onVolumeChange: (v: number) => void;
  onToggleMute: () => void;
}) {
  const pct = Math.round((muted ? 0 : volume) * 100);
  return (
    <div className="flex items-center gap-3">
      <TactileButton
        size="sm"
        variant="ghost"
        onClick={onToggleMute}
        aria-label={muted ? "Activar sonido" : "Silenciar"}
      >
        {muted ? "Mudo" : "Audio"}
      </TactileButton>
      <div className="flex-1">
        <TactileSlider
          id="nostalgia-volume-slider"
          label="Volumen"
          min={0}
          max={100}
          value={pct}
          suffix="%"
          onChange={(v) => onVolumeChange(v / 100)}
        />
      </div>
    </div>
  );
}

/** Tarjeta de reproductor reutilizable lista para integrarse en cualquier proyecto web. */
export function RadioPlayerCard({
  title,
  artist,
  coverUrl,
  locutorName,
  locutorSymbol = "LOC",
  locutorColor = "#D94E1F",
  playing,
  peaks = [],
  progressRatio = 0,
  onTogglePlay,
  onNext,
  onPrevious,
}: {
  title: string;
  artist: string;
  coverUrl?: string | null;
  locutorName: string;
  locutorSymbol?: string;
  locutorColor?: string;
  playing: boolean;
  peaks?: number[];
  progressRatio?: number;
  onTogglePlay: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
}) {
  return (
    <TactileSurface elevated className="p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-muted">
          {playing ? "En vivo · 24/7" : "Listo para reproducir"}
        </span>
        <LocutorSealBadge
          symbol={locutorSymbol}
          color={locutorColor}
          name={locutorName}
          active={playing}
          compact
        />
      </div>

      <div className="grid items-center gap-6 md:grid-cols-12">
        <div className="space-y-4 md:col-span-7">
          <div>
            <h2 className="truncate font-display text-2xl font-bold text-paper sm:text-3xl">
              {title}
            </h2>
            <p className="mt-1 truncate text-sm text-muted">{artist}</p>
          </div>

          <RadioWaveform peaks={peaks} progressRatio={progressRatio} />

          <div className="flex items-center gap-2.5">
            {onPrevious ? (
              <TactileButton size="icon" variant="hardware" magnetic onClick={onPrevious} aria-label="Anterior">
                ‹
              </TactileButton>
            ) : null}
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              transition={TACTILE_SPRING}
              onClick={onTogglePlay}
              className="grid h-12 w-12 place-items-center rounded-full bg-signal text-sm font-bold text-[var(--on-signal)]"
              aria-label={playing ? "Pausar" : "Reproducir"}
            >
              {playing ? "❚❚" : "▶"}
            </motion.button>
            {onNext ? (
              <TactileButton size="icon" variant="hardware" magnetic onClick={onNext} aria-label="Siguiente">
                ›
              </TactileButton>
            ) : null}
          </div>
        </div>

        <div className="md:col-span-5">
          <SpatialArtworkStage className="mx-auto aspect-square max-w-[240px] overflow-hidden rounded-2xl border border-line bg-surface-2">
            {coverUrl ? (
              <img src={coverUrl} alt={`Carátula de ${title}`} loading="lazy" className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full w-full place-items-center font-display text-3xl font-bold text-muted">
                FQ
              </div>
            )}
          </SpatialArtworkStage>
        </div>
      </div>
    </TactileSurface>
  );
}

/** Consola de estado TUI lista para presets `opencode-tui` y `teletext-crt`. */
export function RadioTuiConsole({
  channel = "LA FREQÜENCIA 24/7",
  bitrate = "128k OPUS",
  listeners = 1,
  lines = [],
}: {
  channel?: string;
  bitrate?: string;
  listeners?: number;
  lines?: string[];
}) {
  return (
    <TuiPanel title={channel} status={`${bitrate} · ${listeners} EN LÍNEA`}>
      <div className="space-y-1 font-mono text-xs text-paper-dim">
        {lines.map((line, i) => (
          <p key={i}>
            <span className="text-signal">&gt; </span>
            {line}
          </p>
        ))}
      </div>
    </TuiPanel>
  );
}
