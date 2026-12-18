"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { resolveComponentState, type StatefulProps } from "../types.ts";

export interface ModalProps extends StatefulProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children?: ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  actions,
  children,
  ...stateful
}: ModalProps) {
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

  return (
    <AnimatePresence>
      {open ? (
        <div
          data-component="modal"
          data-state={state}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
        >
          <motion.div
            data-slot="backdrop"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={reduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, scale: 0.97 }}
            className="ns-modal relative z-10 w-full max-w-lg border border-line p-5 text-paper shadow-2xl"
            style={{
              backgroundColor: "rgb(var(--surface-rgb) / var(--ui-opacity, 0.92))",
              borderRadius: "var(--ui-radius, 14px)",
            }}
          >
            <header data-slot="title" className="flex items-start justify-between gap-3 border-b border-line pb-3">
              <div>
                <h2 className="font-display text-lg font-bold text-paper">{title}</h2>
                {subtitle ? <p className="mt-0.5 text-xs text-muted">{subtitle}</p> : null}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="ns-btn min-h-[44px] border border-line-strong px-3 text-xs"
                aria-label="Cerrar diálogo"
              >
                Cerrar
              </button>
            </header>
            <div data-slot="body" className="mt-4">
              {children}
            </div>
            {actions ? (
              <footer data-slot="actions" className="mt-5 flex justify-end gap-2 border-t border-line pt-3">
                {actions}
              </footer>
            ) : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
