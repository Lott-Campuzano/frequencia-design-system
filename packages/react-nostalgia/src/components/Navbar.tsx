"use client";

import type { ReactNode } from "react";
import { audaz, useReducedMotion } from "../audaz/index.tsx";
import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface NavbarLink {
  href: string;
  label: string;
  active?: boolean;
}

export interface NavbarProps extends StatefulProps {
  brand: ReactNode;
  links: NavbarLink[];
  actions?: ReactNode;
  className?: string;
}

export function Navbar({
  brand,
  links,
  actions,
  className = "",
  ...stateful
}: NavbarProps) {
  const reduced = useReducedMotion();
  const state = resolveComponentState(stateful);

  return (
    <header
      data-component="navbar"
      data-state={state}
      className={`ns-navbar sticky top-0 z-50 border-b ${className}`}
      style={{
        backgroundColor: "rgb(var(--surface-rgb) / var(--ui-opacity, 0.92))",
        backdropFilter: "blur(var(--ui-blur, 10px)) saturate(var(--ui-sat, 1.15))",
        WebkitBackdropFilter: "blur(var(--ui-blur, 10px)) saturate(var(--ui-sat, 1.15))",
      }}
    >
      <div
        data-slot="inner"
        className="mx-auto flex min-h-14 max-w-5xl items-center justify-between gap-3 px-4"
      >
        <div data-slot="brand" className="inline-flex items-center gap-2 font-display text-lg font-bold text-paper">
          {brand}
        </div>
        <nav data-slot="links" aria-label="Navegación principal" className="flex items-center gap-1 overflow-x-auto">
          {links.map((item) => (
            <audaz.a
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              whileHover={reduced ? undefined : { y: -1 }}
              className="ns-interactive relative whitespace-nowrap px-2.5 py-1.5 text-sm font-medium"
              style={{
                borderRadius: "var(--ui-radius-btn, 8px)",
                color: item.active ? "var(--signal)" : "var(--muted)",
              }}
            >
              {item.label}
            </audaz.a>
          ))}
        </nav>
        <div data-slot="actions" className="flex items-center gap-2">
          {actions}
        </div>
      </div>
    </header>
  );
}
