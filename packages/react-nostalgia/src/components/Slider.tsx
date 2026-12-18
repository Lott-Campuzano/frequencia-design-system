"use client";

import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface SliderProps extends StatefulProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (value: number) => void;
  className?: string;
}

export function Slider({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  suffix = "",
  onChange,
  className = "",
  ...stateful
}: SliderProps) {
  const state = resolveComponentState(stateful);

  return (
    <div data-component="slider" data-state={state} className={`ns-slider space-y-2 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-muted">
          {label}
        </label>
        <span data-slot="value-readout" className="font-mono text-xs tabular-nums text-paper">
          {value}
          {suffix}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={state === "disabled" || state === "loading"}
        onChange={(e) => onChange(Number(e.target.value))}
        className="input-range w-full"
      />
      {typeof stateful.error === "string" && stateful.error ? (
        <p role="alert" className="text-xs text-[var(--error)]">
          {stateful.error}
        </p>
      ) : null}
    </div>
  );
}
