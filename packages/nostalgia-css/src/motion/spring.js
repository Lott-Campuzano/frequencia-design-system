/**
 * Nostalgia CSS Motion — Motor de física de resortes (oscilador armónico amortiguado),
 * compilador a CSS `linear()`, curvas cúbicas y `MotionValue` reactivo sin React.
 *
 * Traducción directa de los primitivos de física de `framer-motion` / `motion`:
 * - `TACTILE_SPRING`, `SOFT_SPRING`, `HERO_SPRING`, `MAGNETIC_SPRING`, `SNAPPY_SPRING`, `BOUNCY_SPRING`
 * - `solveSpring`, `springToCssLinear`, `createSpringRunner`
 * - `motionValue` (`useMotionValue`), `springValue` (`useSpring`), `transformValue` (`useTransform`)
 */

export const AWWWARDS_EASE = [0.22, 1, 0.36, 1];

export const TACTILE_SPRING = { type: "spring", stiffness: 460, damping: 26, mass: 0.75 };
export const SOFT_SPRING = { type: "spring", stiffness: 320, damping: 28, mass: 0.9 };
export const HERO_SPRING = { type: "spring", stiffness: 140, damping: 26, mass: 0.9 };
export const MAGNETIC_SPRING = { type: "spring", stiffness: 260, damping: 22, mass: 0.55 };
export const SNAPPY_SPRING = { type: "spring", stiffness: 520, damping: 32, mass: 0.7 };
export const BOUNCY_SPRING = { type: "spring", stiffness: 380, damping: 16, mass: 0.85 };

export const SPRING_PRESETS = {
  tactile: TACTILE_SPRING,
  soft: SOFT_SPRING,
  hero: HERO_SPRING,
  magnetic: MAGNETIC_SPRING,
  snappy: SNAPPY_SPRING,
  bouncy: BOUNCY_SPRING,
};

export const EASINGS = {
  linear: (t) => t,
  easeIn: (t) => t * t * t,
  easeOut: (t) => 1 - Math.pow(1 - t, 3),
  easeInOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  awwwards: cubicBezier(0.22, 1, 0.36, 1),
  anticipate: (t) => ((t *= 2) < 1 ? 0.5 * t * t * (3.5 * t - 2.5) : 0.5 * (2 - Math.pow(2 - t, 2) * (3.5 * (2 - t) - 2.5))),
};

/** Evaluador exacto de curva cubic-bezier(x1, y1, x2, y2) mediante Newton-Raphson. */
export function cubicBezier(x1, y1, x2, y2) {
  const sampleX = (u) => ((1 - 3 * x2 + 3 * x1) * u + (3 * x2 - 6 * x1)) * u * u + 3 * x1 * u;
  const sampleY = (u) => ((1 - 3 * y2 + 3 * y1) * u + (3 * y2 - 6 * y1)) * u * u + 3 * y1 * u;
  const sampleDerivX = (u) => (3 * (1 - 3 * x2 + 3 * x1) * u + 2 * (3 * x2 - 6 * x1)) * u + 3 * x1;

  return (t) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let u = t;
    for (let i = 0; i < 6; i += 1) {
      const dx = sampleDerivX(u);
      if (Math.abs(dx) < 1e-6) break;
      u -= (sampleX(u) - t) / dx;
      u = Math.max(0, Math.min(1, u));
    }
    return sampleY(u);
  };
}

/**
 * Resuelve la trayectoria de un oscilador armónico amortiguado normalizado (0 -> 1)
 * con integración semi-implícita (sub-stepping estable a 240 Hz).
 */
export function solveSpring(options = {}) {
  const stiffness = options.stiffness ?? 320;
  const damping = options.damping ?? 26;
  const mass = options.mass ?? 1;
  const initialVelocity = options.velocity ?? 0;
  const restDelta = options.restDelta ?? 0.001;
  const restSpeed = options.restSpeed ?? 0.005;
  const maxDurationSec = options.maxDurationSec ?? 4.0;

  const dt = 1 / 240;
  const samples = [0];
  let x = 0;
  let v = initialVelocity;
  let elapsed = 0;

  while (elapsed < maxDurationSec) {
    const force = -stiffness * (x - 1);
    const damper = -damping * v;
    const accel = (force + damper) / Math.max(mass, 0.01);
    v += accel * dt;
    x += v * dt;
    elapsed += dt;
    samples.push(x);

    if (Math.abs(1 - x) <= restDelta && Math.abs(v) <= restSpeed && elapsed > 0.05) {
      samples[samples.length - 1] = 1;
      break;
    }
  }

  return {
    durationMs: Math.max(120, Math.round(elapsed * 1000)),
    samples,
    at(progress) {
      if (progress <= 0) return 0;
      if (progress >= 1) return 1;
      const idx = progress * (samples.length - 1);
      const lo = Math.floor(idx);
      const hi = Math.min(samples.length - 1, lo + 1);
      const frac = idx - lo;
      return samples[lo] + (samples[hi] - samples[lo]) * frac;
    },
  };
}

/**
 * Compila cualquier configuración de resorte físico a una función nativa CSS `linear(...)`
 * junto con su duración exacta en milisegundos, para ejecutar resortes reales en CSS y WAAPI.
 */
export function springToCssLinear(options = {}, points = 28) {
  const solved = solveSpring(options);
  const stops = [];
  for (let i = 0; i <= points; i += 1) {
    const p = i / points;
    const val = solved.at(p);
    stops.push(val.toFixed(4));
  }
  return {
    easing: `linear(${stops.join(", ")})`,
    durationMs: solved.durationMs,
  };
}

/**
 * Simulador interactivo cuadro a cuadro (interrumpible en caliente) para arrastre,
 * atracción magnética, cursor y `springValue`.
 */
export function createSpringRunner({
  initial = 0,
  stiffness = 320,
  damping = 26,
  mass = 0.9,
  restDelta = 0.001,
  restSpeed = 0.005,
  onUpdate,
  onComplete,
} = {}) {
  let value = initial;
  let target = initial;
  let velocity = 0;
  let rafId = 0;
  let lastTime = 0;

  const stop = () => {
    if (rafId && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(rafId);
    }
    rafId = 0;
    lastTime = 0;
  };

  const step = (now) => {
    const rawDt = lastTime ? (now - lastTime) / 1000 : 1 / 60;
    lastTime = now;
    const clampedDt = Math.min(rawDt, 0.064);
    const subSteps = Math.max(1, Math.ceil(clampedDt / (1 / 240)));
    const dt = clampedDt / subSteps;

    for (let i = 0; i < subSteps; i += 1) {
      const accel = (-stiffness * (value - target) - damping * velocity) / Math.max(mass, 0.01);
      velocity += accel * dt;
      value += velocity * dt;
    }

    onUpdate?.(value);

    if (Math.abs(target - value) <= restDelta && Math.abs(velocity) <= restSpeed) {
      value = target;
      velocity = 0;
      onUpdate?.(value);
      stop();
      onComplete?.(value);
      return;
    }

    if (typeof requestAnimationFrame === "function") {
      rafId = requestAnimationFrame(step);
    }
  };

  return {
    get: () => value,
    getVelocity: () => velocity,
    jump(next) {
      stop();
      value = next;
      target = next;
      velocity = 0;
      onUpdate?.(value);
    },
    set(next, immediate = false) {
      if (immediate || typeof requestAnimationFrame !== "function") {
        this.jump(next);
        return;
      }
      target = next;
      if (!rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(step);
      }
    },
    stop,
  };
}

/* --------------------- MotionValue (useMotionValue / useSpring / useTransform) --------------------- */

export function motionValue(initial) {
  let current = initial;
  let previous = initial;
  let velocity = 0;
  let lastTs = Date.now();
  const listeners = new Set();

  return {
    get: () => current,
    getPrevious: () => previous,
    getVelocity: () => velocity,
    set(next) {
      const now = Date.now();
      const dtSec = Math.max((now - lastTs) / 1000, 0.001);
      if (typeof next === "number" && typeof current === "number") {
        velocity = (next - current) / dtSec;
      }
      previous = current;
      current = next;
      lastTs = now;
      for (const fn of listeners) fn(current, previous);
    },
    on(event, listener) {
      if (event !== "change") return () => {};
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    destroy() {
      listeners.clear();
    },
  };
}

/** Traducción vanilla de `useSpring(source, config)`. */
export function springValue(sourceOrInitial, config = SOFT_SPRING) {
  const isSource = sourceOrInitial && typeof sourceOrInitial.get === "function";
  const initial = isSource ? sourceOrInitial.get() : Number(sourceOrInitial) || 0;
  const out = motionValue(initial);
  const runner = createSpringRunner({
    initial,
    stiffness: config.stiffness ?? 320,
    damping: config.damping ?? 26,
    mass: config.mass ?? 0.9,
    onUpdate: (v) => out.set(v),
  });

  const unsub = isSource ? sourceOrInitial.on("change", (v) => runner.set(Number(v))) : null;

  return {
    ...out,
    set(next) {
      runner.set(Number(next));
    },
    jump(next) {
      runner.jump(Number(next));
    },
    destroy() {
      runner.stop();
      unsub?.();
      out.destroy();
    },
  };
}

/** Traducción vanilla de `useTransform(value, inputRange, outputRange)` o función mapeadora. */
export function transformValue(source, inputOrMapper, outputRange, { clamp = true } = {}) {
  const compute = (val) => {
    if (typeof inputOrMapper === "function") {
      return inputOrMapper(val);
    }
    const input = inputOrMapper;
    const output = outputRange;
    if (!Array.isArray(input) || !Array.isArray(output) || input.length < 2) return val;

    let v = Number(val);
    if (clamp) {
      const minIn = Math.min(input[0], input[input.length - 1]);
      const maxIn = Math.max(input[0], input[input.length - 1]);
      v = Math.max(minIn, Math.min(maxIn, v));
    }

    for (let i = 0; i < input.length - 1; i += 1) {
      const i0 = input[i];
      const i1 = input[i + 1];
      const between = i0 <= i1 ? v >= i0 && v <= i1 : v <= i0 && v >= i1;
      if (between || i === input.length - 2) {
        const span = i1 - i0 || 1;
        const t = (v - i0) / span;
        const o0 = output[i];
        const o1 = output[i + 1];
        if (typeof o0 === "number" && typeof o1 === "number") {
          return o0 + (o1 - o0) * t;
        }
        return t < 0.5 ? o0 : o1;
      }
    }
    return output[output.length - 1];
  };

  const derived = motionValue(compute(source.get()));
  const unsub = source.on("change", (next) => derived.set(compute(next)));

  return {
    ...derived,
    destroy() {
      unsub();
      derived.destroy();
    },
  };
}

/** Traducción vanilla de `useVelocity(motionValue)`. */
export function velocityValue(source) {
  const out = motionValue(0);
  const unsub = source.on("change", () => {
    out.set(source.getVelocity());
  });
  return {
    ...out,
    destroy() {
      unsub();
      out.destroy();
    },
  };
}

/**
 * Traducción vanilla de `useMotionTemplate` (tagged template literal reactivo).
 * Ejemplo: ``motionTemplate`translate3d(${x}px, ${y}px, 0)` ``
 */
export function motionTemplate(strings, ...values) {
  const build = () =>
    strings.reduce((acc, chunk, i) => {
      const val = values[i];
      const resolved = val && typeof val.get === "function" ? val.get() : val ?? "";
      return acc + chunk + String(resolved);
    }, "");

  const out = motionValue(build());
  const unsubs = [];
  for (const v of values) {
    if (v && typeof v.on === "function") {
      unsubs.push(v.on("change", () => out.set(build())));
    }
  }

  return {
    ...out,
    destroy() {
      for (const u of unsubs) u();
      out.destroy();
    },
  };
}

