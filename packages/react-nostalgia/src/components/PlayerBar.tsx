"use client";

import type { ReactNode } from "react";
import { audaz, useReducedMotion } from "../audaz/index.tsx";
import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface PlayerBarProps extends StatefulProps {
  title: string;
  subtitle?: string;
  artworkSrc?: string | null;
  artworkAlt?: string;
  playing: boolean;
  progress?: number;
  onTogglePlay: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  telemetrySlot?: ReactNode;
  className?: string;
}

export function PlayerBar({
  title,
  subtitle,
  artworkSrc,
  artworkAlt,
  playing,
  progress = 0,
  onTogglePlay,
  onPrevious,
  onNext,
  telemetrySlot,
  className = "",
  ...stateful
}: PlayerBarProps) {
  const reduced = useReducedMotion();
  const state = resolveComponentState(stateful);
  const clamped = Math.max(0, Math.min(100, progress));

  return (
    <section
      data-component="player-bar"
      data-state={state}
      aria-busy={state === "loading" || undefined}
      aria-label="Reproductor"
      className={`ns-player p-4 sm:p-5 ${className}`}
      style={{
        backgroundColor: "rgb(var(--surface-rgb) / var(--ui-opacity, 0.92))",
        borderRadius: "var(--ui-radius, 14px)",
      }}
    >
      {state === "empty" ? (
        <p className="py-4 text-center text-sm text-muted">
          {stateful.emptyLabel ?? "Sin pista cargada todavía."}
        </p>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-3.5">
            <div
              data-slot="artwork"
              data-ui-media="true"
              className="ns-media h-14 w-14 shrink-0 border border-line bg-surface-2"
              style={{ borderRadius: "var(--ui-radius-media, 10px)" }}
            >
              {artworkSrc ? (
                <img
                  src={artworkSrc}
                  alt={artworkAlt ?? `Portada de ${title}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="grid h-full w-full place-items-center font-display text-sm font-bold text-muted">
                  NS
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-base font-bold text-paper">{title}</p>
              {subtitle ? <p className="truncate text-xs text-muted">{subtitle}</p> : null}
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-3">
                <div
                  className="h-full bg-signal transition-all"
                  style={{ width: `${clamped}%` }}
                />
              </div>
            </div>
          </div>

          <div data-slot="transport" className="flex items-center gap-2">
            {onPrevious ? (
              <button
                type="button"
                disabled={state === "disabled"}
                onClick={onPrevious}
                className="ns-btn min-h-[44px] min-w-[44px] border border-line-strong px-3"
                aria-label="Anterior"
              >
                ‹
              </button>
            ) : null}
            <audaz.button
              type="button"
              disabled={state === "disabled"}
              whileTap={reduced ? undefined : { scale: 0.92 }}
              onClick={onTogglePlay}
              className="ns-btn min-h-[44px] min-w-[44px] bg-signal px-4 font-semibold text-[var(--on-signal)]"
              style={{ borderRadius: "var(--ui-radius-btn, 10px)" }}
              aria-label={playing ? "Pausar" : "Reproducir"}
            >
              {state === "loading" ? "…" : playing ? "❚❚" : "▶"}
            </audaz.button>
            {onNext ? (
              <button
                type="button"
                disabled={state === "disabled"}
                onClick={onNext}
                className="ns-btn min-h-[44px] min-w-[44px] border border-line-strong px-3"
                aria-label="Siguiente"
              >
                ›
              </button>
            ) : null}
          </div>

          {telemetrySlot ? <div data-slot="telemetry">{telemetrySlot}</div> : null}
        </div>
      )}
      {typeof stateful.error === "string" && stateful.error ? (
        <p role="alert" className="mt-2 text-xs font-medium text-[var(--error)]">
          {stateful.error}
        </p>
      ) : null}
    </section>
  );
}
