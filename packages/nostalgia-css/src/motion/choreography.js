/**
 * Nostalgia CSS Motion — Coreografía Awwwards y Primitivas Táctiles Vanilla (sin React).
 *
 * Traducción 1:1 de `src/awwwards-motion.tsx` y `src/primitives.tsx` de Nostalgia UI:
 * - `createStaggerReveal` (`StaggerReveal` + `StaggerItem`)
 * - `attachMagneticPull` (`useMagneticPull` en rAF para `pointer: fine`)
 * - `attachSpatialArtworkStage` (`SpatialArtworkStage` inclinación 3D en rAF + brillo especular)
 * - `mountAmbientRadioStage` (`AmbientRadioStage` orbes GPU + overlay CRT)
 * - `mountPrecisionCursor` (`AwwwardsCursor` con `mix-blend-mode: difference`)
 * - `enhanceTactileSwitch` (`TactileSwitch` con animación FLIP en el thumb)
 * - `enhanceTactileModal` (`TactileModal` accesible con Escape y física de resorte)
 * - `initNostalgiaMotion` (auto-inicializador declarativo sobre atributos `data-motion`)
 */

import { animate, isReducedMotion, stagger } from "./animate.js";
import { attachGestures, createLayoutGroup, enableDrag, flipLayout, inView, scrollProgress } from "./gestures.js";
import { AWWWARDS_EASE, SOFT_SPRING, SPRING_PRESETS, TACTILE_SPRING } from "./spring.js";

const FLAT_THEMES = new Set(["nothing-os", "windows-phone-metro", "mac-system-1"]);

function hasFinePointer() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

/**
 * Capa 2: Entrada escalonada (40-100ms entre hijos) con desplazamiento espacial y escala sutil.
 * Traducción directa de `<StaggerReveal>` + `<StaggerItem>`.
 */
export function createStaggerReveal(
  container,
  {
    staggerSec = 0.07,
    delaySec = 0.02,
    selector = '[data-motion="stagger-item"]',
    once = true,
    distancePx = 18,
  } = {},
) {
  if (!container) return () => {};

  const items = Array.from(container.querySelectorAll(selector));
  const targets = items.length > 0 ? items : Array.from(container.children || []);
  if (targets.length === 0) return () => {};

  if (isReducedMotion()) {
    for (const item of targets) {
      item.style.opacity = "1";
      item.style.transform = "none";
    }
    return () => {};
  }

  for (const item of targets) {
    item.style.opacity = "0";
    item.style.transform = `translate3d(0, ${distancePx}px, 0) scale(0.985)`;
  }

  let running = null;
  const stopInView = inView(
    container,
    () => {
      running = animate(
        targets,
        [
          { opacity: 0, y: distancePx, scale: 0.985 },
          { opacity: 1, y: 0, scale: 1 },
        ],
        {
          duration: 0.44,
          ease: AWWWARDS_EASE,
          delay: stagger(staggerSec, { startDelay: delaySec }),
        },
      );
      if (!once) {
        return () => {
          running?.stop?.();
          for (const item of targets) {
            item.style.opacity = "0";
            item.style.transform = `translate3d(0, ${distancePx}px, 0) scale(0.985)`;
          }
        };
      }
      return undefined;
    },
    { once, amount: "some" },
  );

  return () => {
    stopInView();
    running?.stop?.();
  };
}

/**
 * Capa 1: Atracción magnética calibrada en `requestAnimationFrame` para dispositivos con puntero fino.
 * Traducción directa de `useMagneticPull` (`--ns-mag-x`, `--ns-mag-y`, `--fq-mag-x`, `--fq-mag-y`).
 */
export function attachMagneticPull(el, { strength = 6, enabled = true } = {}) {
  if (!el || !enabled || isReducedMotion() || !hasFinePointer()) return () => {};

  let rafId = 0;
  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;

  const setVars = (xVal, yVal) => {
    if (xVal === null) {
      el.style.removeProperty("--ns-mag-x");
      el.style.removeProperty("--ns-mag-y");
      el.style.removeProperty("--fq-mag-x");
      el.style.removeProperty("--fq-mag-y");
    } else {
      el.style.setProperty("--ns-mag-x", xVal);
      el.style.setProperty("--ns-mag-y", yVal);
      el.style.setProperty("--fq-mag-x", xVal);
      el.style.setProperty("--fq-mag-y", yVal);
    }
  };

  const tick = () => {
    curX += (targetX - curX) * 0.22;
    curY += (targetY - curY) * 0.22;
    if (Math.abs(curX) < 0.05 && Math.abs(curY) < 0.05 && targetX === 0 && targetY === 0) {
      setVars(null, null);
      rafId = 0;
      return;
    }
    setVars(`${curX.toFixed(2)}px`, `${curY.toFixed(2)}px`);
    rafId = requestAnimationFrame(tick);
  };

  const onMove = (e) => {
    if (el.disabled || el.getAttribute?.("aria-disabled") === "true") return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width / 2, 1);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height / 2, 1);
    targetX = Math.max(-strength, Math.min(strength, relX * strength));
    targetY = Math.max(-strength, Math.min(strength, relY * strength));
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  const onLeave = () => {
    targetX = 0;
    targetY = 0;
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  el.dataset.magnetic = "true";
  el.addEventListener("mousemove", onMove, { passive: true });
  el.addEventListener("mouseleave", onLeave, { passive: true });

  return () => {
    el.removeEventListener("mousemove", onMove);
    el.removeEventListener("mouseleave", onLeave);
    if (rafId) cancelAnimationFrame(rafId);
    setVars(null, null);
  };
}

/**
 * Capa 2: Escenario espacial 3D para carátulas, retratos y tarjetas destacadas (`CLS = 0`).
 * Traducción directa de `<SpatialArtworkStage>`.
 */
export function attachSpatialArtworkStage(
  el,
  { maxTiltDeg = 7.5, perspective = 760, enabled = true } = {},
) {
  if (!el || !enabled || isReducedMotion() || !hasFinePointer()) return () => {};

  let rafId = 0;
  let tRx = 0;
  let tRy = 0;
  let cRx = 0;
  let cRy = 0;

  el.classList.add("ns-spatial-stage");
  el.style.transformStyle = "preserve-3d";

  const tick = () => {
    cRx += (tRx - cRx) * 0.16;
    cRy += (tRy - cRy) * 0.16;
    el.style.transform = `perspective(${perspective}px) rotateX(${cRx.toFixed(2)}deg) rotateY(${cRy.toFixed(2)}deg)`;
    if (Math.abs(tRx - cRx) > 0.04 || Math.abs(tRy - cRy) > 0.04) {
      rafId = requestAnimationFrame(tick);
    } else {
      if (tRx === 0 && tRy === 0) el.style.transform = "";
      rafId = 0;
    }
  };

  const onMove = (e) => {
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    tRx = -ny * maxTiltDeg;
    tRy = nx * maxTiltDeg;
    const gx = `${Math.round((nx + 0.5) * 100)}%`;
    const gy = `${Math.round((ny + 0.5) * 100)}%`;
    el.style.setProperty("--ns-glare-x", gx);
    el.style.setProperty("--ns-glare-y", gy);
    el.style.setProperty("--fq-glare-x", gx);
    el.style.setProperty("--fq-glare-y", gy);
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  const onLeave = () => {
    tRx = 0;
    tRy = 0;
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  el.addEventListener("mousemove", onMove, { passive: true });
  el.addEventListener("mouseleave", onLeave, { passive: true });

  return () => {
    el.removeEventListener("mousemove", onMove);
    el.removeEventListener("mouseleave", onLeave);
    if (rafId) cancelAnimationFrame(rafId);
    el.style.transform = "";
    el.style.removeProperty("--ns-glare-x");
    el.style.removeProperty("--ns-glare-y");
  };
}

/**
 * Capa 3: Atmósfera ambiental GPU (`aria-hidden="true"`).
 * Traducción directa de `<AmbientRadioStage>`; se apaga en `prefers-reduced-motion` y temas flat.
 */
export function mountAmbientRadioStage(parent = typeof document !== "undefined" ? document.body : null, { active = true } = {}) {
  if (!parent || !active || isReducedMotion() || typeof document === "undefined") {
    return { element: null, destroy: () => {} };
  }

  const currentTheme = document.documentElement?.dataset?.theme ?? "";
  if (FLAT_THEMES.has(currentTheme)) {
    return { element: null, destroy: () => {} };
  }

  const stage = document.createElement("div");
  stage.setAttribute("aria-hidden", "true");
  stage.className = "ns-ambient-stage";
  stage.innerHTML =
    '<div class="ns-ambient-orb ns-ambient-orb-a"></div>' +
    '<div class="ns-ambient-orb ns-ambient-orb-b"></div>' +
    '<div class="ns-crt-overlay"></div>';

  parent.prepend(stage);

  return {
    element: stage,
    destroy() {
      stage.remove();
    },
  };
}

/**
 * Cursor de precisión Awwwards para escritorio (`pointer: fine`) con `mix-blend-mode: difference`.
 * Traducción directa de `<AwwwardsCursor>`.
 */
export function mountPrecisionCursor({
  enabled = true,
  parent = typeof document !== "undefined" ? document.body : null,
} = {}) {
  if (!parent || !enabled || isReducedMotion() || !hasFinePointer() || typeof document === "undefined") {
    return { destroy: () => {} };
  }

  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.className = "ns-cursor-layer";

  const ring = document.createElement("div");
  ring.className = "ns-cursor-ring";
  const dot = document.createElement("div");
  dot.className = "ns-cursor-dot";

  layer.appendChild(ring);
  layer.appendChild(dot);
  parent.appendChild(layer);

  let rafId = 0;
  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let visible = false;
  let interactive = false;

  const tick = () => {
    ringX += (mouseX - ringX) * 0.2;
    ringY += (mouseY - ringY) * 0.2;

    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${interactive ? 0.55 : 1})`;
    ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${interactive ? 1.55 : 1})`;
    dot.style.opacity = visible ? "1" : "0";
    ring.style.opacity = visible ? (interactive ? "0.9" : "0.48") : "0";

    rafId = requestAnimationFrame(tick);
  };

  const onMove = (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    visible = true;
    const target = e.target;
    interactive = Boolean(
      target?.closest?.("a, button, input, select, textarea, [role='switch'], [data-magnetic], [data-motion='drag']"),
    );
  };

  const onLeave = () => {
    visible = false;
  };

  window.addEventListener("mousemove", onMove, { passive: true });
  document.addEventListener("mouseleave", onLeave, { passive: true });
  rafId = requestAnimationFrame(tick);

  return {
    destroy() {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
      layer.remove();
    },
  };
}

/**
 * Mejora un interruptor `<button role="switch">` con física FLIP en su thumb (`<TactileSwitch>`).
 */
export function enhanceTactileSwitch(buttonEl, { onChange } = {}) {
  if (!buttonEl) return () => {};
  const thumb = buttonEl.querySelector("[data-switch-thumb]") || buttonEl.firstElementChild;

  const onClick = () => {
    if (buttonEl.disabled) return;
    const next = buttonEl.getAttribute("aria-checked") !== "true";
    flipLayout(
      thumb ? [thumb] : [],
      () => {
        buttonEl.setAttribute("aria-checked", next ? "true" : "false");
        buttonEl.dataset.checked = next ? "true" : "false";
      },
      TACTILE_SPRING,
    );
    onChange?.(next);
  };

  buttonEl.addEventListener("click", onClick);
  return () => buttonEl.removeEventListener("click", onClick);
}

/**
 * Auto-inicializador declarativo para atributos `data-motion` en cualquier documento HTML/CSS vanilla.
 *
 * Atributos soportados:
 * - `data-motion="button"` (resortes táctiles + `data-magnetic="true"` opcional)
 * - `data-motion="card"` (elevación suave al hover)
 * - `data-motion="magnetic"` (atracción magnética rAF)
 * - `data-motion="spatial"` (inclinación 3D rAF + brillo especular)
 * - `data-motion="stagger"` (revelado escalonado de `[data-motion="stagger-item"]`)
 * - `data-motion="fade-up"` / `data-motion="scale-in"` (revelado en viewport)
 * - `data-motion="drag"` (`data-motion-axis="x|y|both"`, `data-motion-snap="true"`)
 * - `data-motion="switch"` (interruptor táctil FLIP)
 * - `data-motion-layout-group` (pestañas/indicadores con `data-motion-layout-id`)
 * - `data-motion-scroll="progress"` (progreso de scroll en `--ns-scroll-progress`)
 */
export function initNostalgiaMotion(root = typeof document !== "undefined" ? document : null) {
  if (!root || typeof root.querySelectorAll !== "function") {
    return { destroy: () => {}, refresh: () => {}, count: 0 };
  }

  let cleanups = [];

  const bindAll = () => {
    for (const fn of cleanups) fn();
    cleanups = [];

    const springFor = (el, fallback) => {
      const name = el.dataset?.motionSpring;
      return (name && SPRING_PRESETS[name]) || fallback;
    };

    for (const el of root.querySelectorAll('[data-motion="button"]')) {
      const g = attachGestures(el, {
        whileHover: { y: -1.5, scale: 1.02 },
        whileTap: { y: 1.5, scale: 0.95 },
        transition: springFor(el, TACTILE_SPRING),
      });
      cleanups.push(() => g.destroy());
      if (el.dataset.magnetic === "true") {
        cleanups.push(attachMagneticPull(el, { strength: Number(el.dataset.magneticStrength) || 5 }));
      }
    }

    for (const el of root.querySelectorAll('[data-motion="card"]')) {
      const g = attachGestures(el, {
        whileHover: { y: -3 },
        transition: springFor(el, SOFT_SPRING),
      });
      cleanups.push(() => g.destroy());
    }

    for (const el of root.querySelectorAll('[data-motion="magnetic"]')) {
      cleanups.push(attachMagneticPull(el, { strength: Number(el.dataset.magneticStrength) || 6 }));
    }

    for (const el of root.querySelectorAll('[data-motion="spatial"]')) {
      cleanups.push(
        attachSpatialArtworkStage(el, {
          maxTiltDeg: Number(el.dataset.maxTilt) || 7.5,
        }),
      );
    }

    for (const el of root.querySelectorAll('[data-motion="stagger"]')) {
      cleanups.push(
        createStaggerReveal(el, {
          staggerSec: Number(el.dataset.motionStagger) || 0.07,
          delaySec: Number(el.dataset.motionDelay) || 0.02,
        }),
      );
    }

    for (const el of root.querySelectorAll('[data-motion="fade-up"]')) {
      const g = attachGestures(el, {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.44, ease: AWWWARDS_EASE },
      });
      cleanups.push(() => g.destroy());
    }

    for (const el of root.querySelectorAll('[data-motion="scale-in"]')) {
      const g = attachGestures(el, {
        initial: { opacity: 0, scale: 0.94 },
        whileInView: { opacity: 1, scale: 1 },
        transition: springFor(el, SOFT_SPRING),
      });
      cleanups.push(() => g.destroy());
    }

    for (const el of root.querySelectorAll('[data-motion="drag"]')) {
      const rawAxis = el.dataset.motionAxis;
      const axis = rawAxis === "x" || rawAxis === "y" ? rawAxis : true;
      const snapToOrigin = el.dataset.motionSnap !== "false";
      const drag = enableDrag(el, {
        axis,
        snapToOrigin,
        constraints: { left: -120, right: 120, top: -60, bottom: 60 },
        spring: springFor(el, TACTILE_SPRING),
      });
      cleanups.push(() => drag.destroy());
    }

    for (const el of root.querySelectorAll('[data-motion="switch"]')) {
      cleanups.push(enhanceTactileSwitch(el));
    }

    for (const group of root.querySelectorAll("[data-motion-layout-group]")) {
      const lg = createLayoutGroup(group, springFor(group, TACTILE_SPRING));
      cleanups.push(() => lg.destroy());
    }

    for (const bar of root.querySelectorAll('[data-motion-scroll="progress"]')) {
      const sp = scrollProgress((p) => {
        bar.style.setProperty("--ns-scroll-progress", p.toFixed(4));
      });
      cleanups.push(() => sp.destroy());
    }
  };

  bindAll();

  return {
    get count() {
      return cleanups.length;
    },
    refresh: bindAll,
    destroy() {
      for (const fn of cleanups) fn();
      cleanups = [];
    },
  };
}
