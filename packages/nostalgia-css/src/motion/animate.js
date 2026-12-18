/**
 * Nostalgia CSS Motion — Motor `animate()`, `stagger()`, `sequence()` y `MotionConfig`
 * sobre Web Animations API (WAAPI) + física de resortes compilada a CSS `linear(...)`.
 * Respeta estrictamente `prefers-reduced-motion: reduce`.
 */

import { AWWWARDS_EASE, EASINGS, solveSpring, SPRING_PRESETS, springToCssLinear } from "./spring.js";

let globalConfig = {
  reducedMotion: "user", // "user" | "always" | "never"
  transition: { duration: 0.36, ease: AWWWARDS_EASE },
};

export function setMotionConfig(patch = {}) {
  globalConfig = { ...globalConfig, ...patch };
  return { ...globalConfig };
}

export function getMotionConfig() {
  return { ...globalConfig };
}

export function isReducedMotion() {
  if (globalConfig.reducedMotion === "always") return true;
  if (globalConfig.reducedMotion === "never") return false;
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const TRANSFORM_KEYS = new Set([
  "x",
  "y",
  "z",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "skewX",
  "skewY",
]);

function formatUnit(key, val) {
  if (typeof val === "string") return val;
  if (key === "x" || key === "y" || key === "z") return `${val}px`;
  if (key.startsWith("rotate") || key.startsWith("skew")) return `${val}deg`;
  return String(val);
}

/** Construye una cadena CSS `transform` a partir de propiedades abreviadas estilo Framer Motion. */
export function buildTransformString(props) {
  const parts = [];
  if (props.x !== undefined || props.y !== undefined || props.z !== undefined) {
    parts.push(
      `translate3d(${formatUnit("x", props.x ?? 0)}, ${formatUnit("y", props.y ?? 0)}, ${formatUnit("z", props.z ?? 0)})`,
    );
  }
  if (props.scale !== undefined) parts.push(`scale(${props.scale})`);
  if (props.scaleX !== undefined) parts.push(`scaleX(${props.scaleX})`);
  if (props.scaleY !== undefined) parts.push(`scaleY(${props.scaleY})`);
  if (props.rotate !== undefined) parts.push(`rotate(${formatUnit("rotate", props.rotate)})`);
  if (props.rotateX !== undefined) parts.push(`rotateX(${formatUnit("rotateX", props.rotateX)})`);
  if (props.rotateY !== undefined) parts.push(`rotateY(${formatUnit("rotateY", props.rotateY)})`);
  if (props.skewX !== undefined) parts.push(`skewX(${formatUnit("skewX", props.skewX)})`);
  if (props.skewY !== undefined) parts.push(`skewY(${formatUnit("skewY", props.skewY)})`);
  return parts.join(" ");
}

/** Normaliza propiedades estilo Motion (`{ x, y, scale, opacity, ... }`) a propiedades CSS puras. */
export function normalizeStyleProps(props = {}) {
  const css = {};
  const transformBag = {};
  let hasTransform = false;

  for (const [key, val] of Object.entries(props)) {
    if (val === undefined) continue;
    if (TRANSFORM_KEYS.has(key)) {
      transformBag[key] = val;
      hasTransform = true;
    } else {
      css[key] = val;
    }
  }

  if (hasTransform) {
    css.transform = buildTransformString(transformBag);
  }
  return css;
}

function resolveTransitionTiming(transition = {}) {
  const merged = { ...globalConfig.transition, ...transition };
  const preset = typeof merged.spring === "string" ? SPRING_PRESETS[merged.spring] : null;
  const spec = preset ? { ...preset, ...merged } : merged;

  if (isReducedMotion()) {
    return { duration: 1, easing: "linear", delay: 0 };
  }

  const delay = Math.max(0, Math.round((spec.delay ?? 0) * 1000));
  if (spec.type === "spring" || spec.stiffness !== undefined) {
    const compiled = springToCssLinear(spec);
    return {
      duration: compiled.durationMs,
      easing: compiled.easing,
      delay,
    };
  }

  const duration = Math.max(1, Math.round((spec.duration ?? 0.36) * 1000));
  let easing = "cubic-bezier(0.22, 1, 0.36, 1)";
  if (Array.isArray(spec.ease) && spec.ease.length === 4) {
    easing = `cubic-bezier(${spec.ease.join(", ")})`;
  } else if (typeof spec.ease === "string") {
    easing = spec.ease;
  }

  return { duration, easing, delay };
}

function resolveElements(target) {
  if (!target) return [];
  if (typeof target === "string" && typeof document !== "undefined") {
    return Array.from(document.querySelectorAll(target));
  }
  if (Array.isArray(target)) return target.filter(Boolean);
  if (typeof NodeList !== "undefined" && target instanceof NodeList) return Array.from(target);
  return [target];
}

/**
 * Genera retardos escalonados estilo `stagger(0.07, { startDelay: 0.02, from: "first" })`.
 */
export function stagger(stepSec = 0.07, { startDelay = 0, from = "first" } = {}) {
  return (index, total) => {
    if (from === "last") {
      return startDelay + (Math.max(0, total - 1 - index)) * stepSec;
    }
    if (from === "center") {
      const center = (total - 1) / 2;
      return startDelay + Math.abs(index - center) * stepSec;
    }
    return startDelay + index * stepSec;
  };
}

function applyFinalStyles(el, cssProps) {
  if (!el || !el.style) return;
  for (const [k, v] of Object.entries(cssProps)) {
    if (k.startsWith("--")) el.style.setProperty(k, String(v));
    else el.style[k] = String(v);
  }
}

/**
 * Traducción directa de `animate(...)` de Motion:
 * - Forma 1: `animate(fromNumber, toNumber, { ...transition, onUpdate, onComplete })`
 * - Forma 2: `animate(elementOrSelector, keyframesOrProps, transition)`
 */
export function animate(targetOrFrom, keyframesOrTo, transition = {}) {
  // Forma numérica (p. ej. contadores, sliders, valores arbitrarios)
  if (typeof targetOrFrom === "number" && typeof keyframesOrTo === "number") {
    const from = targetOrFrom;
    const to = keyframesOrTo;
    const { onUpdate, onComplete } = transition;

    if (isReducedMotion() || typeof requestAnimationFrame !== "function") {
      onUpdate?.(to);
      onComplete?.();
      return { finished: Promise.resolve(), stop: () => {}, cancel: () => {} };
    }

    const useSpring = transition.type === "spring" || transition.stiffness !== undefined;
    const spring = useSpring ? solveSpring(transition) : null;
    const durationMs = spring ? spring.durationMs : Math.max(1, (transition.duration ?? 0.36) * 1000);
    const easeFn =
      typeof transition.ease === "function"
        ? transition.ease
        : EASINGS[transition.ease] ?? EASINGS.awwwards;

    let cancelled = false;
    let rafId = 0;
    const startTs = performance.now();

    const finished = new Promise((resolve) => {
      const frame = (now) => {
        if (cancelled) {
          resolve();
          return;
        }
        const progress = Math.min(1, Math.max(0, (now - startTs) / durationMs));
        const eased = spring ? spring.at(progress) : easeFn(progress);
        onUpdate?.(from + (to - from) * eased);
        if (progress < 1) {
          rafId = requestAnimationFrame(frame);
        } else {
          onUpdate?.(to);
          onComplete?.();
          resolve();
        }
      };
      rafId = requestAnimationFrame(frame);
    });

    const stop = () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
    return { finished, stop, cancel: stop };
  }

  // Forma DOM (elemento, lista o selector CSS)
  const elements = resolveElements(targetOrFrom);
  const animations = [];
  const delayResolver = typeof transition.delay === "function" ? transition.delay : null;

  elements.forEach((el, index) => {
    const perElTransition = delayResolver
      ? { ...transition, delay: delayResolver(index, elements.length) }
      : transition;
    const timing = resolveTransitionTiming(perElTransition);
    const rawFrames = Array.isArray(keyframesOrTo)
      ? keyframesOrTo.map((f) => normalizeStyleProps(f))
      : [normalizeStyleProps(keyframesOrTo)];
    const finalFrame = rawFrames[rawFrames.length - 1] ?? {};

    if (isReducedMotion() || typeof el.animate !== "function") {
      applyFinalStyles(el, finalFrame);
      return;
    }

    const frames = rawFrames.length === 1 ? [{}, rawFrames[0]] : rawFrames;
    const anim = el.animate(frames, {
      duration: timing.duration,
      easing: timing.easing,
      delay: timing.delay,
      iterations: perElTransition.repeat === Infinity ? Infinity : (perElTransition.repeat ?? 0) + 1,
      direction: perElTransition.repeatType === "reverse" ? "alternate" : "normal",
      fill: "forwards",
    });

    anim.finished
      .then(() => {
        applyFinalStyles(el, finalFrame);
        try {
          anim.cancel();
        } catch {
          /* navegador sin cancel post-fill */
        }
      })
      .catch(() => {
        /* animación cancelada/interrumpida */
      });

    animations.push(anim);
  });

  const finished = Promise.all(
    animations.map((a) => a.finished.catch(() => undefined)),
  ).then(() => {
    transition.onComplete?.();
  });

  const stop = () => {
    for (const a of animations) {
      try {
        a.cancel();
      } catch {
        /* ignorar */
      }
    }
  };

  return { finished, animations, stop, cancel: stop };
}

/** Ejecuta una secuencia encadenada de pasos `[target, keyframes, transition]`. */
export async function sequence(steps = []) {
  for (const step of steps) {
    const [target, keyframes, transition] = step;
    const ctrl = animate(target, keyframes, transition);
    await ctrl.finished;
  }
}
