/**
 * Nostalgia CSS Motion — Gestos, Viewport (`inView`), Scroll (`scrollProgress`),
 * Arrastre físico (`enableDrag`), Layout FLIP (`flipLayout` / `sharedLayoutTransition`),
 * Presencia (`presenceEnter` / `presenceExit`) y `createAnimationControls`.
 *
 * Traducción vanilla completa de:
 * - `whileHover`, `whileTap`, `whileFocus`, `whileInView`, `variants`
 * - `drag`, `dragConstraints`, `dragElastic`, `dragSnapToOrigin`
 * - `useInView` / `inView`, `useScroll` / `scroll`
 * - `layout`, `layoutId`, `<LayoutGroup>`
 * - `<AnimatePresence>`, `useAnimationControls`
 */

import { animate, isReducedMotion, normalizeStyleProps } from "./animate.js";
import { createSpringRunner, motionValue, SOFT_SPRING, TACTILE_SPRING } from "./spring.js";

function resolveVariantSpec(variants, keyOrObj) {
  if (!keyOrObj) return null;
  if (typeof keyOrObj === "string") {
    return variants && typeof variants[keyOrObj] === "object" ? variants[keyOrObj] : null;
  }
  return typeof keyOrObj === "object" ? keyOrObj : null;
}

function splitVariantTransition(spec, fallbackTransition) {
  if (!spec) return { styles: null, transition: fallbackTransition };
  const { transition: localTransition, ...styles } = spec;
  return {
    styles,
    transition: localTransition ? { ...fallbackTransition, ...localTransition } : fallbackTransition,
  };
}

function applyImmediateStyles(el, props) {
  if (!el || !el.style || !props) return;
  const css = normalizeStyleProps(props);
  for (const [k, v] of Object.entries(css)) {
    if (k.startsWith("--")) el.style.setProperty(k, String(v));
    else el.style[k] = String(v);
  }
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

/* --------------------- inView (`whileInView` / `useInView`) --------------------- */

/**
 * Observa la entrada en viewport mediante `IntersectionObserver`.
 * Si `onEnter(el, entry)` devuelve una función, se invoca al salir del viewport (cuando `once: false`).
 */
export function inView(target, onEnter, { once = true, amount = "some", margin = "0px" } = {}) {
  const elements = resolveElements(target);
  if (elements.length === 0) return () => {};

  if (typeof IntersectionObserver === "undefined") {
    const cleanups = elements.map((el) => onEnter?.(el, null)).filter((fn) => typeof fn === "function");
    return () => {
      for (const fn of cleanups) fn();
    };
  }

  const threshold = amount === "all" ? 1 : amount === "some" ? 0.05 : Number(amount) || 0.05;
  const activeLeaves = new Map();

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const el = entry.target;
        if (entry.isIntersecting) {
          if (!activeLeaves.has(el)) {
            const leaveCb = onEnter?.(el, entry);
            activeLeaves.set(el, typeof leaveCb === "function" ? leaveCb : null);
          }
          if (once) observer.unobserve(el);
        } else if (activeLeaves.has(el)) {
          const leaveCb = activeLeaves.get(el);
          activeLeaves.delete(el);
          leaveCb?.(el, entry);
        }
      }
    },
    { rootMargin: margin, threshold },
  );

  for (const el of elements) observer.observe(el);

  return () => {
    observer.disconnect();
    for (const leaveCb of activeLeaves.values()) leaveCb?.();
    activeLeaves.clear();
  };
}

/* --------------------- scrollProgress (`useScroll` / `scroll`) --------------------- */

/**
 * Sigue el progreso normalizado de scroll (0..1) de la página, un contenedor o un elemento objetivo.
 * Devuelve `{ progress, scrollY, scrollX, destroy }`, compatibles con `motionValue`.
 */
export function scrollProgress(
  onProgress,
  { target = null, container = null, axis = "y" } = {},
) {
  const progress = motionValue(0);
  const scrollY = motionValue(0);
  const scrollX = motionValue(0);

  if (typeof window === "undefined") {
    return { progress, scrollY, scrollX, destroy: () => {} };
  }

  let rafId = 0;

  const measure = () => {
    rafId = 0;
    const isWindow = !container || container === window || container === document.documentElement;
    const sx = isWindow ? window.scrollX : container.scrollLeft;
    const sy = isWindow ? window.scrollY : container.scrollTop;
    scrollX.set(sx);
    scrollY.set(sy);

    let p = 0;
    if (target && typeof target.getBoundingClientRect === "function") {
      const rect = target.getBoundingClientRect();
      const vh = isWindow ? window.innerHeight : container.clientHeight;
      const vw = isWindow ? window.innerWidth : container.clientWidth;
      if (axis === "x") {
        const span = Math.max(vw + rect.width, 1);
        p = (vw - rect.left) / span;
      } else {
        const span = Math.max(vh + rect.height, 1);
        p = (vh - rect.top) / span;
      }
    } else if (isWindow) {
      const doc = document.documentElement;
      if (axis === "x") {
        const max = Math.max(doc.scrollWidth - window.innerWidth, 1);
        p = sx / max;
      } else {
        const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
        p = sy / max;
      }
    } else {
      if (axis === "x") {
        const max = Math.max(container.scrollWidth - container.clientWidth, 1);
        p = sx / max;
      } else {
        const max = Math.max(container.scrollHeight - container.clientHeight, 1);
        p = sy / max;
      }
    }

    const clamped = Math.max(0, Math.min(1, p));
    progress.set(clamped);
    onProgress?.(clamped, { scrollX: sx, scrollY: sy });
  };

  const schedule = () => {
    if (!rafId) rafId = requestAnimationFrame(measure);
  };

  const eventHost = container && container !== document.documentElement ? container : window;
  eventHost.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  measure();

  return {
    progress,
    scrollY,
    scrollX,
    destroy() {
      eventHost.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) cancelAnimationFrame(rafId);
      progress.destroy();
      scrollY.destroy();
      scrollX.destroy();
    },
  };
}

/* --------------------- attachGestures (`<motion.* />`) --------------------- */

/**
 * Conecta `initial`, `animate`, `variants`, `whileHover`, `whileTap`, `whileFocus` y `whileInView`
 * a cualquier elemento DOM real con física de resortes WAAPI + prioridad de estados.
 */
export function attachGestures(
  el,
  {
    variants = null,
    initial = null,
    animate: animateProp = null,
    whileHover = null,
    whileTap = null,
    whileFocus = null,
    whileInView = null,
    transition = TACTILE_SPRING,
    viewport = { once: true, amount: "some" },
  } = {},
) {
  if (!el) {
    return { setVariant: () => {}, start: () => ({ finished: Promise.resolve() }), stop: () => {}, destroy: () => {} };
  }

  let currentAnim = null;
  let hovered = false;
  let pressed = false;
  let focused = false;
  let inViewport = false;
  let activeBase = animateProp;

  const isDisabled = () =>
    Boolean(el.disabled) || el.getAttribute?.("aria-disabled") === "true" || el.dataset?.state === "disabled";

  const playTarget = (specOrName, overrideTransition) => {
    const resolved = resolveVariantSpec(variants, specOrName);
    if (!resolved) return { finished: Promise.resolve(), stop: () => {} };
    const { styles, transition: mergedTransition } = splitVariantTransition(
      resolved,
      overrideTransition ?? transition,
    );
    currentAnim?.stop?.();
    currentAnim = animate(el, styles, mergedTransition);
    return currentAnim;
  };

  const reconcile = () => {
    if (pressed && whileTap && !isDisabled()) return playTarget(whileTap);
    if (hovered && whileHover && !isDisabled()) return playTarget(whileHover);
    if (focused && whileFocus && !isDisabled()) return playTarget(whileFocus);
    if (inViewport && whileInView) return playTarget(whileInView);
    if (activeBase) return playTarget(activeBase);
    return playTarget({ x: 0, y: 0, scale: 1, rotate: 0 });
  };

  // Estado inicial sin parpadeo
  const initialSpec = resolveVariantSpec(variants, initial);
  if (initialSpec) {
    const { styles } = splitVariantTransition(initialSpec, transition);
    applyImmediateStyles(el, styles);
  }

  // Animación de montaje si aplica
  if (animateProp && !whileInView) {
    playTarget(animateProp);
  }

  const onEnter = () => {
    if (isDisabled()) return;
    hovered = true;
    reconcile();
  };
  const onLeave = () => {
    hovered = false;
    pressed = false;
    reconcile();
  };
  const onDown = () => {
    if (isDisabled()) return;
    pressed = true;
    reconcile();
  };
  const onUp = () => {
    if (!pressed) return;
    pressed = false;
    reconcile();
  };
  const onFocus = () => {
    if (isDisabled()) return;
    focused = true;
    reconcile();
  };
  const onBlur = () => {
    focused = false;
    reconcile();
  };

  if (whileHover) {
    el.addEventListener("pointerenter", onEnter, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
  }
  if (whileTap) {
    el.addEventListener("pointerdown", onDown, { passive: true });
    el.addEventListener("pointerup", onUp, { passive: true });
    el.addEventListener("pointercancel", onUp, { passive: true });
  }
  if (whileFocus) {
    el.addEventListener("focus", onFocus, { passive: true });
    el.addEventListener("blur", onBlur, { passive: true });
  }

  let stopInView = null;
  if (whileInView) {
    stopInView = inView(
      el,
      () => {
        inViewport = true;
        reconcile();
        if (!viewport?.once) {
          return () => {
            inViewport = false;
            reconcile();
          };
        }
        return undefined;
      },
      viewport,
    );
  }

  return {
    setVariant(nextVariant, customTransition) {
      activeBase = nextVariant;
      return playTarget(nextVariant, customTransition);
    },
    start(props, customTransition) {
      return playTarget(props, customTransition);
    },
    stop() {
      currentAnim?.stop?.();
    },
    destroy() {
      currentAnim?.stop?.();
      stopInView?.();
      if (whileHover) {
        el.removeEventListener("pointerenter", onEnter);
        el.removeEventListener("pointerleave", onLeave);
      }
      if (whileTap) {
        el.removeEventListener("pointerdown", onDown);
        el.removeEventListener("pointerup", onUp);
        el.removeEventListener("pointercancel", onUp);
      }
      if (whileFocus) {
        el.removeEventListener("focus", onFocus);
        el.removeEventListener("blur", onBlur);
      }
    },
  };
}

/* --------------------- enableDrag (`drag` / `dragConstraints`) --------------------- */

function clampWithElastic(val, min, max, elastic) {
  if (min !== undefined && val < min) {
    return min + (val - min) * elastic;
  }
  if (max !== undefined && val > max) {
    return max + (val - max) * elastic;
  }
  return val;
}

function clampStrict(val, min, max) {
  let out = val;
  if (min !== undefined && out < min) out = min;
  if (max !== undefined && out > max) out = max;
  return out;
}

/**
 * Arrastre interactivo con Pointer Events, restricciones elásticas y retorno con resorte físico.
 */
export function enableDrag(
  el,
  {
    axis = true, // true | "x" | "y"
    constraints = null, // { left, right, top, bottom }
    elastic = 0.35,
    snapToOrigin = false,
    spring = TACTILE_SPRING,
    onDragStart,
    onDrag,
    onDragEnd,
  } = {},
) {
  const x = motionValue(0);
  const y = motionValue(0);

  if (!el) {
    return { x, y, reset: () => {}, destroy: () => {} };
  }

  const allowX = axis === true || axis === "x";
  const allowY = axis === true || axis === "y";

  const applyTransform = () => {
    el.style.transform = `translate3d(${x.get().toFixed(2)}px, ${y.get().toFixed(2)}px, 0)`;
  };

  const runnerX = createSpringRunner({
    initial: 0,
    stiffness: spring.stiffness ?? 460,
    damping: spring.damping ?? 26,
    mass: spring.mass ?? 0.75,
    onUpdate: (v) => {
      x.set(v);
      applyTransform();
    },
  });

  const runnerY = createSpringRunner({
    initial: 0,
    stiffness: spring.stiffness ?? 460,
    damping: spring.damping ?? 26,
    mass: spring.mass ?? 0.75,
    onUpdate: (v) => {
      y.set(v);
      applyTransform();
    },
  });

  let dragging = false;
  let pointerId = null;
  let startClientX = 0;
  let startClientY = 0;
  let originX = 0;
  let originY = 0;

  if (el.style) {
    el.style.touchAction = allowX && !allowY ? "pan-y" : allowY && !allowX ? "pan-x" : "none";
    el.style.cursor = "grab";
    el.style.userSelect = "none";
  }

  const onPointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true;
    pointerId = e.pointerId;
    runnerX.stop();
    runnerY.stop();
    startClientX = e.clientX;
    startClientY = e.clientY;
    originX = x.get();
    originY = y.get();
    el.setPointerCapture?.(e.pointerId);
    el.dataset.dragging = "true";
    if (el.style) el.style.cursor = "grabbing";
    onDragStart?.(e, { point: { x: e.clientX, y: e.clientY }, offset: { x: originX, y: originY } });
  };

  const onPointerMove = (e) => {
    if (!dragging || (pointerId !== null && e.pointerId !== pointerId)) return;
    const rawX = allowX ? originX + (e.clientX - startClientX) : 0;
    const rawY = allowY ? originY + (e.clientY - startClientY) : 0;
    const nextX = constraints
      ? clampWithElastic(rawX, constraints.left, constraints.right, elastic)
      : rawX;
    const nextY = constraints
      ? clampWithElastic(rawY, constraints.top, constraints.bottom, elastic)
      : rawY;

    runnerX.jump(nextX);
    runnerY.jump(nextY);
    onDrag?.(e, { point: { x: e.clientX, y: e.clientY }, offset: { x: nextX, y: nextY } });
  };

  const finishDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    if (pointerId !== null) {
      try {
        el.releasePointerCapture?.(pointerId);
      } catch {
        /* captura liberada */
      }
      pointerId = null;
    }
    delete el.dataset.dragging;
    if (el.style) el.style.cursor = "grab";

    const immediate = isReducedMotion();
    const targetX = snapToOrigin
      ? 0
      : constraints
        ? clampStrict(x.get(), constraints.left, constraints.right)
        : x.get();
    const targetY = snapToOrigin
      ? 0
      : constraints
        ? clampStrict(y.get(), constraints.top, constraints.bottom)
        : y.get();

    if (targetX !== x.get()) runnerX.set(targetX, immediate);
    if (targetY !== y.get()) runnerY.set(targetY, immediate);

    onDragEnd?.(e, {
      offset: { x: x.get(), y: y.get() },
      velocity: { x: x.getVelocity(), y: y.getVelocity() },
    });
  };

  el.addEventListener("pointerdown", onPointerDown);
  el.addEventListener("pointermove", onPointerMove);
  el.addEventListener("pointerup", finishDrag);
  el.addEventListener("pointercancel", finishDrag);

  return {
    x,
    y,
    reset(immediate = isReducedMotion()) {
      runnerX.set(0, immediate);
      runnerY.set(0, immediate);
    },
    destroy() {
      runnerX.stop();
      runnerY.stop();
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", finishDrag);
      el.removeEventListener("pointercancel", finishDrag);
      x.destroy();
      y.destroy();
    },
  };
}

/* --------------------- FLIP Layout (`layout` / `layoutId` / `<LayoutGroup>`) --------------------- */

/**
 * Traducción vanilla de la prop `layout` mediante FLIP (First, Last, Invert, Play).
 * Mide los elementos antes de `mutateDom()`, ejecuta el cambio en el DOM y anima las deltas con resorte.
 */
export function flipLayout(elements, mutateDom, transition = SOFT_SPRING) {
  const list = resolveElements(elements);
  const firstRects = new Map();

  for (const el of list) {
    if (typeof el.getBoundingClientRect === "function") {
      firstRects.set(el, el.getBoundingClientRect());
    }
  }

  const mutationResult = mutateDom?.();
  const deltas = [];
  const controllers = [];

  for (const el of list) {
    const first = firstRects.get(el);
    if (!first || typeof el.getBoundingClientRect !== "function") continue;
    const last = el.getBoundingClientRect();
    const dx = first.left - last.left;
    const dy = first.top - last.top;
    const sx = last.width > 0 ? first.width / last.width : 1;
    const sy = last.height > 0 ? first.height / last.height : 1;

    const moved = Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5 || Math.abs(sx - 1) > 0.01 || Math.abs(sy - 1) > 0.01;
    deltas.push({ el, dx, dy, sx, sy, moved });

    if (!moved || isReducedMotion()) continue;

    const prevOrigin = el.style?.transformOrigin ?? "";
    if (el.style) el.style.transformOrigin = "top left";

    const ctrl = animate(
      el,
      [
        { transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})` },
        { transform: "translate3d(0px, 0px, 0) scale(1, 1)" },
      ],
      transition,
    );

    ctrl.finished.then(() => {
      if (el.style) {
        el.style.transformOrigin = prevOrigin;
        el.style.transform = "";
      }
    });
    controllers.push(ctrl);
  }

  return {
    deltas,
    mutationResult,
    finished: Promise.all(controllers.map((c) => c.finished)).then(() => undefined),
    stop: () => {
      for (const c of controllers) c.stop();
    },
  };
}

/**
 * Anima la transición de un elemento compartido (`layoutId`) desde la geometría de `fromEl` hacia `toEl`.
 */
export function sharedLayoutTransition(fromEl, toEl, transition = TACTILE_SPRING) {
  if (!fromEl || !toEl || typeof fromEl.getBoundingClientRect !== "function" || typeof toEl.getBoundingClientRect !== "function") {
    return { finished: Promise.resolve(), stop: () => {} };
  }
  const first = fromEl.getBoundingClientRect();
  const last = toEl.getBoundingClientRect();
  const dx = first.left - last.left;
  const dy = first.top - last.top;
  const sx = last.width > 0 ? first.width / last.width : 1;
  const sy = last.height > 0 ? first.height / last.height : 1;

  if (isReducedMotion()) {
    return { finished: Promise.resolve(), stop: () => {} };
  }

  const prevOrigin = toEl.style?.transformOrigin ?? "";
  if (toEl.style) toEl.style.transformOrigin = "top left";

  const ctrl = animate(
    toEl,
    [
      { transform: `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})` },
      { transform: "translate3d(0px, 0px, 0) scale(1, 1)" },
    ],
    transition,
  );

  ctrl.finished.then(() => {
    if (toEl.style) {
      toEl.style.transformOrigin = prevOrigin;
      toEl.style.transform = "";
    }
  });

  return ctrl;
}

/**
 * Traducción vanilla de `<LayoutGroup>` + `layoutId` para pestañas, segmentos o indicadores compartidos.
 */
export function createLayoutGroup(root, transition = TACTILE_SPRING) {
  const moveIndicator = (indicatorEl, targetSlotEl) => {
    if (!indicatorEl || !targetSlotEl) return { finished: Promise.resolve(), stop: () => {} };
    return flipLayout(
      [indicatorEl],
      () => {
        targetSlotEl.appendChild(indicatorEl);
      },
      transition,
    );
  };

  const cleanups = [];

  if (root && typeof root.querySelectorAll === "function") {
    const tabs = Array.from(root.querySelectorAll("[data-motion-tab]"));
    const indicator = root.querySelector("[data-motion-layout-id]");
    if (tabs.length > 0 && indicator) {
      for (const tab of tabs) {
        const onClick = () => {
          for (const t of tabs) {
            const active = t === tab;
            t.setAttribute("aria-selected", active ? "true" : "false");
            t.dataset.active = active ? "true" : "false";
          }
          moveIndicator(indicator, tab);
        };
        tab.addEventListener("click", onClick);
        cleanups.push(() => tab.removeEventListener("click", onClick));
      }
    }
  }

  return {
    moveIndicator,
    destroy() {
      for (const fn of cleanups) fn();
    },
  };
}

/* --------------------- AnimatePresence (`presenceEnter` / `presenceExit`) --------------------- */

/** Inserta y anima la entrada de un elemento en el DOM (traducción de `<AnimatePresence>` al montar). */
export function presenceEnter(
  parent,
  el,
  {
    initial = { opacity: 0, y: 12, scale: 0.97 },
    animate: target = { opacity: 1, y: 0, scale: 1 },
    transition = SOFT_SPRING,
  } = {},
) {
  if (!el) return { finished: Promise.resolve(), stop: () => {}, el: null };
  applyImmediateStyles(el, initial);
  if (el.dataset) el.dataset.motionPresence = "entering";
  if (parent && el.parentNode !== parent && typeof parent.appendChild === "function") {
    parent.appendChild(el);
  }
  const ctrl = animate(el, [initial, target], transition);
  ctrl.finished.then(() => {
    if (el.dataset) el.dataset.motionPresence = "entered";
  });
  return { ...ctrl, el };
}

/** Anima la salida de un elemento y opcionalmente lo remueve del DOM (traducción de `exit` en `<AnimatePresence>`). */
export function presenceExit(
  el,
  {
    exit = { opacity: 0, y: 8, scale: 0.97 },
    transition = SOFT_SPRING,
    remove = true,
  } = {},
) {
  if (!el) return { finished: Promise.resolve(), stop: () => {}, el: null };
  if (el.dataset) el.dataset.motionPresence = "exiting";
  const ctrl = animate(el, exit, transition);
  const finished = ctrl.finished.then(() => {
    if (el.dataset) el.dataset.motionPresence = "exited";
    if (remove && typeof el.remove === "function") {
      el.remove();
    }
  });
  return { finished, stop: ctrl.stop, cancel: ctrl.cancel, el };
}

/* --------------------- AnimationControls (`useAnimationControls`) --------------------- */

/** Traducción vanilla de `useAnimationControls()`: orquesta uno o varios elementos de forma imperativa. */
export function createAnimationControls() {
  const targets = new Set();
  const active = new Set();

  return {
    mount(el) {
      if (el) targets.add(el);
      return () => targets.delete(el);
    },
    set(props) {
      for (const el of targets) applyImmediateStyles(el, props);
    },
    start(keyframesOrProps, transition = SOFT_SPRING) {
      const list = Array.from(targets);
      const ctrl = animate(list, keyframesOrProps, transition);
      active.add(ctrl);
      ctrl.finished.finally(() => active.delete(ctrl));
      return ctrl.finished;
    },
    stop() {
      for (const ctrl of active) ctrl.stop();
      active.clear();
    },
  };
}
