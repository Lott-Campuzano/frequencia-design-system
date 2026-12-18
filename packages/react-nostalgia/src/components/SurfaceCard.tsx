"use client";

import type { ReactNode } from "react";
import { audaz, useReducedMotion } from "../audaz/index.tsx";
import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface SurfaceCardProps extends StatefulProps {
  header?: ReactNode;
  footer?: ReactNode;
  interactive?: boolean;
  className?: string;
  children?: ReactNode;
}

export function SurfaceCard({
  header,
  footer,
  interactive = false,
  className = "",
  children,
  ...stateful
}: SurfaceCardProps) {
  const reduced = useReducedMotion();
  const state = resolveComponentState(stateful);

  return (
    <audaz.article
      data-component="surface-card"
      data-state={state}
      aria-busy={state === "loading" || undefined}
      whileHover={interactive && !reduced && state !== "disabled" ? { y: -2 } : undefined}
      className={`ns-card border ${className}`}
      style={{
        backgroundColor: "rgb(var(--surface-rgb) / var(--ui-opacity, 0.92))",
        borderRadius: "var(--ui-radius, 14px)",
      }}
    >
      {header ? (
        <div data-slot="header" className="border-b border-line px-4 py-3">
          {header}
        </div>
      ) : null}
      <div data-slot="body" className="p-4">
        {state === "empty" ? (
          <p className="text-sm text-muted">{stateful.emptyLabel ?? "Sin contenido disponible."}</p>
        ) : state === "loading" ? (
          <p role="status" className="text-sm text-muted">
            Cargando…
          </p>
        ) : (
          children
        )}
        {typeof stateful.error === "string" && stateful.error ? (
          <p role="alert" className="mt-2 text-xs text-[var(--error)]">
            {stateful.error}
          </p>
        ) : null}
      </div>
      {footer ? (
        <div data-slot="footer" className="border-t border-line px-4 py-3">
          {footer}
        </div>
      ) : null}
    </audaz.article>
  );
}
