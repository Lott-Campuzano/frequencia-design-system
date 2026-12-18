"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface DrawerProps extends StatefulProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  side?: "left" | "right";
  footer?: ReactNode;
  children?: ReactNode;
}

export function Drawer({
  open,
  onClose,
  title,
  subtitle,
  side = "right",
  footer,
  children,
  ...stateful
}: DrawerProps) {
  const reduced = useReducedMotion();
  const state = resolveComponentState(stateful);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const offscreenX = side === "right" ? "100%" : "-100%";

  return (
    <AnimatePresence>
      {open ? (
        <div data-component="drawer" data-state={state} className="fixed inset-0 z-[80]">
          <motion.div
            data-slot="backdrop"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={reduced ? false : { x: offscreenX }}
            animate={{ x: 0 }}
            exit={reduced ? undefined : { x: offscreenX }}
            className={`ns-drawer fixed top-0 bottom-0 z-10 flex w-full max-w-md flex-col border-line text-paper shadow-2xl ${
              side === "right" ? "right-0 border-l" : "left-0 border-r"
            }`}
            style={{
              backgroundColor: "rgb(var(--surface-rgb) / var(--ui-opacity, 0.92))",
              backdropFilter: "blur(var(--ui-blur, 12px)) saturate(var(--ui-sat, 1.15))",
              WebkitBackdropFilter: "blur(var(--ui-blur, 12px)) saturate(var(--ui-sat, 1.15))",
            }}
          >
            <header data-slot="header" className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <h2 className="font-display text-lg font-bold text-paper">{title}</h2>
                {subtitle ? <p className="text-xs text-muted">{subtitle}</p> : null}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="ns-btn min-h-[44px] border border-line-strong px-3 text-xs font-medium"
                aria-label="Cerrar panel"
              >
                Cerrar
              </button>
            </header>
            <div data-slot="content" className="flex-1 overflow-y-auto px-5 py-4">
              {children}
            </div>
            {footer ? (
              <footer data-slot="footer" className="border-t border-line px-5 py-3">
                {footer}
              </footer>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
