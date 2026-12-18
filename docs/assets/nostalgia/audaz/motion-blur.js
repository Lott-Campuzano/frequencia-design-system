/**
 * Audaz × Bokeh (Nostalgia CSS) — Motion Blur direccional impulsado por velocidad (cero dependencias).
 *
 * Replica exactamente la fórmula óptica del modo `"movimiento"` de **Bokeh**:
 * - Tope por apertura f-stop (`2.8 / aperture`) y `lowPowerRadiusCap = 6px` en bajo consumo
 * - Degradación inmediata a `0px` bajo `prefers-reduced-motion: reduce`
 * - Filtro SVG anisotrópico `<feGaussianBlur stdDeviation="bx by">` alineado al vector `(vx, vy)`
 *   con limpieza instantánea al reposo y fallback seguro CSS `filter: blur()`.
 */

export const BOKEH_MOVIMIENTO_LOW_POWER_CAP = 6;

export const DEFAULT_MOTION_BLUR_OPTIONS = {
  enabled: true,
  intensity: 0.65,
  shutterAngle: 180,
  aperture: 2.8,
  maxBlurPx: 10,
  thresholdPxPerSec: 120,
  lowPower: false,
  renderMode: "auto",
};

const SVG_NS = "http://www.w3.org/2000/svg";
const DEFS_SVG_ID = "audaz-bokeh-motion-blur-defs";
let nextFilterSeq = 1;

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function normalizeMotionBlurOptions(input, fallback = DEFAULT_MOTION_BLUR_OPTIONS) {
  if (input === false) {
    return { ...DEFAULT_MOTION_BLUR_OPTIONS, ...fallback, enabled: false };
  }
  if (input === true || input === undefined) {
    return {
      ...DEFAULT_MOTION_BLUR_OPTIONS,
      ...fallback,
      enabled: input === true ? true : (fallback.enabled ?? DEFAULT_MOTION_BLUR_OPTIONS.enabled),
    };
  }
  return {
    ...DEFAULT_MOTION_BLUR_OPTIONS,
    ...fallback,
    ...input,
    enabled: input.enabled ?? fallback.enabled ?? true,
  };
}

function computeBokehMovimientoCap(radiusPx, aperture, lowPower, reducedMotion) {
  if (reducedMotion) return 0;
  const apertureFactor = clamp(2.8 / clamp(aperture, 1.2, 16), 0.25, 1.85);
  let radius = clamp(radiusPx * apertureFactor, 0, 40);
  if (lowPower) {
    radius = Math.min(radius, BOKEH_MOVIMIENTO_LOW_POWER_CAP);
  }
  return Number(radius.toFixed(1));
}

export function computeBokehMotionBlur(
  vx,
  vy,
  options = DEFAULT_MOTION_BLUR_OPTIONS,
  reducedMotion = false,
) {
  const cfg = normalizeMotionBlurOptions(options);
  const speed = Math.hypot(vx, vy);
  const angleDeg = speed > 0.001 ? Number(((Math.atan2(vy, vx) * 180) / Math.PI).toFixed(1)) : 0;

  if (!cfg.enabled || reducedMotion) {
    return { blurX: 0, blurY: 0, magnitude: 0, angleDeg, speed: Number(speed.toFixed(1)), active: false, bokehCapPx: 0 };
  }

  const bokehCapPx = computeBokehMovimientoCap(
    clamp(cfg.maxBlurPx, 0, 24),
    clamp(cfg.aperture, 1.2, 16),
    Boolean(cfg.lowPower),
    reducedMotion,
  );

  if (bokehCapPx <= 0 || speed <= cfg.thresholdPxPerSec) {
    return { blurX: 0, blurY: 0, magnitude: 0, angleDeg, speed: Number(speed.toFixed(1)), active: false, bokehCapPx };
  }

  const effectiveSpeed = speed - cfg.thresholdPxPerSec;
  const shutterFactor = clamp(cfg.shutterAngle, 0, 360) / 180;
  const intensity = clamp(cfg.intensity, 0, 1.5);
  const normalized = clamp((effectiveSpeed / 1600) * shutterFactor * intensity, 0, 1);
  const magnitude = Number((normalized * bokehCapPx).toFixed(2));

  const blurX = Number((magnitude * (Math.abs(vx) / speed)).toFixed(2));
  const blurY = Number((magnitude * (Math.abs(vy) / speed)).toFixed(2));

  return {
    blurX,
    blurY,
    magnitude,
    angleDeg,
    speed: Number(speed.toFixed(1)),
    active: magnitude >= 0.15,
    bokehCapPx,
  };
}

function ensureSvgDefsContainer() {
  if (typeof document === "undefined" || !document.body) return null;
  let svg = document.getElementById(DEFS_SVG_ID);
  if (!svg) {
    svg = document.createElementNS(SVG_NS, "svg");
    svg.id = DEFS_SVG_ID;
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.style.position = "fixed";
    svg.style.width = "0";
    svg.style.height = "0";
    svg.style.pointerEvents = "none";
    svg.style.overflow = "hidden";
    const defs = document.createElementNS(SVG_NS, "defs");
    svg.appendChild(defs);
    document.body.appendChild(svg);
    return defs;
  }
  return svg.querySelector("defs");
}

export function createBokehMotionBlur(el, options = DEFAULT_MOTION_BLUR_OPTIONS) {
  const cfg = normalizeMotionBlurOptions(options);
  let lastMetrics = { blurX: 0, blurY: 0, magnitude: 0, angleDeg: 0, speed: 0, active: false, bokehCapPx: 0 };

  let filterId = null;
  let filterNode = null;
  let blurNode = null;
  let pulseRafId = 0;

  const ensureFilter = () => {
    if (cfg.renderMode === "css") return false;
    if (blurNode && filterId) return true;
    const defs = ensureSvgDefsContainer();
    if (!defs || typeof document === "undefined") return false;
    filterId = `audaz-bokeh-mb-${nextFilterSeq}`;
    nextFilterSeq += 1;

    filterNode = document.createElementNS(SVG_NS, "filter");
    filterNode.id = filterId;
    filterNode.setAttribute("x", "-25%");
    filterNode.setAttribute("y", "-25%");
    filterNode.setAttribute("width", "150%");
    filterNode.setAttribute("height", "150%");

    blurNode = document.createElementNS(SVG_NS, "feGaussianBlur");
    blurNode.setAttribute("in", "SourceGraphic");
    blurNode.setAttribute("stdDeviation", "0 0");
    blurNode.setAttribute("edgeMode", "none");

    filterNode.appendChild(blurNode);
    defs.appendChild(filterNode);
    return true;
  };

  const clear = () => {
    if (pulseRafId && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(pulseRafId);
      pulseRafId = 0;
    }
    if (blurNode) blurNode.setAttribute("stdDeviation", "0 0");
    if (el && el.style) {
      if (el.dataset?.audazMotionBlur === "active") {
        el.style.filter = "";
        delete el.dataset.audazMotionBlur;
      }
      el.style.removeProperty("--bokeh-motion-blur-x");
      el.style.removeProperty("--bokeh-motion-blur-y");
      el.style.removeProperty("--bokeh-motion-angle");
      el.style.removeProperty("--bokeh-motion-speed");
    }
    lastMetrics = { ...lastMetrics, blurX: 0, blurY: 0, magnitude: 0, speed: 0, active: false };
  };

  const applyMetrics = (m) => {
    lastMetrics = m;
    if (!el || !el.style) return m;
    if (!m.active) {
      clear();
      return m;
    }

    el.dataset.audazMotionBlur = "active";
    el.style.setProperty("--bokeh-motion-blur-x", `${m.blurX}px`);
    el.style.setProperty("--bokeh-motion-blur-y", `${m.blurY}px`);
    el.style.setProperty("--bokeh-motion-angle", `${m.angleDeg}deg`);
    el.style.setProperty("--bokeh-motion-speed", String(m.speed));

    if (ensureFilter() && blurNode && filterId) {
      blurNode.setAttribute("stdDeviation", `${m.blurX} ${m.blurY}`);
      el.style.filter = `url(#${filterId})`;
    } else {
      el.style.filter = `blur(${Number((m.magnitude * 0.65).toFixed(2))}px)`;
    }
    return m;
  };

  const setVelocity = (vx, vy, reducedMotion = false) =>
    applyMetrics(computeBokehMotionBlur(vx, vy, cfg, reducedMotion));

  const pulse = (dx, dy, durationMs, reducedMotion = false) => {
    if (pulseRafId && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(pulseRafId);
      pulseRafId = 0;
    }
    const safeSec = Math.max(durationMs / 1000, 0.08);
    const peak = computeBokehMotionBlur((dx / safeSec) * 2.1, (dy / safeSec) * 2.1, cfg, reducedMotion);

    if (!peak.active || !el || typeof requestAnimationFrame !== "function") {
      return applyMetrics(peak);
    }

    const startTs = performance.now();
    const totalMs = Math.max(110, Math.min(durationMs, 900));

    const frame = (now) => {
      const p = Math.min(1, Math.max(0, (now - startTs) / totalMs));
      const envelope = Math.sin(Math.PI * Math.pow(p, 0.65));
      if (p >= 1 || envelope < 0.04) {
        clear();
        return;
      }
      applyMetrics({
        ...peak,
        blurX: Number((peak.blurX * envelope).toFixed(2)),
        blurY: Number((peak.blurY * envelope).toFixed(2)),
        magnitude: Number((peak.magnitude * envelope).toFixed(2)),
        speed: Number((peak.speed * envelope).toFixed(1)),
        active: peak.magnitude * envelope >= 0.15,
      });
      pulseRafId = requestAnimationFrame(frame);
    };

    pulseRafId = requestAnimationFrame(frame);
    return peak;
  };

  return {
    setVelocity,
    pulse,
    clear,
    getLastMetrics: () => ({ ...lastMetrics }),
    destroy() {
      clear();
      filterNode?.remove();
      filterNode = null;
      blurNode = null;
      filterId = null;
    },
  };
}
