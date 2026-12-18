/**
 * Nostalgia CSS Motion — Traducción completa de React Motion (`framer-motion` / `motion`)
 * a CSS moderno + JavaScript vanilla (cero React, cero dependencias externas).
 */

export * from "./spring.js";
export * from "./animate.js";
export * from "./gestures.js";
export * from "./choreography.js";

import { attachGestures, enableDrag } from "./gestures.js";
import { attachMagneticPull, attachSpatialArtworkStage } from "./choreography.js";

/**
 * Fábrica unificada equivalente a `<motion.div {...props} />` sobre cualquier elemento DOM.
 * Combina `initial`, `animate`, `variants`, `whileHover`, `whileTap`, `whileFocus`, `whileInView`,
 * `drag`, `magnetic` y `spatial` en un solo controlador con `destroy()`.
 */
export function motion(el, config = {}) {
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
  });

  const dragCtrl = drag
    ? enableDrag(el, {
        axis: drag,
        constraints: dragConstraints,
        elastic: dragElastic,
        snapToOrigin: dragSnapToOrigin,
        spring: transition,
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
