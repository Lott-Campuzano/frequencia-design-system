/**
 * Nostalgia UI — Runtime compartido del sitio oficial (Landing, Componentes y Documentación).
 * Impulsado 100% por los propios motores integrados de Nostalgia UI:
 * - Nostalgia Tailwind Engine JIT (`./assets/nostalgia/tailwind/index.js`, basado en Tailwind CSS MIT)
 * - Motor de animaciones Audaz + Bokeh Motion Blur (`./assets/nostalgia/audaz/index.js`, basado en Framer Motion MIT)
 * - Runtime de 30 presets, Fractal (24), Bokeh (7), Pigmento (WCAG AA + APCA) y Serifa (`./assets/nostalgia/runtime/engines.js`)
 */

import {
  apcaContrast,
  BOKEH_MODES,
  createNostalgiaRuntime,
  FRACTAL_GLASS_TYPES,
  PRESET_CATALOG,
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

// 1. Inicializar Nostalgia Tailwind JIT + Motor Audaz + Runtime Nostalgia
const twHandle = initNostalgiaTailwind(document);
const audazHandle = initAudaz(document);
const rt = createNostalgiaRuntime(document.documentElement);

const FEATURED_PRESET_IDS = [
  "editorial-clasico",
  "nintendo-wii",
  "nintendo-gamecube",
  "xbox-original",
  "nothing-os",
  "ios-27",
  "macos-x-aqua",
  "windows-95",
  "beos",
  "webos",
  "teletext-crt",
  "opencode-tui",
  "framer",
];

function syncAllControls(res) {
  const st = rt.getState();

  const globalBadge = document.getElementById("global-contrast-badge");
  if (globalBadge) {
    globalBadge.textContent = `WCAG ${res.wcag}:1 · APCA Lc ${Math.abs(res.apca)}`;
    globalBadge.dataset.tone = res.safeMode ? "error" : "signal";
  }

  const safetyMsg = document.getElementById("global-safety-msg");
  if (safetyMsg) {
    safetyMsg.textContent = res.safeMode
      ? "Modo Seguridad Pigmento activo: opacidad extrema detectada; refuerza contraste o sube opacidad."
      : `Contraste AA y APCA estable (${st.theme} · ${st.mode}).`;
  }

  const presetSelects = document.querySelectorAll("[data-bind-preset]");
  for (const sel of presetSelects) sel.value = st.theme;

  const fontSelects = document.querySelectorAll("[data-bind-font]");
  for (const sel of fontSelects) sel.value = st.fontPreset;

  const modeBtns = document.querySelectorAll("[data-bind-mode]");
  for (const btn of modeBtns) {
    btn.textContent = st.mode === "dark" ? "Modo: Oscuro" : "Modo: Claro";
  }

  const chips = document.querySelectorAll("[data-preset-chip]");
  for (const chip of chips) {
    chip.setAttribute("aria-pressed", chip.dataset.presetChip === st.theme ? "true" : "false");
  }

  const opOut = document.getElementById("opacity-val");
  if (opOut) opOut.textContent = `${Math.round(st.opacity * 100)}%`;
  const radOut = document.getElementById("radius-val");
  if (radOut) radOut.textContent = `${st.radiusPx}px`;
  const mRadOut = document.getElementById("media-radius-val");
  if (mRadOut) mRadOut.textContent = `${st.mediaRadiusPx}px`;
}

// 2. Poblar selectores de 30 presets, Serifa, Fractal (24) y Bokeh (7)
function populateSelects() {
  const presetSelects = document.querySelectorAll("[data-bind-preset]");
  for (const sel of presetSelects) {
    sel.innerHTML = "";
    PRESET_CATALOG.forEach((p, idx) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = `${String(idx + 1).padStart(2, "0")}. ${p.label}`;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", () => {
      const chosen = PRESET_CATALOG.find((p) => p.id === sel.value);
      syncAllControls(rt.update({ theme: sel.value, mode: chosen?.mode ?? rt.getState().mode }));
    });
  }

  const fontSelects = document.querySelectorAll("[data-bind-font]");
  for (const sel of fontSelects) {
    sel.innerHTML = '<option value="theme-default">Tipografía nativa del tema</option>';
    PRESET_CATALOG.forEach((p, idx) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = `${String(idx + 1).padStart(2, "0")}. ${p.label}`;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", () => {
      syncAllControls(rt.update({ fontPreset: sel.value }));
    });
  }

  const glassSel = document.getElementById("fractal-glass-select");
  if (glassSel) {
    glassSel.innerHTML = "";
    FRACTAL_GLASS_TYPES.forEach((g, idx) => {
      const opt = document.createElement("option");
      opt.value = g;
      opt.textContent = `${String(idx + 1).padStart(2, "0")}. ${g}`;
      glassSel.appendChild(opt);
    });
    glassSel.addEventListener("change", () => {
      syncAllControls(rt.update({ fractalEnabled: true, fractalGlass: glassSel.value }));
      const label = document.getElementById("fractal-active-label");
      if (label) label.textContent = `Cristal activo: ${glassSel.value} · aberración cromática + refracción`;
    });
  }

  const bokehSel = document.getElementById("bokeh-mode-select");
  if (bokehSel) {
    bokehSel.innerHTML = "";
    BOKEH_MODES.forEach((m, idx) => {
      const opt = document.createElement("option");
      opt.value = m;
      opt.textContent = `${idx + 1}. ${m}`;
      bokehSel.appendChild(opt);
    });
    bokehSel.addEventListener("change", () => {
      syncAllControls(rt.update({ bokehEnabled: true, bokehMode: bokehSel.value }));
      const label = document.getElementById("bokeh-active-label");
      if (label) label.textContent = `Modo Bokeh activo: ${bokehSel.value}`;
    });
  }
}

// 3. Controles globales compartidos
function bindGlobalControls() {
  for (const btn of document.querySelectorAll("[data-bind-mode]")) {
    btn.addEventListener("click", () => {
      const next = rt.getState().mode === "dark" ? "light" : "dark";
      syncAllControls(rt.update({ mode: next }));
    });
  }

  for (const btn of document.querySelectorAll("[data-reset-font]")) {
    btn.addEventListener("click", () => syncAllControls(rt.resetFontPreset()));
  }

  const opRange = document.getElementById("opacity-range");
  opRange?.addEventListener("input", (e) => {
    syncAllControls(rt.update({ opacity: Number(e.target.value) / 100 }));
  });

  const radRange = document.getElementById("radius-range");
  radRange?.addEventListener("input", (e) => {
    syncAllControls(rt.update({ radiusPx: Number(e.target.value) }));
  });

  const mRadRange = document.getElementById("media-radius-range");
  mRadRange?.addEventListener("input", (e) => {
    syncAllControls(rt.update({ mediaRadiusPx: Number(e.target.value) }));
  });

  // Chips rápidos de presets en Landing
  const chipHost = document.getElementById("featured-preset-chips");
  if (chipHost) {
    chipHost.innerHTML = "";
    for (const id of FEATURED_PRESET_IDS) {
      const p = PRESET_CATALOG.find((item) => item.id === id);
      if (!p) continue;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-chip";
      btn.dataset.presetChip = p.id;
      btn.textContent = p.label;
      btn.addEventListener("click", () => {
        syncAllControls(rt.update({ theme: p.id, mode: p.mode }));
      });
      chipHost.appendChild(btn);
    }
  }

  // Kits Serifa (3 kits de 3 fuentes)
  const kitsHost = document.getElementById("serifa-kits-grid");
  if (kitsHost) {
    kitsHost.innerHTML = "";
    for (const kit of SERIFA_KITS) {
      const card = document.createElement("article");
      card.className = "ns-card";
      card.innerHTML = `
        <span class="ns-badge" data-tone="signal">Kit de 3 fuentes</span>
        <h4 style="margin-top: 0.5rem;">${kit.name}</h4>
        <p style="font-size: 0.85rem; color: var(--muted); margin-top: 0.35rem;">
          Display: <strong>${kit.fonts[0]}</strong> · Cuerpo: <strong>${kit.fonts[1]}</strong> · Mono: <strong>${kit.fonts[2]}</strong>
        </p>
        <a class="ns-btn" href="${kit.search}" target="_blank" rel="noreferrer noopener" style="margin-top: 0.75rem; text-decoration: none;">
          Explorar en Google Fonts
        </a>
      `;
      kitsHost.appendChild(card);
    }
  }
}

// 4. Laboratorios interactivos (Landing)
function bindLandingLabs() {
  // Status badges
  const twBadge = document.getElementById("tw-engine-status");
  const refreshTwBadge = () => {
    if (!twBadge) return;
    const stats = twHandle.getStats();
    twBadge.textContent = `${TAILWIND_CREDITS.engine} · ${stats.compiledRules} reglas JIT`;
  };
  refreshTwBadge();

  const audazBadge = document.getElementById("audaz-engine-status");
  if (audazBadge) {
    audazBadge.textContent = `${AUDAZ_CREDITS.engine} activo · ${audazHandle.count} bindings`;
  }

  // Tailwind JIT live class compiler tester
  const twInput = document.getElementById("tw-live-input");
  const twPreview = document.getElementById("tw-live-preview");
  const twCssOut = document.getElementById("tw-live-css");
  const runTwDemo = () => {
    if (!twInput || !twPreview || !twCssOut) return;
    const raw = twInput.value.trim();
    twPreview.className = raw;
    const tokens = raw.split(/\s+/).filter(Boolean);
    twHandle.addClasses(tokens);
    twCssOut.textContent = compileClasses(tokens) || "/* Escribe clases Tailwind válidas */";
    refreshTwBadge();
  };
  twInput?.addEventListener("input", runTwDemo);
  runTwDemo();

  // Audaz × Bokeh Motion Blur live controls
  let mbEnabled = true;
  let mbIntensity = 0.65;
  const mbBtn = document.getElementById("mb-toggle-btn");
  const mbRange = document.getElementById("mb-intensity-range");
  const mbOut = document.getElementById("mb-telemetry-out");

  const syncMb = () => {
    setAudazConfig({ motionBlur: { enabled: mbEnabled, intensity: mbIntensity } });
    const sample = computeBokehMotionBlur(1400, 0, { enabled: mbEnabled, intensity: mbIntensity });
    if (mbBtn) mbBtn.textContent = `Motion Blur (Bokeh): ${mbEnabled ? "ON" : "OFF"}`;
    if (mbOut) {
      mbOut.textContent = mbEnabled
        ? `Bokeh movimiento activo · 1400 px/s -> blurX ${sample.blurX}px / blurY ${sample.blurY}px (tope ${sample.bokehCapPx}px)`
        : "Motion Blur desactivado (0px)";
    }
  };
  if (mbBtn || mbRange) {
    syncMb();
    mbBtn?.addEventListener("click", () => {
      mbEnabled = !mbEnabled;
      syncMb();
    });
    mbRange?.addEventListener("input", (e) => {
      mbIntensity = Number(e.target.value) / 100;
      syncMb();
    });
  }

  // AudazPresence toast + native dialog modal
  const toastHost = document.getElementById("landing-toast-slot");
  let toastIdx = 0;
  document.getElementById("landing-toast-btn")?.addEventListener("click", () => {
    if (!toastHost) return;
    toastIdx += 1;
    const el = document.createElement("div");
    el.className = "ns-badge";
    el.dataset.tone = "signal";
    el.textContent = `AudazPresence #${toastIdx} · resorte táctil + Bokeh movimiento`;
    presenceEnter(toastHost, el, {
      initial: { opacity: 0, y: 12, scale: 0.94 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: TACTILE_SPRING,
    });
    setTimeout(() => {
      presenceExit(el, { exit: { opacity: 0, y: -8, scale: 0.95 }, transition: TACTILE_SPRING });
    }, 2600);
  });

  const modal = document.getElementById("site-demo-modal");
  document.getElementById("open-demo-modal")?.addEventListener("click", () => modal?.showModal());
  document.getElementById("close-demo-modal")?.addEventListener("click", () => modal?.close());

  // Fractal & Bokeh toggles
  document.getElementById("fractal-toggle-btn")?.addEventListener("click", (e) => {
    const next = !rt.getState().fractalEnabled;
    e.currentTarget.textContent = `Fractal: ${next ? "ON" : "OFF"}`;
    syncAllControls(rt.update({ fractalEnabled: next }));
  });
  document.getElementById("bokeh-toggle-btn")?.addEventListener("click", (e) => {
    const next = !rt.getState().bokehEnabled;
    e.currentTarget.textContent = `Bokeh: ${next ? "ON" : "OFF"}`;
    syncAllControls(rt.update({ bokehEnabled: next }));
  });

  // Pigmento live WCAG AA + APCA calculator
  const fgInput = document.getElementById("pigmento-fg");
  const bgInput = document.getElementById("pigmento-bg");
  const pigOut = document.getElementById("pigmento-result");
  const pigSample = document.getElementById("pigmento-sample");
  const evalPigmento = () => {
    if (!fgInput || !bgInput || !pigOut) return;
    const fg = fgInput.value;
    const bg = bgInput.value;
    const wcag = wcagContrast(fg, bg);
    const apca = apcaContrast(fg, bg);
    const passAa = wcag >= 4.5;
    const passApca = Math.abs(apca) >= 60;
    pigOut.textContent = `WCAG ${wcag}:1 (${passAa ? "AA PASS" : "BAJO"}) · APCA Lc ${apca} (${passApca ? "PASS >= 60" : "REVISAR"})`;
    if (pigSample) {
      pigSample.style.color = fg;
      pigSample.style.backgroundColor = bg;
    }
  };
  fgInput?.addEventListener("input", evalPigmento);
  bgInput?.addEventListener("input", evalPigmento);
  evalPigmento();
}

// 5. Galería de 13 componentes + selector de 8 estados (components.html)
function bindComponentsGallery() {
  const gallery = document.getElementById("components-showcase");
  const stateBtns = document.querySelectorAll("[data-state-switch]");
  for (const btn of stateBtns) {
    btn.addEventListener("click", () => {
      const nextState = btn.dataset.stateSwitch;
      if (gallery) gallery.dataset.previewState = nextState;
      for (const b of stateBtns) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      }
      const badge = document.getElementById("active-state-label");
      if (badge) badge.textContent = `Estado activo: ${nextState}`;
    });
  }

  // Drawer de prueba en components.html
  const drawer = document.getElementById("demo-drawer-panel");
  document.getElementById("open-demo-drawer")?.addEventListener("click", () => {
    drawer?.setAttribute("data-open", "true");
  });
  document.getElementById("close-demo-drawer")?.addEventListener("click", () => {
    drawer?.setAttribute("data-open", "false");
  });

  // Tabs React vs Vanilla en tarjetas de código
  for (const tabBtn of document.querySelectorAll("[data-code-tab]")) {
    tabBtn.addEventListener("click", () => {
      const group = tabBtn.closest("[data-code-group]");
      if (!group) return;
      const target = tabBtn.dataset.codeTab;
      for (const b of group.querySelectorAll("[data-code-tab]")) {
        b.setAttribute("aria-selected", b === tabBtn ? "true" : "false");
      }
      for (const pane of group.querySelectorAll("[data-code-pane]")) {
        pane.hidden = pane.dataset.codePane !== target;
      }
    });
  }
}

// 6. Tabla interactiva de los 30 presets en docs.html
function bindDocsCatalogTable() {
  const tbody = document.getElementById("docs-presets-tbody");
  const filterInput = document.getElementById("docs-preset-filter");
  if (!tbody) return;

  const NOTES = {
    "nintendo-wii": "Reemplaza a Material You Expressive",
    "nintendo-gamecube": "Reemplaza a Liquid Glass",
    "xbox-original": "Reemplaza a Nothing",
    beos: "Desambiguado como BeOS (Acapulco)",
    webos: "Desambiguado como webOS Palm (Madero)",
  };

  const renderRows = (query = "") => {
    const q = query.trim().toLowerCase();
    tbody.innerHTML = "";
    PRESET_CATALOG.forEach((p, idx) => {
      if (q && !`${p.id} ${p.label} ${p.display} ${NOTES[p.id] ?? ""}`.toLowerCase().includes(q)) {
        return;
      }
      const tr = document.createElement("tr");
      tr.style.cursor = "pointer";
      tr.title = `Aplicar preset ${p.label} en vivo`;
      tr.innerHTML = `
        <td><strong>${String(idx + 1).padStart(2, "0")}</strong></td>
        <td><code>${p.id}</code></td>
        <td><strong>${p.label}</strong>${NOTES[p.id] ? `<br><small style="color: var(--signal);">${NOTES[p.id]}</small>` : ""}</td>
        <td>${p.mode}</td>
        <td><span class="swatch-dot" style="background:${p.signalLight}"></span><code>${p.signalLight}</code> / <span class="swatch-dot" style="background:${p.signalDark}"></span><code>${p.signalDark}</code></td>
        <td><small>${p.display.split(",")[0]}</small></td>
      `;
      tr.addEventListener("click", () => {
        syncAllControls(rt.update({ theme: p.id, mode: p.mode }));
      });
      tbody.appendChild(tr);
    });
  };

  renderRows();
  filterInput?.addEventListener("input", (e) => renderRows(e.target.value));
}

// 7. Botones de copiar código
function bindCopyButtons() {
  for (const btn of document.querySelectorAll("[data-copy-text]")) {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copyText || "";
      try {
        await navigator.clipboard.writeText(text);
        const prev = btn.textContent;
        btn.textContent = "Copiado";
        setTimeout(() => {
          btn.textContent = prev;
        }, 1600);
      } catch {
        btn.textContent = "Listo";
      }
    });
  }
}

populateSelects();
bindGlobalControls();
bindLandingLabs();
bindComponentsGallery();
bindDocsCatalogTable();
bindCopyButtons();
syncAllControls(rt.restore());
