/**
 * Nostalgia UI — Runtime interactivo v3 (Editorial × Ingeniería Táctil · Cero IA Slop).
 * - Preset inicial Portales (Claro editorial) + las 60 paletas verificadas WCAG AA / APCA.
 * - Refracción física por ley de Snell (createGlass + createSpring) en Fractal + 24 cristales.
 * - 7 modos ópticos diferenciados en Bokeh con foco por cursor en requestAnimationFrame.
 * - Audaz + Bokeh Motion Blur, Nostalgia Tailwind Engine JIT, Pigmento y Serifa.
 * - Cero emojis en el cromo UI: iconos SVG inline de trazo 1.5px.
 */

import {
  FULL_BOKEH_MODES,
  FULL_FRACTAL_GLASSES,
  FULL_PRESETS,
} from "./assets/nostalgia/presets-data.js";
import {
  apcaContrast,
  SERIFA_KITS,
  wcagContrast,
} from "./assets/nostalgia/runtime/engines.js";
import {
  AUDAZ_CREDITS,
  computeBokehMotionBlur,
  initAudaz,
  presenceEnter,
  presenceExit,
  setAudazConfig,
  TACTILE_SPRING,
} from "./assets/nostalgia/audaz/index.js";
import {
  compileClasses,
  initNostalgiaTailwind,
  TAILWIND_CREDITS,
} from "./assets/nostalgia/tailwind/index.js";
import {
  createGlass,
  createSpring,
} from "./assets/nostalgia/fractal/liquid-glass.js";

const STORAGE_KEY = "nostalgia_site_v3";
const FEATURED_IDS = [
  "editorial-clasico",
  "windows-95",
  "macos-x-aqua",
  "beos",
  "mac-system-1",
  "windows-xp",
  "windows-aero",
  "nintendo-wii",
  "nintendo-gamecube",
  "xbox-original",
  "iphone-os-1",
  "nothing-os",
  "opencode-tui",
  "teletext-crt",
  "fl-studio",
  "android-lollipop",
  "spotify",
];

const SUN_SVG = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';
const MOON_SVG = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
const VOL_OFF_SVG = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>';
const VOL_ON_SVG = '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>';

// 1. Iniciar motores propios de Nostalgia UI (cero dependencias externas)
const twHandle = initNostalgiaTailwind(document);
const audazHandle = initAudaz(document);

// 2. Sonido mecánico opcional (Web Audio API, apagado por defecto)
let soundEnabled = false;
let audioCtx = null;

function playTactileClick(freq = 520) {
  if (!soundEnabled || typeof window === "undefined") return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.04);
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.045);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
  } catch {}
}

function hexToRgbTriplet(hex) {
  const clean = String(hex || "#000000").replace("#", "");
  const r = Number.parseInt(clean.slice(0, 2), 16) || 0;
  const g = Number.parseInt(clean.slice(2, 4), 16) || 0;
  const b = Number.parseInt(clean.slice(4, 6), 16) || 0;
  return `${r} ${g} ${b}`;
}

const loadedFonts = new Set();
function ensureGoogleFont(href) {
  if (!href || loadedFonts.has(href) || typeof document === "undefined") return;
  loadedFonts.add(href);
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}

// 3. Estado global reactivo (Portales Claro editorial por defecto)
let state = {
  theme: "editorial-clasico",
  mode: "light",
  fontPreset: "theme-default",
  opacity: 0.94,
  radiusPx: 11,
  mediaRadiusPx: 9,
  fractalGlass: "antirreflejante",
  fractalPage: false,
  bokehMode: "fondo",
  bokehPage: false,
  bokehLowPower: false,
};

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) state = { ...state, ...JSON.parse(raw) };
  } catch {}
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function getPreset(id) {
  return FULL_PRESETS.find((p) => p.id === id) || FULL_PRESETS[0];
}

let syncOpticalPreviews = null;

function applyThemeState(opts = {}) {
  const preset = getPreset(state.theme);
  const fontPreset = state.fontPreset === "theme-default" ? preset : getPreset(state.fontPreset);
  const pal = state.mode === "dark" ? preset.dark : preset.light;
  const root = document.documentElement;

  root.dataset.theme = preset.id;
  root.dataset.mode = state.mode;
  root.dataset.fontPreset = state.fontPreset;
  root.dataset.crt = preset.crtScanlines ? "true" : "false";
  root.dataset.fractal = state.fractalPage ? "on" : "off";
  root.dataset.fractalGlass = state.fractalGlass;
  root.dataset.bokeh = state.bokehPage ? "on" : "off";
  root.dataset.bokehMode = state.bokehMode;
  root.dataset.bokehLowPower = state.bokehLowPower ? "true" : "false";

  const map = {
    "--ink": pal.ink,
    "--ink-rgb": hexToRgbTriplet(pal.ink),
    "--surface": pal.surface,
    "--surface-rgb": hexToRgbTriplet(pal.surface),
    "--surface-2": pal.surface2,
    "--surface-2-rgb": hexToRgbTriplet(pal.surface2),
    "--surface-3": pal.surface3,
    "--surface-3-rgb": hexToRgbTriplet(pal.surface3),
    "--paper": pal.paper,
    "--paper-rgb": hexToRgbTriplet(pal.paper),
    "--paper-dim": pal.paperDim,
    "--paper-dim-rgb": hexToRgbTriplet(pal.paperDim),
    "--muted": pal.muted,
    "--muted-rgb": hexToRgbTriplet(pal.muted),
    "--line": pal.line,
    "--line-rgb": hexToRgbTriplet(pal.line),
    "--line-strong": pal.lineStrong,
    "--line-strong-rgb": hexToRgbTriplet(pal.lineStrong),
    "--signal": pal.signal,
    "--signal-rgb": hexToRgbTriplet(pal.signal),
    "--on-signal": pal.onSignal,
    "--font-display": fontPreset.typography.displayStack,
    "--font-sans": fontPreset.typography.sansStack,
    "--font-mono": fontPreset.typography.monoStack,
    "--ui-opacity": Math.max(0.15, Math.min(1, state.opacity)).toFixed(2),
    "--ui-radius": `${Math.max(0, Math.min(28, state.radiusPx))}px`,
    "--ui-radius-btn": `${Math.max(0, Math.min(24, Math.round(state.radiusPx * 0.78)))}px`,
    "--ui-radius-media": `${Math.max(0, Math.min(28, state.mediaRadiusPx))}px`,
  };
  for (const [k, v] of Object.entries(map)) root.style.setProperty(k, v);

  ensureGoogleFont(preset.typography.googleFontsHref);
  if (fontPreset !== preset) ensureGoogleFont(fontPreset.typography.googleFontsHref);

  const wcag = wcagContrast(pal.paper, pal.surface);
  const apca = apcaContrast(pal.paper, pal.surface);
  const safeMode = state.opacity < 0.36 || wcag < 4.5 || Math.abs(apca) < 60;

  for (const el of document.querySelectorAll("[data-active-preset-name]")) {
    el.textContent = preset.label;
  }
  for (const el of document.querySelectorAll("[data-active-chrome]")) {
    el.textContent = `${preset.label} · ${preset.chrome}`;
  }
  for (const btn of document.querySelectorAll("[data-bind-mode]")) {
    const lbl = btn.querySelector("[data-mode-label]");
    const ico = btn.querySelector("[data-mode-icon]");
    if (lbl) lbl.textContent = state.mode === "dark" ? "Oscuro" : "Claro";
    if (ico) ico.innerHTML = state.mode === "dark" ? MOON_SVG : SUN_SVG;
  }
  for (const el of document.querySelectorAll("[data-contrast-badge]")) {
    el.textContent = safeMode
      ? `Revisar AA ${wcag}:1`
      : `AA ${wcag}:1 · Lc ${Math.abs(apca)}`;
    el.dataset.tone = safeMode ? "error" : "signal";
  }
  for (const card of document.querySelectorAll("[data-era-pick]")) {
    card.setAttribute("aria-pressed", card.dataset.eraPick === preset.id ? "true" : "false");
  }
  for (const item of document.querySelectorAll("[data-cmd-pick]")) {
    item.setAttribute("aria-selected", item.dataset.cmdPick === preset.id ? "true" : "false");
  }

  const hudOp = document.getElementById("hud-opacity");
  if (hudOp) hudOp.value = String(Math.round(state.opacity * 100));
  const hudRad = document.getElementById("hud-radius");
  if (hudRad) hudRad.value = String(state.radiusPx);

  const serifaName = document.getElementById("serifa-active-label");
  if (serifaName) {
    serifaName.textContent =
      state.fontPreset === "theme-default"
        ? `Nativa · ${fontPreset.typography.fontsLabel}`
        : `Cruzada (${fontPreset.label}) · ${fontPreset.typography.fontsLabel}`;
  }

  if (typeof syncOpticalPreviews === "function") syncOpticalPreviews();
  if (!opts.silent) saveState();
}

function selectPreset(id, { useShowcaseMode = true } = {}) {
  const p = getPreset(id);
  state.theme = p.id;
  if (useShowcaseMode) state.mode = p.showcaseMode;
  state.radiusPx = Math.round((p.defaultCornerRadius / 100) * 26);
  state.mediaRadiusPx = Math.round((p.defaultMediaRadius / 100) * 24);
  state.opacity = p.defaultOpacity;
  state.fractalGlass = p.defaultFractalGlass;
  state.bokehMode = p.defaultBokehMode;
  playTactileClick(580);
  applyThemeState();
}

// 4. Selector directo de presets (solo nombres finales)
function mountEraDeck() {
  const host = document.getElementById("era-deck");
  if (!host) return;
  host.innerHTML = "";
  for (const id of FEATURED_IDS) {
    const p = getPreset(id);
    const pal = p.showcaseMode === "dark" ? p.dark : p.light;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "era-card";
    btn.dataset.eraPick = p.id;
    btn.innerHTML = `
      <span class="era-swatch" style="background:${pal.ink};border-color:${pal.lineStrong}">
        <i style="background:${pal.signal}"></i>
      </span>
      <span>${p.label}</span>
    `;
    btn.addEventListener("click", () => selectPreset(p.id));
    host.appendChild(btn);
  }
  const more = document.createElement("button");
  more.type = "button";
  more.className = "era-card";
  more.innerHTML = `<span class="kbd-tag">⌘K</span><span>Ver los 30</span>`;
  more.addEventListener("click", openCmdPalette);
  host.appendChild(more);
}

// 5. Command Palette ⌘K (30 Presets)
let cmdDialog = null;
function mountCmdPalette() {
  cmdDialog = document.getElementById("cmd-palette");
  if (!cmdDialog) {
    cmdDialog = document.createElement("dialog");
    cmdDialog.id = "cmd-palette";
    cmdDialog.className = "cmd-palette";
    cmdDialog.setAttribute("aria-label", "Selector rápido de 30 presets");
    cmdDialog.innerHTML = `
      <div class="cmd-head">
        <span class="kbd-tag">⌘K</span>
        <input id="cmd-search" type="search" placeholder="Filtrar entre los 30 presets (Portales, Ixtapita, Manantiales, Acapulco, Metepec)..." />
        <button id="cmd-close" class="tool-btn" type="button">Esc</button>
      </div>
      <div id="cmd-cats" class="choice-group" style="padding: 0.7rem 1rem 0;"></div>
      <div id="cmd-grid" class="cmd-grid"></div>
    `;
    document.body.appendChild(cmdDialog);
  }

  const searchInput = cmdDialog.querySelector("#cmd-search");
  const catsHost = cmdDialog.querySelector("#cmd-cats");
  const gridHost = cmdDialog.querySelector("#cmd-grid");
  let activeCat = "all";

  const CATS = [
    ["all", "Todos (30)"],
    ["console", "Consolas"],
    ["retro-os", "Retro OS"],
    ["modern-os", "Modern OS"],
    ["mobile-classic", "Móvil"],
    ["streaming", "Streaming"],
    ["studio", "Estudio"],
    ["tui", "TUI / CRT"],
  ];

  const renderGrid = () => {
    const q = (searchInput?.value || "").trim().toLowerCase();
    gridHost.innerHTML = "";
    for (const p of FULL_PRESETS) {
      if (activeCat !== "all" && p.category !== activeCat) continue;
      if (q && !`${p.id} ${p.label} ${p.alias} ${p.inspiration || ""} ${p.chrome}`.toLowerCase().includes(q)) continue;
      const pal = p.showcaseMode === "dark" ? p.dark : p.light;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-preset-item";
      btn.dataset.cmdPick = p.id;
      btn.setAttribute("aria-selected", p.id === state.theme ? "true" : "false");
      btn.innerHTML = `
        <span class="era-swatch" style="background:${pal.ink};border-color:${pal.lineStrong}">
          <i style="background:${pal.signal}"></i>
        </span>
        <span style="min-width:0">
          <strong style="display:block;font-size:0.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${String(p.order).padStart(2, "0")} · ${p.label}</strong>
          <small style="color:var(--muted);font-size:0.7rem">${p.chrome} · ${p.typography.fonts[0]}</small>
        </span>
      `;
      btn.addEventListener("click", () => {
        selectPreset(p.id);
        cmdDialog.close();
      });
      gridHost.appendChild(btn);
    }
  };

  catsHost.innerHTML = "";
  for (const [id, label] of CATS) {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "choice-btn";
    pill.setAttribute("aria-pressed", id === "all" ? "true" : "false");
    pill.textContent = label;
    pill.addEventListener("click", () => {
      activeCat = id;
      for (const b of catsHost.querySelectorAll(".choice-btn")) b.setAttribute("aria-pressed", b === pill ? "true" : "false");
      renderGrid();
    });
    catsHost.appendChild(pill);
  }

  searchInput?.addEventListener("input", renderGrid);
  cmdDialog.querySelector("#cmd-close")?.addEventListener("click", () => cmdDialog.close());
  cmdDialog.addEventListener("click", (e) => {
    if (e.target === cmdDialog) cmdDialog.close();
  });

  renderGrid();
}

function openCmdPalette() {
  if (!cmdDialog) mountCmdPalette();
  cmdDialog.showModal();
  cmdDialog.querySelector("#cmd-search")?.focus();
}

// 6. Controles globales (Header + Barra de estado + ⌘K)
function bindShellControls() {
  for (const btn of document.querySelectorAll("[data-open-cmd]")) {
    btn.addEventListener("click", openCmdPalette);
  }
  for (const btn of document.querySelectorAll("[data-bind-mode]")) {
    btn.addEventListener("click", () => {
      state.mode = state.mode === "dark" ? "light" : "dark";
      playTactileClick(460);
      applyThemeState();
    });
  }
  for (const btn of document.querySelectorAll("[data-random-preset]")) {
    btn.addEventListener("click", () => {
      const others = FULL_PRESETS.filter((p) => p.id !== state.theme);
      const next = others[Math.floor(Math.random() * others.length)];
      selectPreset(next.id);
    });
  }
  for (const btn of document.querySelectorAll("[data-toggle-sound]")) {
    btn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      btn.setAttribute("aria-pressed", soundEnabled ? "true" : "false");
      const lbl = btn.querySelector("[data-sound-label]");
      const ico = btn.querySelector("[data-sound-icon]");
      if (lbl) lbl.textContent = soundEnabled ? "Sonido" : "Silencio";
      if (ico) ico.innerHTML = soundEnabled ? VOL_ON_SVG : VOL_OFF_SVG;
      if (soundEnabled) playTactileClick(680);
    });
  }

  document.getElementById("hud-opacity")?.addEventListener("input", (e) => {
    state.opacity = Number(e.target.value) / 100;
    applyThemeState();
  });
  document.getElementById("hud-radius")?.addEventListener("input", (e) => {
    const px = Number(e.target.value);
    state.radiusPx = px;
    state.mediaRadiusPx = Math.max(0, px - 2);
    applyThemeState();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdDialog?.open) cmdDialog.close();
      else openCmdPalette();
    }
  });
}

// 7. Motores interactivos (rAF-batched + refracción física Snell)
function bindInteractiveMotors() {
  // Cartucho arrastrable en Hero con telemetría en rAF
  const cart = document.getElementById("hero-cartridge");
  const velFill = document.getElementById("vel-meter-fill");
  const velReadout = document.getElementById("vel-readout");
  if (cart) {
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    let dragging = false;
    let pendingMove = null;
    let rafId = 0;

    cart.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = performance.now();
      playTactileClick(420);
    });

    const flushDragTelemetry = () => {
      rafId = 0;
      if (!dragging || !pendingMove) return;
      const { x, y, now } = pendingMove;
      pendingMove = null;
      const dt = Math.max(0.008, (now - lastT) / 1000);
      const vx = (x - lastX) / dt;
      const vy = (y - lastY) / dt;
      lastX = x;
      lastY = y;
      lastT = now;
      const blur = computeBokehMotionBlur(vx, vy, { enabled: true, intensity: 0.85 });
      const pct = Math.min(100, Math.max(12, Math.round((blur.speed / 2400) * 100)));
      if (velFill) velFill.style.width = `${pct}%`;
      if (velReadout) velReadout.textContent = `${Math.round(blur.speed)} px/s · blur ${blur.blurX}×${blur.blurY} px`;
    };

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      pendingMove = { x: e.clientX, y: e.clientY, now: performance.now() };
      if (!rafId) rafId = requestAnimationFrame(flushDragTelemetry);
    });

    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      playTactileClick(620);
      setTimeout(() => {
        if (velFill) velFill.style.width = "14%";
        if (velReadout) velReadout.textContent = "Reposo · 0 px blur";
      }, 420);
    });
  }

  for (const pad of document.querySelectorAll("[data-pad-action]")) {
    pad.addEventListener("click", () => {
      playTactileClick(540);
      const action = pad.dataset.padAction;
      if (action === "random") {
        const others = FULL_PRESETS.filter((p) => p.id !== state.theme);
        selectPreset(others[Math.floor(Math.random() * others.length)].id);
      } else if (action === "toast") {
        spawnAudazToast();
      } else if (action === "modal") {
        document.getElementById("site-demo-modal")?.showModal();
      }
    });
  }

  // Audaz Motion Blur shutter + Toast + Modal
  const audazStatus = document.getElementById("audaz-status");
  if (audazStatus) audazStatus.textContent = `${AUDAZ_CREDITS.engine} · ${audazHandle.count} enlaces activos`;

  let mbEnabled = true;
  let mbIntensity = 0.7;
  const mbBtn = document.getElementById("mb-toggle");
  const mbSlider = document.getElementById("mb-slider");
  const mbText = document.getElementById("mb-readout");
  const syncMb = () => {
    setAudazConfig({ motionBlur: { enabled: mbEnabled, intensity: mbIntensity } });
    const sample = computeBokehMotionBlur(1400, 0, { enabled: mbEnabled, intensity: mbIntensity });
    if (mbBtn) {
      mbBtn.textContent = mbEnabled ? "Bokeh Blur: ON" : "Bokeh Blur: OFF";
      mbBtn.setAttribute("aria-pressed", mbEnabled ? "true" : "false");
    }
    if (mbText) {
      mbText.textContent = mbEnabled
        ? `Bokeh movimiento · blurX ${sample.blurX}px / blurY ${sample.blurY}px (tope ${sample.bokehCapPx}px)`
        : "Motion Blur desactivado (0px)";
    }
  };
  if (mbBtn || mbSlider) {
    syncMb();
    mbBtn?.addEventListener("click", () => { mbEnabled = !mbEnabled; playTactileClick(490); syncMb(); });
    mbSlider?.addEventListener("input", (e) => { mbIntensity = Number(e.target.value) / 100; syncMb(); });
  }

  let toastCount = 0;
  function spawnAudazToast() {
    const slot = document.getElementById("toast-slot");
    if (!slot) return;
    toastCount += 1;
    const item = document.createElement("div");
    item.className = "ns-badge";
    item.dataset.tone = "signal";
    item.textContent = `Notificación #${toastCount} · resorte Audaz`;
    presenceEnter(slot, item, {
      initial: { opacity: 0, y: 10, scale: 0.94 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: TACTILE_SPRING,
    });
    setTimeout(() => presenceExit(item, { exit: { opacity: 0, y: -8, scale: 0.94 }, transition: TACTILE_SPRING }), 2200);
  }
  document.getElementById("toast-trigger")?.addEventListener("click", () => { playTactileClick(600); spawnAudazToast(); });

  const modal = document.getElementById("site-demo-modal");
  document.getElementById("open-demo-modal")?.addEventListener("click", () => { playTactileClick(510); modal?.showModal(); });
  document.getElementById("close-demo-modal")?.addEventListener("click", () => modal?.close());

  // 02. FRACTAL: Motor óptico físico por ley de Snell (createGlass + createSpring) + 24 cristales
  const glassHost = document.getElementById("fractal-pills");
  const fractalCanvas = document.getElementById("fractal-canvas");
  const fractalLayer = document.getElementById("fractal-refracted-layer");
  const lens = document.getElementById("fractal-lens");
  const glassTitle = document.getElementById("fractal-title");
  const glassMeta = document.getElementById("fractal-meta");
  const fractalPageBtn = document.getElementById("fractal-page-toggle");

  let glassCtrl = null;
  let lensRatio = 0.22;
  const syncLensRect = () => {
    if (!fractalCanvas || !glassCtrl) return;
    const W = fractalCanvas.offsetWidth || 560;
    const H = fractalCanvas.offsetHeight || 232;
    const lw = Math.round(W * 0.56);
    const lh = Math.max(80, H - 44);
    const lx = Math.round(lensRatio * W);
    const rad = Math.min(Math.max(4, state.radiusPx), Math.floor(lh / 2));
    glassCtrl.update({ x: lx, y: 22, width: lw, height: lh, radius: rad });
    if (lens) lens.style.setProperty("--lens-left", `${(lensRatio * 100).toFixed(2)}%`);
  };

  const lensSpring = createSpring(
    0.22,
    (v) => {
      lensRatio = v;
      syncLensRect();
    },
    { stiffness: 360, damping: 32 },
  );

  if (fractalLayer && fractalCanvas) {
    glassCtrl = createGlass(fractalLayer, {
      x: 120,
      y: 22,
      width: 310,
      height: 188,
      radius: 14,
      refraction: 24,
      bezel: 0.48,
      curvature: 4,
      ior: 1.52,
      chroma: 0.16,
      specular: 0.55,
      blur: 1.5,
    });
    const ro = new ResizeObserver(syncLensRect);
    ro.observe(fractalCanvas);
    window.addEventListener("pagehide", () => {
      ro.disconnect();
      glassCtrl?.destroy();
    });
  }

  function applyFractalGlassVisual(g) {
    if (!lens || !g) return;
    lens.dataset.glass = g.id;
    const chromaPx = Math.max(0.6, Number((g.chromaEdge * 7).toFixed(1)));
    lens.style.setProperty("--lens-chroma", `${chromaPx}px`);
    if (glassTitle) glassTitle.textContent = g.label;
    if (glassMeta) {
      glassMeta.textContent = `IOR ${g.ior} · refract ${g.refractionPx}px · blur ${g.blurPx}px · chroma ${g.chromaEdge}`;
    }
    if (glassCtrl) {
      glassCtrl.update({
        ior: g.ior,
        refraction: Math.min(38, Math.max(10, g.refractionPx)),
        chroma: Math.min(0.32, g.chromaEdge),
        blur: Number(Math.min(5, g.blurPx * 0.16).toFixed(1)),
        specular: Math.min(0.95, Math.max(0.15, g.specular)),
        bezel: g.pattern === "beveled" || g.pattern === "fluted" ? 0.65 : 0.45,
        curvature: g.pattern === "crackle" || g.pattern === "hammered" ? 5.5 : 4,
      });
      syncLensRect();
    }
  }

  if (glassHost && lens) {
    glassHost.innerHTML = "";
    for (const g of FULL_FRACTAL_GLASSES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.dataset.fractalPick = g.id;
      btn.textContent = g.label;
      btn.setAttribute("aria-pressed", g.id === state.fractalGlass ? "true" : "false");
      btn.addEventListener("click", () => {
        state.fractalGlass = g.id;
        playTactileClick(640);
        applyThemeState();
      });
      glassHost.appendChild(btn);
    }

    fractalCanvas?.addEventListener("pointermove", (e) => {
      const rect = fractalCanvas.getBoundingClientRect();
      const targetRatio = Math.max(0.03, Math.min(0.41, (e.clientX - rect.left) / rect.width - 0.28));
      lensSpring.set(targetRatio);
    });

    fractalPageBtn?.addEventListener("click", () => {
      state.fractalPage = !state.fractalPage;
      playTactileClick(560);
      applyThemeState();
    });
  }

  // 03. BOKEH: 7 modos ópticos + foco en rAF
  const bokehHost = document.getElementById("bokeh-pills");
  const bokehView = document.getElementById("bokeh-viewport");
  const bokehHud = document.getElementById("bokeh-hud");
  const lowPowerBtn = document.getElementById("bokeh-lowpower");
  const bokehPageBtn = document.getElementById("bokeh-page-toggle");
  const bokehMotionStd = document.getElementById("bokeh-motion-std");

  const syncBokehVisual = (m) => {
    if (!bokehView || !m) return;
    const r = state.bokehLowPower ? Math.min(m.radiusPx, m.lowPowerCap) : m.radiusPx;
    bokehView.dataset.bokehPreview = m.id;
    bokehView.style.setProperty("--orb-blur", `${r}px`);
    document.documentElement.style.setProperty("--bokeh-radius", `${r}px`);
    bokehMotionStd?.setAttribute("stdDeviation", `${Math.max(4, Math.round(r * 1.25))} 0.5`);
    if (bokehHud) {
      const hint = m.id === "selectivo" || m.id === "radial" ? " · mueve el cursor" : "";
      bokehHud.textContent = `${m.label} · f/${m.aperture} · ${r}px${state.bokehLowPower ? " (bajo consumo)" : ""}${hint}`;
    }
  };

  if (bokehHost && bokehView) {
    bokehHost.innerHTML = "";
    for (const m of FULL_BOKEH_MODES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.dataset.bokehPick = m.id;
      btn.textContent = m.label;
      btn.setAttribute("aria-pressed", m.id === state.bokehMode ? "true" : "false");
      btn.addEventListener("click", () => {
        state.bokehMode = m.id;
        playTactileClick(500);
        applyThemeState();
      });
      bokehHost.appendChild(btn);
    }

    let bokehRaf = 0;
    let pendingFocal = null;
    bokehView.addEventListener("pointermove", (e) => {
      pendingFocal = { x: e.clientX, y: e.clientY };
      if (!bokehRaf) {
        bokehRaf = requestAnimationFrame(() => {
          bokehRaf = 0;
          if (!pendingFocal) return;
          const rect = bokehView.getBoundingClientRect();
          const fx = `${Math.max(10, Math.min(90, ((pendingFocal.x - rect.left) / rect.width) * 100)).toFixed(1)}%`;
          const fy = `${Math.max(12, Math.min(88, ((pendingFocal.y - rect.top) / rect.height) * 100)).toFixed(1)}%`;
          bokehView.style.setProperty("--fx", fx);
          bokehView.style.setProperty("--fy", fy);
        });
      }
    });

    let pageBokehRaf = 0;
    let pendingPagePos = null;
    window.addEventListener("pointermove", (e) => {
      if (!state.bokehPage) return;
      pendingPagePos = { x: e.clientX, y: e.clientY };
      if (!pageBokehRaf) {
        pageBokehRaf = requestAnimationFrame(() => {
          pageBokehRaf = 0;
          if (!pendingPagePos) return;
          document.documentElement.style.setProperty("--bokeh-focal-x", `${((pendingPagePos.x / Math.max(1, window.innerWidth)) * 100).toFixed(1)}%`);
          document.documentElement.style.setProperty("--bokeh-focal-y", `${((pendingPagePos.y / Math.max(1, window.innerHeight)) * 100).toFixed(1)}%`);
        });
      }
    });

    lowPowerBtn?.addEventListener("click", () => {
      state.bokehLowPower = !state.bokehLowPower;
      playTactileClick(470);
      applyThemeState();
    });

    bokehPageBtn?.addEventListener("click", () => {
      state.bokehPage = !state.bokehPage;
      playTactileClick(520);
      applyThemeState();
    });
  }

  syncOpticalPreviews = () => {
    const activeGlass = FULL_FRACTAL_GLASSES.find((g) => g.id === state.fractalGlass) || FULL_FRACTAL_GLASSES[0];
    applyFractalGlassVisual(activeGlass);
    if (glassHost) {
      for (const b of glassHost.querySelectorAll("[data-fractal-pick]")) {
        b.setAttribute("aria-pressed", b.dataset.fractalPick === activeGlass.id ? "true" : "false");
      }
    }
    if (fractalPageBtn) {
      fractalPageBtn.textContent = `Aplicar a la página: ${state.fractalPage ? "ON" : "OFF"}`;
      fractalPageBtn.setAttribute("aria-pressed", state.fractalPage ? "true" : "false");
    }

    const activeBokeh = FULL_BOKEH_MODES.find((b) => b.id === state.bokehMode) || FULL_BOKEH_MODES[0];
    syncBokehVisual(activeBokeh);
    if (bokehHost) {
      for (const b of bokehHost.querySelectorAll("[data-bokeh-pick]")) {
        b.setAttribute("aria-pressed", b.dataset.bokehPick === activeBokeh.id ? "true" : "false");
      }
    }
    if (lowPowerBtn) lowPowerBtn.setAttribute("aria-pressed", state.bokehLowPower ? "true" : "false");
    if (bokehPageBtn) {
      bokehPageBtn.textContent = `Aplicar a la página: ${state.bokehPage ? "ON" : "OFF"}`;
      bokehPageBtn.setAttribute("aria-pressed", state.bokehPage ? "true" : "false");
    }
  };
  syncOpticalPreviews();

  // 04. Nostalgia Tailwind Engine JIT en vivo
  const twInput = document.getElementById("tw-input");
  const twStage = document.getElementById("tw-stage");
  const twCss = document.getElementById("tw-css");
  const twCount = document.getElementById("tw-count");
  const updateTw = () => {
    if (!twInput || !twStage || !twCss) return;
    const raw = twInput.value.trim();
    twStage.className = raw;
    const tokens = raw.split(/\s+/).filter(Boolean);
    twHandle.addClasses(tokens);
    twCss.textContent = compileClasses(tokens) || "/* Escribe clases de utilidad */";
    if (twCount) twCount.textContent = `${TAILWIND_CREDITS.engine} · ${twHandle.getStats().compiledRules} reglas JIT`;
  };
  for (const chip of document.querySelectorAll("[data-tw-toggle]")) {
    chip.addEventListener("click", () => {
      if (!twInput) return;
      const cls = chip.dataset.twToggle;
      const list = new Set(twInput.value.trim().split(/\s+/).filter(Boolean));
      if (list.has(cls)) list.delete(cls);
      else list.add(cls);
      twInput.value = [...list].join(" ");
      playTactileClick(560);
      updateTw();
    });
  }
  twInput?.addEventListener("input", updateTw);
  updateTw();

  // 05. Pigmento contraste dual y rampa de 12 pasos
  const fgEl = document.getElementById("pigmento-fg");
  const bgEl = document.getElementById("pigmento-bg");
  const pigBadge = document.getElementById("pigmento-badge");
  const pigRamp = document.getElementById("pigmento-ramp");
  const pigPreview = document.getElementById("pigmento-preview");
  const updatePigmento = () => {
    if (!fgEl || !bgEl) return;
    const fg = fgEl.value;
    const bg = bgEl.value;
    const wcag = wcagContrast(fg, bg);
    const apca = apcaContrast(fg, bg);
    if (pigBadge) {
      pigBadge.textContent = `WCAG ${wcag}:1 (${wcag >= 4.5 ? "AA" : "BAJO"}) · APCA Lc ${Math.abs(apca)}`;
      pigBadge.dataset.tone = wcag >= 4.5 && Math.abs(apca) >= 60 ? "signal" : "error";
    }
    if (pigPreview) {
      pigPreview.style.color = fg;
      pigPreview.style.background = bg;
    }
    if (pigRamp) {
      pigRamp.innerHTML = "";
      for (let i = 0; i < 12; i += 1) {
        const s = document.createElement("span");
        const pct = Math.round((i / 11) * 100);
        s.style.background = `color-mix(in oklab, ${fg} ${pct}%, ${bg})`;
        pigRamp.appendChild(s);
      }
    }
  };
  fgEl?.addEventListener("input", updatePigmento);
  bgEl?.addEventListener("input", updatePigmento);
  updatePigmento();

  // 06. Serifa: selector tipográfico cruzado + 3 kits
  let fontIdx = 0;
  document.getElementById("serifa-next")?.addEventListener("click", () => {
    fontIdx = (fontIdx + 1) % FULL_PRESETS.length;
    state.fontPreset = FULL_PRESETS[fontIdx].id;
    playTactileClick(590);
    applyThemeState();
  });
  document.getElementById("serifa-prev")?.addEventListener("click", () => {
    fontIdx = (fontIdx - 1 + FULL_PRESETS.length) % FULL_PRESETS.length;
    state.fontPreset = FULL_PRESETS[fontIdx].id;
    playTactileClick(530);
    applyThemeState();
  });
  document.getElementById("serifa-reset")?.addEventListener("click", () => {
    state.fontPreset = "theme-default";
    playTactileClick(460);
    applyThemeState();
  });
  const kitsHost = document.getElementById("serifa-kits");
  if (kitsHost) {
    kitsHost.innerHTML = "";
    for (const k of SERIFA_KITS) {
      const a = document.createElement("a");
      a.className = "choice-btn";
      a.href = k.search;
      a.target = "_blank";
      a.rel = "noreferrer noopener";
      a.textContent = `${k.name}: ${k.fonts.join(" · ")}`;
      kitsHost.appendChild(a);
    }
  }
}

// 8. Galería de Componentes y Catálogo Docs
function bindComponentsAndDocs() {
  const showcase = document.getElementById("components-showcase");
  for (const btn of document.querySelectorAll("[data-state-switch]")) {
    btn.addEventListener("click", () => {
      const st = btn.dataset.stateSwitch;
      if (showcase) showcase.dataset.previewState = st;
      playTactileClick(520);
      for (const b of document.querySelectorAll("[data-state-switch]")) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      }
    });
  }

  const drawer = document.getElementById("demo-drawer");
  document.getElementById("open-demo-drawer")?.addEventListener("click", () => drawer?.setAttribute("data-open", "true"));
  document.getElementById("close-demo-drawer")?.addEventListener("click", () => drawer?.setAttribute("data-open", "false"));

  for (const tab of document.querySelectorAll("[data-code-tab]")) {
    tab.addEventListener("click", () => {
      const box = tab.closest("[data-code-group]");
      if (!box) return;
      const target = tab.dataset.codeTab;
      playTactileClick(480);
      for (const t of box.querySelectorAll("[data-code-tab]")) t.setAttribute("aria-selected", t === tab ? "true" : "false");
      for (const p of box.querySelectorAll("[data-code-pane]")) p.hidden = p.dataset.codePane !== target;
    });
  }

  const grid = document.getElementById("docs-preset-grid");
  const filter = document.getElementById("docs-preset-filter");
  if (grid) {
    const draw = (q = "") => {
      const clean = q.trim().toLowerCase();
      grid.innerHTML = "";
      for (const p of FULL_PRESETS) {
        if (clean && !`${p.id} ${p.label} ${p.alias} ${p.inspiration || ""} ${p.chrome}`.toLowerCase().includes(clean)) continue;
        const pal = p.showcaseMode === "dark" ? p.dark : p.light;
        const card = document.createElement("button");
        card.type = "button";
        card.className = "cmd-preset-item";
        card.dataset.cmdPick = p.id;
        card.setAttribute("aria-selected", p.id === state.theme ? "true" : "false");
        card.style.cssText = `background:${pal.surface};color:${pal.paper};border-color:${pal.lineStrong};padding:0.75rem;align-items:flex-start;flex-direction:column;gap:0.42rem;`;
        card.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:0.4rem">
            <span style="font-family:var(--font-mono);font-size:0.7rem;color:${pal.muted}">#${String(p.order).padStart(2, "0")} · ${p.showcaseMode}</span>
            <span style="width:12px;height:12px;border-radius:999px;background:${pal.signal};display:inline-block"></span>
          </div>
          <strong style="font-size:0.9rem;line-height:1.2">${p.label}</strong>
          <small style="font-size:0.72rem;color:${pal.muted}">${p.chrome} · ${p.typography.fonts[0]}</small>
        `;
        card.addEventListener("click", () => selectPreset(p.id));
        grid.appendChild(card);
      }
    };
    draw();
    filter?.addEventListener("input", (e) => draw(e.target.value));
  }

  for (const btn of document.querySelectorAll("[data-copy-text]")) {
    btn.addEventListener("click", async () => {
      const txt = btn.dataset.copyText || "";
      try {
        await navigator.clipboard.writeText(txt);
        const prev = btn.textContent;
        btn.textContent = "Copiado";
        playTactileClick(740);
        setTimeout(() => { btn.textContent = prev; }, 1400);
      } catch {}
    });
  }
}

// Arranque
loadSavedState();
mountEraDeck();
mountCmdPalette();
bindShellControls();
bindInteractiveMotors();
bindComponentsAndDocs();
applyThemeState({ silent: true });
