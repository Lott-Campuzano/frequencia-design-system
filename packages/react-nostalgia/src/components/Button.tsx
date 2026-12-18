"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "children">,
    StatefulProps {
  variant?: "default" | "signal" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

export function Button({
  variant = "default",
  size = "md",
  className = "",
  children,
  state: explicitState,
  loading,
  error,
  disabled,
  empty,
  emptyLabel: _emptyLabel,
  ...rest
}: ButtonProps) {
  const reduced = useReducedMotion();
  const state = resolveComponentState({ state: explicitState, loading, error, disabled, empty });
  const isDisabled = state === "disabled" || state === "loading";

  const sizeClass =
    size === "sm" ? "min-h-9 px-3 text-xs" : size === "lg" ? "min-h-12 px-5 text-sm" : "min-h-[44px] px-4 text-sm";

  return (
    <motion.button
      type="button"
      data-component="button"
      data-variant={variant}
      data-state={state}
      aria-busy={state === "loading" || undefined}
      disabled={isDisabled}
      whileHover={isDisabled || reduced ? undefined : { y: -1 }}
      whileTap={isDisabled || reduced ? undefined : { scale: 0.97 }}
      className={`ns-btn ns-interactive inline-flex items-center justify-center gap-2 border font-medium ${sizeClass} ${className}`}
      style={{
        borderRadius: "var(--ui-radius-btn, 10px)",
        backgroundColor:
          variant === "signal"
            ? "var(--signal)"
            : variant === "ghost"
              ? "transparent"
              : "rgb(var(--surface-rgb) / var(--ui-opacity, 0.92))",
        color: variant === "signal" ? "var(--on-signal)" : "var(--paper)",
      }}
      {...rest}
    >
      {state === "loading" ? <span aria-hidden="true">◌</span> : null}
      <span>{children}</span>
    </motion.button>
  );
}
