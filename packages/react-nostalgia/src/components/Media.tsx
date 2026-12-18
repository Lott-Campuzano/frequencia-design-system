"use client";

import { useState } from "react";
import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface MediaProps extends StatefulProps {
  src?: string | null;
  alt: string;
  caption?: string;
  aspectRatio?: string;
  className?: string;
}

export function Media({
  src,
  alt,
  caption,
  aspectRatio = "1 / 1",
  className = "",
  ...stateful
}: MediaProps) {
  const [failed, setFailed] = useState(false);
  const state = resolveComponentState({
    ...stateful,
    error: stateful.error || failed,
    empty: stateful.empty || !src,
  });

  return (
    <figure data-component="media" data-state={state} className={className}>
      <div
        data-slot="frame"
        data-ui-media="true"
        className="ns-media w-full border border-line bg-surface-2"
        style={{
          aspectRatio,
          borderRadius: "var(--ui-radius-media, 10px)",
        }}
      >
        {src && !failed ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div data-slot="fallback" className="grid h-full w-full place-items-center p-4 text-xs text-muted">
            {failed ? "No se pudo cargar la imagen" : stateful.emptyLabel ?? "Sin medio"}
          </div>
        )}
      </div>
      {caption ? (
        <figcaption data-slot="caption" className="mt-1.5 text-xs text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
