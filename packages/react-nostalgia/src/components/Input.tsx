"use client";

import type { InputHTMLAttributes } from "react";
import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "disabled">,
    StatefulProps {
  id: string;
  label: string;
  hint?: string;
}

export function Input({
  id,
  label,
  hint,
  className = "",
  state: explicitState,
  loading,
  error,
  disabled,
  empty,
  emptyLabel: _emptyLabel,
  ...rest
}: InputProps) {
  const state = resolveComponentState({ state: explicitState, loading, error, disabled, empty });
  const errorText = typeof error === "string" ? error : undefined;

  return (
    <div data-component="input" data-state={state} className={`space-y-1.5 ${className}`}>
      <label htmlFor={id} className="block text-xs font-semibold text-muted">
        {label}
      </label>
      <input
        id={id}
        disabled={state === "disabled" || state === "loading"}
        aria-invalid={state === "error" || undefined}
        aria-busy={state === "loading" || undefined}
        aria-describedby={errorText ? `${id}-err` : hint ? `${id}-hint` : undefined}
        className="ns-input w-full min-h-[44px] border border-line-strong px-3 py-2 text-sm text-paper"
        style={{
          borderRadius: "var(--ui-radius-btn, 10px)",
          backgroundColor: "rgb(var(--surface-rgb) / var(--ui-opacity, 0.92))",
        }}
        {...rest}
      />
      {errorText ? (
        <p id={`${id}-err`} role="alert" className="text-xs text-[var(--error)]">
          {errorText}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
