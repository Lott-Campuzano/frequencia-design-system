"use client";

import type { ReactNode } from "react";
import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface BadgeProps extends StatefulProps {
  tone?: "neutral" | "signal" | "error" | "success";
  children: ReactNode;
  className?: string;
}

export function Badge({
  tone = "neutral",
  children,
  className = "",
  ...stateful
}: BadgeProps) {
  const state = resolveComponentState(stateful);

  return (
    <span
      data-component="badge"
      data-tone={tone}
      data-state={state}
      className={`ns-badge inline-flex items-center gap-1.5 border px-2.5 py-0.5 font-mono text-[11px] font-medium ${className}`}
      style={{
        borderRadius: "var(--ui-radius-btn, 999px)",
        backgroundColor:
          tone === "signal"
            ? "var(--signal)"
            : tone === "error"
              ? "rgb(var(--error-rgb) / 0.14)"
              : "rgb(var(--surface-2-rgb) / var(--ui-opacity, 0.92))",
        color:
          tone === "signal"
            ? "var(--on-signal)"
            : tone === "error"
              ? "var(--error)"
              : "var(--paper)",
      }}
    >
      {children}
    </span>
  );
}
