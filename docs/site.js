/**
 * Nostalgia UI — Runtime interactivo v2 (Astro + Angular + Bootstrap · Táctil y Dinámico).
 * Aplica en vivo las 60 paletas reales (30 presets × Claro/Oscuro), Google Fonts bajo demanda,
 * controles globales, clic táctil opcional (Web Audio API), paleta ⌘K,
 * Nostalgia Tailwind Engine JIT y Audaz + Bokeh Motion Blur.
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

const STORAGE_KEY = "nostalgia_site_v2";
const FEATURED_IDS = [
  "nintendo-gamecube",
  "nintendo-wii",
  "xbox-original",
  "windows-95",
  "macos-x-aqua",
  "beos",
  "webos",
  "nothing-os",
  "ios-27",
  "teletext-crt",
  "fl-studio",
  "opencode-tui",
  "framer",
  "editorial-clasico",
];

// 1. Iniciar motores propios de Nostalgia UI (cero dependencias externas)
const twHandle = initNostalgiaTailwind(document);
const audazHandle = initAudaz(document);

// 2. Sonido táctil opcional (Web Audio API, apagado por defecto)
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
    gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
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

// 3. Estado global reactivo con las 60 paletas reales
let state = {
  theme: "nintendo-gamecube",
  mode: "dark",
  fontPreset: "theme-default",
  opacity: 0.9,
  radiusPx: 14,
  mediaRadiusPx: 12,
  fractalGlass: "extra-claro",
  bokehMode: "movimiento",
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
  return FULL_PRESETS.find((p) => p.id === id) || FULL_PRESETS[2];
}

function applyThemeState(opts = {}) {
  const preset = getPreset(state.theme);
  const fontPreset = state.fontPreset === "theme-default" ? preset : getPreset(state.fontPreset);
  const pal = state.mode === "dark" ? preset.dark : preset.light;
  const root = document.documentElement;

  root.dataset.theme = preset.id;
  root.dataset.mode = state.mode;
  root.dataset.fontPreset = state.fontPreset;
  root.dataset.crt = preset.crtScanlines ? "true" : "false";
  root.dataset.fractalGlass = state.fractalGlass;
  root.dataset.bokehMode = state.bokehMode;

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

  // Sincronizar UI visible
  for (const el of document.querySelectorAll("[data-active-preset-name]")) {
    el.textContent = preset.label;
  }
  for (const el of document.querySelectorAll("[data-active-chrome]")) {
    el.textContent = `${preset.alias} · ${preset.chrome}`;
  }
  for (const el of document.querySelectorAll("[data-bind-mode]")) {
    el.textContent = state.mode === "dark" ? "🌙 Oscuro" : "☀️ Claro";
  }
  for (const el of document.querySelectorAll("[data-contrast-badge]")) {
    el.textContent = safeMode
      ? `⚠ AA ${wcag}:1`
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
        : `Cruzada · ${fontPreset.typography.fontsLabel}`;
  }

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

// 4. Era Deck (Hero visual tactile cards)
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
      <span>${p.label.replace(/\s*\([^)]*\)$/, "")}</span>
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

// 5. Command Palette ⌘K (30 Presets con filtro y categoría)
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
        <input id="cmd-search" type="search" placeholder="Busca entre los 30 presets (Wii, GameCube, Win95, BeOS, CRT, Nothing)..." />
        <button id="cmd-close" class="icon-pill" type="button">Esc</button>
      </div>
      <div id="cmd-cats" class="pill-scroll" style="padding: 0.65rem 1rem 0;"></div>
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
    ["mobile-classic", "Mobile"],
    ["streaming", "Streaming"],
    ["studio", "Studio"],
    ["tui", "TUI / CRT"],
  ];

  const renderGrid = () => {
    const q = (searchInput?.value || "").trim().toLowerCase();
    gridHost.innerHTML = "";
    for (const p of FULL_PRESETS) {
      if (activeCat !== "all" && p.category !== activeCat) continue;
      if (q && !`${p.id} ${p.label} ${p.alias} ${p.replacedLegacy || ""}`.toLowerCase().includes(q)) continue;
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
          <strong style="display:block;font-size:0.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${String(p.order).padStart(2, "0")} · ${p.label}</strong>
          <small style="color:var(--muted);font-size:0.7rem">${p.replacedLegacy ? `Reemplaza ${p.replacedLegacy}` : p.typography.fonts[0]}</small>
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
    pill.className = "mini-pill";
    pill.setAttribute("aria-pressed", id === "all" ? "true" : "false");
    pill.textContent = label;
    pill.addEventListener("click", () => {
      activeCat = id;
      for (const b of catsHost.querySelectorAll(".mini-pill")) b.setAttribute("aria-pressed", b === pill ? "true" : "false");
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

// 6. Controles globales (Header + HUD Dock + Keyboard ⌘K)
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
      btn.textContent = soundEnabled ? "🔊 Audio" : "🔇 Audio";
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

// 7. Juguetes interactivos de la Landing (Hero + Bento 6 Tiles)
function bindInteractiveToys() {
  // Hero velocity tracker on draggable cartridge (Bokeh Motion Blur telemetry)
  const cart = document.getElementById("hero-cartridge");
  const velFill = document.getElementById("vel-meter-fill");
  const velReadout = document.getElementById("vel-readout");
  if (cart) {
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    let dragging = false;
    cart.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = performance.now();
      playTactileClick(440);
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const now = performance.now();
      const dt = Math.max(8, now - lastT) / 1000;
      const vx = (e.clientX - lastX) / dt;
      const vy = (e.clientY - lastY) / dt;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = now;
      const speed = Math.min(2400, Math.round(Math.hypot(vx, vy)));
      const blur = computeBokehMotionBlur(vx, vy, { enabled: true, intensity: 0.75 });
      if (velFill) velFill.style.width = `${Math.max(12, Math.min(100, (speed / 1800) * 100))}%`;
      if (velReadout) velReadout.textContent = `${speed} px/s · blur(${blur.blurX}px, ${blur.blurY}px)`;
    });
    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      playTactileClick(620);
      setTimeout(() => {
        if (velFill) velFill.style.width = "16%";
        if (velReadout) velReadout.textContent = "Arrastra el disco · Bokeh movimiento listo";
      }, 450);
    });
  }

  // Hero tactile hardware pads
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

  // Audaz Motion Blur shutter slider + Toast + Modal
  const audazStatus = document.getElementById("audaz-status");
  if (audazStatus) audazStatus.textContent = `${AUDAZ_CREDITS.engine} · ${audazHandle.count} bindings`;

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
        ? `Bokeh movimiento · blurX ${sample.blurX}px / blurY ${sample.blurY}px (cap ${sample.bokehCapPx}px)`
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
    item.textContent = `Audaz #${toastCount} · spring + Bokeh`;
    presenceEnter(slot, item, {
      initial: { opacity: 0, y: 10, scale: 0.92 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: TACTILE_SPRING,
    });
    setTimeout(() => presenceExit(item, { exit: { opacity: 0, y: -8, scale: 0.92 }, transition: TACTILE_SPRING }), 2200);
  }
  document.getElementById("toast-trigger")?.addEventListener("click", () => { playTactileClick(600); spawnAudazToast(); });

  const modal = document.getElementById("site-demo-modal");
  document.getElementById("open-demo-modal")?.addEventListener("click", () => { playTactileClick(510); modal?.showModal(); });
  document.getElementById("close-demo-modal")?.addEventListener("click", () => modal?.close());

  // Fractal 24-Glass interactive pills + live lens
  const glassHost = document.getElementById("fractal-pills");
  const lens = document.getElementById("fractal-lens");
  const glassMeta = document.getElementById("fractal-meta");
  if (glassHost && lens) {
    glassHost.innerHTML = "";
    for (const g of FULL_FRACTAL_GLASSES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-pill";
      btn.textContent = g.label;
      btn.setAttribute("aria-pressed", g.id === state.fractalGlass ? "true" : "false");
      btn.addEventListener("click", () => {
        state.fractalGlass = g.id;
        playTactileClick(640);
        lens.dataset.pattern = g.pattern;
        lens.style.setProperty("--lens-blur", `${g.blurPx}px`);
        lens.style.setProperty("--lens-chroma", `${Math.max(1, Math.round(g.chromaEdge * 12))}px`);
        if (glassMeta) glassMeta.textContent = `${g.label} · IOR ${g.ior} · blur ${g.blurPx}px · chroma ${g.chromaEdge}`;
        for (const b of glassHost.querySelectorAll(".mini-pill")) b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        applyThemeState();
      });
      glassHost.appendChild(btn);
    }
  }

  // Bokeh 7-Mode interactive optical viewport
  const bokehHost = document.getElementById("bokeh-pills");
  const bokehView = document.getElementById("bokeh-viewport");
  const bokehHud = document.getElementById("bokeh-hud");
  const lowPowerBtn = document.getElementById("bokeh-lowpower");
  if (bokehHost && bokehView) {
    const syncBokeh = (m) => {
      const r = state.bokehLowPower ? Math.min(m.radiusPx, m.lowPowerCap) : m.radiusPx;
      bokehView.dataset.bokehPreview = m.id;
      bokehView.style.setProperty("--orb-blur", `${r}px`);
      if (bokehHud) bokehHud.textContent = `${m.label} · f/${m.aperture} · ${r}px${state.bokehLowPower ? " (lowPower)" : ""}`;
    };
    bokehHost.innerHTML = "";
    for (const m of FULL_BOKEH_MODES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-pill";
      btn.textContent = m.label;
      btn.setAttribute("aria-pressed", m.id === state.bokehMode ? "true" : "false");
      btn.addEventListener("click", () => {
        state.bokehMode = m.id;
        playTactileClick(500);
        syncBokeh(m);
        for (const b of bokehHost.querySelectorAll(".mini-pill")) b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        applyThemeState();
      });
      bokehHost.appendChild(btn);
    }
    lowPowerBtn?.addEventListener("click", () => {
      state.bokehLowPower = !state.bokehLowPower;
      lowPowerBtn.setAttribute("aria-pressed", state.bokehLowPower ? "true" : "false");
      syncBokeh(FULL_BOKEH_MODES.find((b) => b.id === state.bokehMode) || FULL_BOKEH_MODES[0]);
    });
    syncBokeh(FULL_BOKEH_MODES[0]);
  }

  // Pigmento live contrast + 12-step visual ramp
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
      pigBadge.textContent = `WCAG ${wcag}:1 (${wcag >= 4.5 ? "AA ✓" : "BAJO"}) · APCA Lc ${Math.abs(apca)}`;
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

  // Nostalgia Tailwind Engine live interactive sandbox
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
    twCss.textContent = compileClasses(tokens) || "/* Escribe clases Tailwind */";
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

  // Serifa cross-font interactive stepper + 3 kits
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
      a.className = "mini-pill";
      a.href = k.search;
      a.target = "_blank";
      a.rel = "noreferrer noopener";
      a.style.textDecoration = "none";
      a.textContent = `${k.name}: ${k.fonts.join(" · ")}`;
      kitsHost.appendChild(a);
    }
  }
}

// 8. Galería de Componentes (`components.html`) + Catálogo visual de 30 presets (`docs.html`)
function bindComponentsAndDocs() {
  // 8-state switcher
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

  // Drawer en components.html
  const drawer = document.getElementById("demo-drawer");
  document.getElementById("open-demo-drawer")?.addEventListener("click", () => drawer?.setAttribute("data-open", "true"));
  document.getElementById("close-demo-drawer")?.addEventListener("click", () => drawer?.setAttribute("data-open", "false"));

  // Tabs React / Vanilla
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

  // Visual 30-preset card grid en docs.html
  const grid = document.getElementById("docs-preset-grid");
  const filter = document.getElementById("docs-preset-filter");
  if (grid) {
    const draw = (q = "") => {
      const clean = q.trim().toLowerCase();
      grid.innerHTML = "";
      for (const p of FULL_PRESETS) {
        if (clean && !`${p.id} ${p.label} ${p.alias} ${p.replacedLegacy || ""}`.toLowerCase().includes(clean)) continue;
        const pal = p.showcaseMode === "dark" ? p.dark : p.light;
        const card = document.createElement("button");
        card.type = "button";
        card.className = "cmd-preset-item";
        card.dataset.cmdPick = p.id;
        card.setAttribute("aria-selected", p.id === state.theme ? "true" : "false");
        card.style.cssText = `background:${pal.surface};color:${pal.paper};border-color:${pal.lineStrong};padding:0.75rem;align-items:flex-start;flex-direction:column;gap:0.45rem;`;
        card.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:0.4rem">
            <span style="font-family:var(--font-mono);font-size:0.7rem;color:${pal.muted}">#${String(p.order).padStart(2, "0")} · ${p.showcaseMode}</span>
            <span style="width:14px;height:14px;border-radius:999px;background:${pal.signal};display:inline-block"></span>
          </div>
          <strong style="font-size:0.86rem;line-height:1.2">${p.label}</strong>
          <small style="font-size:0.72rem;color:${pal.muted}">${p.replacedLegacy ? `↺ ${p.replacedLegacy}` : p.typography.fonts[0]}</small>
        `;
        card.addEventListener("click", () => selectPreset(p.id));
        grid.appendChild(card);
      }
    };
    draw();
    filter?.addEventListener("input", (e) => draw(e.target.value));
  }

  // Copy buttons
  for (const btn of document.querySelectorAll("[data-copy-text]")) {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copyText || "");
      } catch {}
      playTactileClick(680);
      const prev = btn.textContent;
      btn.textContent = "✓ Copiado";
      setTimeout(() => { btn.textContent = prev; }, 1400);
    });
  }
}

loadSavedState();
mountEraDeck();
mountCmdPalette();
bindShellControls();
bindInteractiveToys();
bindComponentsAndDocs();
applyThemeState({ silent: true });
