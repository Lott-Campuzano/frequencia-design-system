"use client";

import type { ReactNode } from "react";
import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface ListItemData {
  id: string;
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  active?: boolean;
  onSelect?: () => void;
}

export interface ListProps extends StatefulProps {
  heading?: string;
  items: ListItemData[];
  className?: string;
}

export function List({
  heading,
  items,
  className = "",
  ...stateful
}: ListProps) {
  const state = resolveComponentState({
    ...stateful,
    empty: stateful.empty || items.length === 0,
  });

  return (
    <section
      data-component="list"
      data-state={state}
      aria-busy={state === "loading" || undefined}
      className={`ns-list overflow-hidden border border-line ${className}`}
      style={{
        borderRadius: "var(--ui-radius, 14px)",
        backgroundColor: "rgb(var(--surface-rgb) / var(--ui-opacity, 0.92))",
      }}
    >
      {heading ? (
        <header data-slot="header" className="border-b border-line px-4 py-3">
          <h3 className="font-display text-base font-bold text-paper">{heading}</h3>
        </header>
      ) : null}

      {state === "loading" ? (
        <p role="status" className="px-4 py-6 text-sm text-muted">
          Cargando elementos…
        </p>
      ) : state === "empty" ? (
        <p data-slot="empty-slot" className="px-4 py-6 text-center text-sm text-muted">
          {stateful.emptyLabel ?? "No hay elementos para mostrar."}
        </p>
      ) : (
        <ul className="divide-y divide-line">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                disabled={state === "disabled"}
                aria-current={item.active ? "true" : undefined}
                onClick={item.onSelect}
                className="ns-interactive flex min-h-[44px] w-full items-center gap-3 px-4 py-2.5 text-left"
              >
                {item.leading ? <span data-slot="leading-media">{item.leading}</span> : null}
                <span className="min-w-0 flex-1">
                  <span
                    className="block truncate text-sm font-medium"
                    style={{ color: item.active ? "var(--signal)" : "var(--paper)" }}
                  >
                    {item.title}
                  </span>
                  {item.subtitle ? (
                    <span className="block truncate text-xs text-muted">{item.subtitle}</span>
                  ) : null}
                </span>
                {item.trailing ? <span data-slot="trailing-meta">{item.trailing}</span> : null}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
