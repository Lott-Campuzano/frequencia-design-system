"use client";

import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface EmbedProps extends StatefulProps {
  src?: string | null;
  title: string;
  aspectRatio?: string;
  className?: string;
}

function isSafeEmbedUrl(raw: string | null | undefined): boolean {
  if (!raw) return false;
  try {
    const u = new URL(raw, "https://localhost");
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export function Embed({
  src,
  title,
  aspectRatio = "16 / 9",
  className = "",
  ...stateful
}: EmbedProps) {
  const safe = isSafeEmbedUrl(src);
  const state = resolveComponentState({
    ...stateful,
    error: stateful.error || (Boolean(src) && !safe),
    empty: stateful.empty || !src,
  });

  return (
    <div
      data-component="embed"
      data-state={state}
      data-ui-media="true"
      className={`ns-embed border border-line bg-surface-2 ${className}`}
      style={{
        aspectRatio,
        borderRadius: "var(--ui-radius-media, 10px)",
        backgroundColor: "rgb(var(--surface-rgb) / var(--ui-opacity, 0.92))",
      }}
    >
      {safe && src ? (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-popups"
          referrerPolicy="no-referrer"
          className="h-full w-full border-0"
        />
      ) : (
        <div className="grid h-full w-full place-items-center p-4 text-xs text-muted">
          {state === "error"
            ? "URL de embed rechazada por política de seguridad."
            : stateful.emptyLabel ?? "Sin contenido embebido."}
        </div>
      )}
    </div>
  );
}
