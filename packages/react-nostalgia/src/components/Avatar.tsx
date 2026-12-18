"use client";

import { useState } from "react";
import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface AvatarProps extends StatefulProps {
  src?: string | null;
  name: string;
  sizePx?: number;
  online?: boolean;
  className?: string;
}

export function Avatar({
  src,
  name,
  sizePx = 44,
  online = false,
  className = "",
  ...stateful
}: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const state = resolveComponentState(stateful);
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <span
      data-component="avatar"
      data-state={state}
      className={`relative inline-flex shrink-0 ${className}`}
      style={{ width: sizePx, height: sizePx }}
    >
      <span
        data-slot="image"
        data-ui-media="true"
        className="ns-avatar grid h-full w-full place-items-center border border-line bg-surface-2 font-mono text-xs font-semibold text-paper"
        style={{ borderRadius: "var(--ui-radius-media, 10px)" }}
      >
        {src && !failed ? (
          <img
            src={src}
            alt={name}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span data-slot="initials">{initials || "?"}</span>
        )}
      </span>
      {online ? (
        <span
          data-slot="presence-dot"
          aria-label="En línea"
          className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface bg-signal"
        />
      ) : null}
    </span>
  );
}
