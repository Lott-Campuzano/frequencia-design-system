/**
 * Audaz (Nostalgia CSS) — Motor `animate()`, `stagger()`, `sequence()` y `AudazConfig` (`MotionConfig`)
 * sobre Web Animations API (WAAPI) + física de resortes compilada a CSS `linear(...)`.
 * Soporta arreglos de keyframes por propiedad estilo Framer Motion (`{ scale: [1, 1.55], opacity: [0.85, 0] }`).
 * Basado en Framer Motion / Motion (Framer B.V., licencia MIT).
 */

import { AWWWARDS_EASE, EASINGS, solveSpring, SPRING_PRESETS, springToCssLinear } from "./spring.js";
import { createBokehMotionBlur, DEFAULT_MOTION_BLUR_OPTIONS, normalizeMotionBlurOptions } from "./motion-blur.js";

let globalConfig = {
  reducedMotion: "user", // "user" | "always" | "never"
  transition: { duration: 0.36, ease: AWWWARDS_EASE },
  motionBlur: { ...DEFAULT_MOTION_BLUR_OPTIONS },
};

export function setAudazConfig(patch = {}) {
  globalConfig = {
    ...globalConfig,
    ...patch,
    motionBlur: patch.motionBlur
      ? { ...globalConfig.motionBlur, ...patch.motionBlur }
      : globalConfig.motionBlur,
  };
  return { ...globalConfig, motionBlur: { ...globalConfig.motionBlur } };
}

export function getAudazConfig() {
  return { ...globalConfig, motionBlur: { ...globalConfig.motionBlur } };
}

export const setMotionConfig = setAudazConfig;
export const getMotionConfig = getAudazConfig;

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

const PX_KEYS = new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  "borderRadius",
  "fontSize",
  "gap",
  "padding",
  "margin",
]);

function formatUnit(key, val) {
  if (typeof val === "string") return val;
  if (key === "x" || key === "y" || key === "z" || PX_KEYS.has(key)) return `${val}px`;
  if (key.startsWith("rotate") || key.startsWith("skew")) return `${val}deg`;
  return String(val);
}

/** Construye una cadena CSS `transform` a partir de propiedades abreviadas estilo Audaz / Framer Motion. */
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

/** Normaliza propiedades estilo Audaz (`{ x, y, scale, opacity, width, ... }`) a propiedades CSS puras. */
export function normalizeStyleProps(props = {}) {
  const css = {};
  const transformBag = {};
  let hasTransform = false;

  for (const [key, raw] of Object.entries(props)) {
    if (raw === undefined || key === "transition") continue;
    const val = Array.isArray(raw) ? raw[raw.length - 1] : raw;
    if (val === undefined || typeof val === "object") continue;
    if (TRANSFORM_KEYS.has(key)) {
      transformBag[key] = val;
      hasTransform = true;
    } else if (typeof val === "number" && PX_KEYS.has(key)) {
      css[key] = `${val}px`;
    } else {
      css[key] = val;
    }
  }

  if (hasTransform) {
    css.transform = buildTransformString(transformBag);
  }
  return css;
}

/** Expande arreglos de frames o arreglos por propiedad (`{ scale: [1, 1.55], opacity: [0.85, 0] }`). */
export function expandKeyframes(target) {
  if (Array.isArray(target)) {
    return target.map((f) => normalizeStyleProps(f));
  }

  let maxLen = 1;
  for (const [k, v] of Object.entries(target || {})) {
    if (k === "transition") continue;
    if (Array.isArray(v) && v.length > maxLen) maxLen = v.length;
  }

  if (maxLen <= 1) {
    return [normalizeStyleProps(target)];
  }

  const frames = [];
  for (let i = 0; i < maxLen; i += 1) {
    const slice = {};
    for (const [k, v] of Object.entries(target || {})) {
      if (k === "transition" || v === undefined) continue;
      slice[k] = Array.isArray(v) ? v[Math.min(i, v.length - 1)] : v;
    }
    frames.push(normalizeStyleProps(slice));
  }
  return frames;
}

function resolveTransitionTiming(transition = {}) {
  const merged = { ...globalConfig.transition, ...transition };
  const preset = typeof merged.spring === "string" ? SPRING_PRESETS[merged.spring] : null;
  const spec = preset ? { ...preset, ...merged } : merged;

  if (isReducedMotion()) {
    return { duration: 1, easing: "linear", delay: 0 };
  }

  const delay = Math.max(0, Math.round((typeof spec.delay === "number" ? spec.delay : 0) * 1000));
  if (spec.type === "spring" || spec.stiffness !== undefined) {
    const compiled = springToCssLinear(spec);
    return { duration: compiled.durationMs, easing: compiled.easing, delay };
  }

  const duration = Math.max(1, Math.round((spec.duration ?? 0.36) * 1000));
  let easing = "cubic-bezier(0.22, 1, 0.36, 1)";
  if (Array.isArray(spec.ease) && spec.ease.length === 4) {
    easing = `cubic-bezier(${spec.ease.join(", ")})`;
  } else if (typeof spec.ease === "string") {
    easing =
      spec.ease === "easeOut"
        ? "cubic-bezier(0, 0, 0.2, 1)"
        : spec.ease === "easeIn"
          ? "cubic-bezier(0.4, 0, 1, 1)"
          : spec.ease === "easeInOut"
            ? "cubic-bezier(0.4, 0, 0.2, 1)"
            : spec.ease;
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

export function stagger(stepSec = 0.07, { startDelay = 0, from = "first" } = {}) {
  return (index, total) => {
    if (from === "last") return startDelay + Math.max(0, total - 1 - index) * stepSec;
    if (from === "center") return startDelay + Math.abs(index - (total - 1) / 2) * stepSec;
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

export function animate(targetOrFrom, keyframesOrTo, transition = {}) {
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
        if (progress < 1) rafId = requestAnimationFrame(frame);
        else {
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

  const elements = resolveElements(targetOrFrom);
  const animations = [];
  const blurControllers = [];
  const delayResolver = typeof transition.delay === "function" ? transition.delay : null;
  const rawFrames = expandKeyframes(keyframesOrTo);
  const finalFrame = rawFrames[rawFrames.length - 1] ?? {};

  const parsePx = (raw, refSize) => {
    if (typeof raw === "number") return raw;
    if (typeof raw !== "string") return 0;
    const trimmed = raw.trim();
    if (trimmed.endsWith("%")) return (parseFloat(trimmed) / 100) * refSize;
    const n = parseFloat(trimmed);
    return Number.isFinite(n) ? n : 0;
  };

  const extractXY = (frame, w, h) => {
    if (!frame || typeof frame.transform !== "string") return { x: 0, y: 0 };
    const m = frame.transform.match(/translate3d\(\s*([^,]+),\s*([^,]+),/);
    if (!m) return { x: 0, y: 0 };
    return { x: parsePx(m[1], w), y: parsePx(m[2], h) };
  };

  elements.forEach((el, index) => {
    const perElTransition = delayResolver
      ? { ...transition, delay: delayResolver(index, elements.length) }
      : transition;
    const timing = resolveTransitionTiming(perElTransition);
    const isInfinite = perElTransition.repeat === Infinity;

    if (isReducedMotion() || typeof el.animate !== "function") {
      if (!isInfinite) applyFinalStyles(el, finalFrame);
      return;
    }

    const frames = rawFrames.length === 1 ? [{}, rawFrames[0]] : rawFrames;
    const anim = el.animate(frames, {
      duration: timing.duration,
      easing: timing.easing,
      delay: timing.delay,
      iterations: isInfinite ? Infinity : (perElTransition.repeat ?? 0) + 1,
      direction:
        perElTransition.repeatType === "reverse" || perElTransition.repeatType === "mirror"
          ? "alternate"
          : "normal",
      fill: "forwards",
    });

    const blurOpts = normalizeMotionBlurOptions(perElTransition.motionBlur, globalConfig.motionBlur);
    let blurCtrl = null;
    if (blurOpts.enabled && !isInfinite && !isReducedMotion()) {
      const refW = el.offsetWidth || 320;
      const refH = el.offsetHeight || 200;
      const fromXY = extractXY(frames[0], refW, refH);
      const toXY = extractXY(frames[frames.length - 1], refW, refH);
      const dx = toXY.x - fromXY.x;
      const dy = toXY.y - fromXY.y;
      if (Math.hypot(dx, dy) >= 8) {
        blurCtrl = createBokehMotionBlur(el, blurOpts);
        blurCtrl.pulse(dx, dy, timing.duration, false);
        blurControllers.push(blurCtrl);
      }
    }

    if (!isInfinite) {
      anim.finished
        .then(() => {
          blurCtrl?.destroy();
          applyFinalStyles(el, finalFrame);
          try {
            anim.cancel();
          } catch {
            /* ignorar */
          }
        })
        .catch(() => {
          blurCtrl?.destroy();
        });
    }

    animations.push(anim);
  });

  const finished = Promise.all(
    animations.map((a) => a.finished.catch(() => undefined)),
  ).then(() => {
    transition.onComplete?.();
  });

  const stop = () => {
    for (const b of blurControllers) b.destroy();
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

export async function sequence(steps = []) {
  for (const [target, keyframes, transition] of steps) {
    const ctrl = animate(target, keyframes, transition);
    await ctrl.finished;
  }
}
