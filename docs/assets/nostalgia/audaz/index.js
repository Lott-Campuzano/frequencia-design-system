/**
 * Audaz (Nostalgia CSS) — Motor de animaciones CSS + JavaScript vanilla (cero React, cero dependencias).
 * Reemplaza a Framer Motion conservando sus físicas, valores reactivos, gestos, arrastre, FLIP y presencia.
 *
 * Créditos y atribución:
 * Basado en Framer Motion / Motion (Framer B.V. / Matt Perry, licencia MIT — https://github.com/motiondivision/motion).
 */

export * from "./spring.js";
export * from "./motion-blur.js";
export * from "./animate.js";
export * from "./gestures.js";
export * from "./choreography.js";

import { attachGestures, enableDrag } from "./gestures.js";
import { attachMagneticPull, attachSpatialArtworkStage } from "./choreography.js";
import { motionValue } from "./spring.js";

export const audazValue = motionValue;

export const AUDAZ_CREDITS = {
  engine: "Audaz",
  license: "MIT",
  basedOn: {
    name: "Framer Motion (Motion)",
    author: "Framer B.V. / Matt Perry",
    repository: "https://github.com/motiondivision/motion",
    docs: "https://motion.dev/",
    license: "MIT",
  },
  statement:
    "Audaz es el motor de animaciones de Nostalgia UI con Motion Blur direccional impulsado por Bokeh; reemplaza a Framer Motion y se basa en la arquitectura, física de resortes y API declarativa de Framer Motion / Motion (Framer B.V., licencia MIT).",
};

/** Fábrica unificada `audaz(el, config)` (con alias compatible `motion(el, config)`). */
export function audaz(el, config = {}) {
  const {
    variants,
    initial,
    animate,
    whileHover,
    whileTap,
    whileFocus,
    whileInView,
    transition,
    viewport,
    motionBlur,
    drag = false,
    dragConstraints = null,
    dragElastic = 0.35,
    dragSnapToOrigin = false,
    onDragStart,
    onDrag,
    onDragEnd,
    magnetic = false,
    magneticStrength = 6,
    spatial = false,
    maxTiltDeg = 7.5,
  } = config;

  const gestureCtrl = attachGestures(el, {
    variants,
    initial,
    animate,
    whileHover,
    whileTap,
    whileFocus,
    whileInView,
    transition,
    viewport,
    motionBlur,
  });

  const dragCtrl = drag
    ? enableDrag(el, {
        axis: drag,
        constraints: dragConstraints,
        elastic: dragElastic,
        snapToOrigin: dragSnapToOrigin,
        spring: transition,
        motionBlur,
        onDragStart,
        onDrag,
        onDragEnd,
      })
    : null;

  const stopMagnetic = magnetic ? attachMagneticPull(el, { strength: magneticStrength }) : null;
  const stopSpatial = spatial ? attachSpatialArtworkStage(el, { maxTiltDeg }) : null;

  return {
    el,
    setVariant: gestureCtrl.setVariant,
    start: gestureCtrl.start,
    stop: gestureCtrl.stop,
    x: dragCtrl?.x ?? null,
    y: dragCtrl?.y ?? null,
    resetDrag: dragCtrl?.reset ?? (() => {}),
    destroy() {
      gestureCtrl.destroy();
      dragCtrl?.destroy();
      stopMagnetic?.();
      stopSpatial?.();
    },
  };
}

export const motion = audaz;
