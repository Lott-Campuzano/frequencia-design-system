/**
 * Nostalgia CSS — Runtime JIT de Nostalgia Tailwind Engine para navegador y JS vanilla (sin React).
 * Escanea los atributos `class` del DOM y observa cambios en vivo con `MutationObserver`,
 * inyectando las utilidades CSS compiladas dentro de `<style id="nostalgia-tailwind-jit">`.
 *
 * Créditos y atribución obligatoria:
 * Basado en Tailwind CSS (Tailwind Labs Inc., licencia MIT — https://github.com/tailwindlabs/tailwindcss).
 */

export * from "./theme.js";
export * from "./compiler.js";

import { compileClasses } from "./compiler.js";
import { TAILWIND_CREDITS } from "./theme.js";

function collectClassesFromNode(root) {
  const out = new Set();
  if (!root) return out;

  const addFromEl = (el) => {
    if (!el || typeof el.getAttribute !== "function") return;
    const raw = el.getAttribute("class");
    if (!raw) return;
    for (const token of raw.trim().split(/\s+/)) {
      if (token) out.add(token);
    }
  };

  if (root.nodeType === 1) {
    addFromEl(root);
  }
  if (typeof root.querySelectorAll === "function") {
    const els = root.querySelectorAll("[class]");
    for (const el of els) addFromEl(el);
  }

  return out;
}

/**
 * Crea un runtime JIT reactivo de Nostalgia Tailwind Engine sobre un documento o raíz DOM.
 *
 * @param {Document | Element} [root]
 * @param {object} [config]
 * @param {object} [options]
 * @param {string} [options.styleId]
 * @param {boolean} [options.observe]
 */
export function createTailwindRuntime(
  root = typeof document !== "undefined" ? document : null,
  config = {},
  options = {},
) {
  const styleId = options.styleId ?? "nostalgia-tailwind-jit";
  const shouldObserve = options.observe !== false;
  const knownClasses = new Set();
  let lastCss = "";
  let compiledRulesCount = 0;
  let observer = null;
  let styleEl = null;

  const doc = root && root.ownerDocument ? root.ownerDocument : root;

  function ensureStyleElement() {
    if (!doc || typeof doc.createElement !== "function") return null;
    if (styleEl && styleEl.isConnected) return styleEl;
    const existing = typeof doc.getElementById === "function" ? doc.getElementById(styleId) : null;
    if (existing) {
      styleEl = existing;
      return styleEl;
    }
    styleEl = doc.createElement("style");
    styleEl.id = styleId;
    styleEl.setAttribute("data-engine", "nostalgia-tailwind");
    styleEl.setAttribute("data-based-on", TAILWIND_CREDITS.basedOn.name);
    const target = doc.head || doc.documentElement;
    if (target && typeof target.appendChild === "function") {
      target.appendChild(styleEl);
    }
    return styleEl;
  }

  function flush() {
    const css = compileClasses(knownClasses, config);
    lastCss = css;
    compiledRulesCount = css ? css.split("\n").filter(Boolean).length : 0;
    const el = ensureStyleElement();
    if (el) {
      el.textContent = css;
    }
    return css;
  }

  function addClasses(classes) {
    let added = false;
    const list = typeof classes === "string" ? classes.trim().split(/\s+/) : classes;
    for (const cls of list) {
      if (cls && !knownClasses.has(cls)) {
        knownClasses.add(cls);
        added = true;
      }
    }
    return added ? flush() : lastCss;
  }

  function scanNow(target = root) {
    const found = collectClassesFromNode(target);
    let added = false;
    for (const cls of found) {
      if (!knownClasses.has(cls)) {
        knownClasses.add(cls);
        added = true;
      }
    }
    if (added || !lastCss) {
      return flush();
    }
    return lastCss;
  }

  scanNow(root);

  if (shouldObserve && typeof MutationObserver !== "undefined" && root) {
    const observeTarget = root.documentElement || root;
    if (observeTarget && typeof observeTarget.nodeType === "number") {
      observer = new MutationObserver((mutations) => {
        let dirty = false;
        for (const m of mutations) {
          if (m.type === "attributes" && m.attributeName === "class") {
            const found = collectClassesFromNode(m.target);
            for (const c of found) {
              if (!knownClasses.has(c)) {
                knownClasses.add(c);
                dirty = true;
              }
            }
          } else if (m.type === "childList") {
            for (const node of m.addedNodes) {
              if (node && node.nodeType === 1) {
                const found = collectClassesFromNode(node);
                for (const c of found) {
                  if (!knownClasses.has(c)) {
                    knownClasses.add(c);
                    dirty = true;
                  }
                }
              }
            }
          }
        }
        if (dirty) flush();
      });
      observer.observe(observeTarget, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ["class"],
      });
    }
  }

  return {
    credits: TAILWIND_CREDITS,
    scanNow,
    addClasses,
    getCss: () => lastCss,
    getStats: () => ({
      engine: TAILWIND_CREDITS.engine,
      basedOn: TAILWIND_CREDITS.basedOn.name,
      trackedClasses: knownClasses.size,
      compiledRules: compiledRulesCount,
    }),
    destroy: () => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    },
  };
}

/** Inicializa automáticamente Nostalgia Tailwind JIT en el documento actual. */
export function initNostalgiaTailwind(
  root = typeof document !== "undefined" ? document : null,
  config = {},
  options = {},
) {
  return createTailwindRuntime(root, config, options);
}
