/**
 * Nostalgia Tailwind Engine — Plugin oficial de PostCSS 8 (cero dependencias externas).
 * Reemplaza por completo al plugin `tailwindcss` en Next.js, Vite y pipelines PostCSS.
 *
 * Créditos y atribución obligatoria:
 * Basado en Tailwind CSS (Tailwind Labs Inc., licencia MIT — https://github.com/tailwindlabs/tailwindcss).
 */

import path from "node:path";
import { compileClasses, compileUtility, renderRule } from "./compiler.ts";
import { parseContentPattern, readPreflightCss, scanCandidates } from "./scanner.ts";

/**
 * Crea el plugin de PostCSS 8 de Nostalgia Tailwind Engine.
 * Soporta `@tailwind base|components|utilities`, `@nostalgia base|components|utilities`,
 * hoisting de `@layer base|components|utilities` y expansión de `@apply`.
 *
 * @param {object} [options]
 * @param {string[]} [options.content]
 * @param {string} [options.cwd]
 * @param {object} [options.config]
 * @param {boolean} [options.includePreflight]
 * @param {string[]} [options.extraCandidates]
 */
export default function nostalgiaTailwindPostcss(options = {}) {
  return {
    postcssPlugin: "nostalgia-tailwind",
    Once(root, helpers) {
      const { postcss, result } = helpers;
      const cwd = options.cwd ?? process.cwd();
      const config = options.config ?? {};
      const content = options.content ?? config.content ?? ["./src/**/*.{ts,tsx,js,jsx,html}"];

      // 1. Expandir todas las directivas `@apply ...;` en el AST real de PostCSS
      root.walkAtRules("apply", (atRule) => {
        const parent = atRule.parent;
        if (!parent || parent.type !== "rule") {
          atRule.remove();
          return;
        }

        const selector = parent.selector;
        const tokens = String(atRule.params ?? "")
          .trim()
          .split(/\s+/)
          .filter(Boolean);

        const extraCssBlocks = [];

        for (const tok of tokens) {
          const compiled = compileUtility(tok, config, selector);
          if (!compiled) continue;

          const isPlain =
            compiled.selector === selector &&
            compiled.mediaQueries.length === 0 &&
            compiled.containerQueries.length === 0 &&
            compiled.supportsQueries.length === 0;

          if (isPlain) {
            for (const [prop, value] of Object.entries(compiled.declarations)) {
              atRule.before(postcss.decl({ prop, value }));
            }
          } else {
            const rendered = renderRule(compiled);
            if (rendered) extraCssBlocks.push(rendered);
          }
        }

        if (extraCssBlocks.length > 0) {
          const parsedExtra = postcss.parse(extraCssBlocks.join("\n"));
          parent.after(parsedExtra.nodes);
        }

        atRule.remove();
      });

      // 2. Detectar directivas `@tailwind` / `@nostalgia`
      const directives = { base: [], components: [], utilities: [] };
      root.walkAtRules(/^(tailwind|nostalgia)$/, (atRule) => {
        const target = String(atRule.params ?? "").trim();
        if (target === "base" || target === "components" || target === "utilities") {
          directives[target].push(atRule);
        }
      });

      const hasAnyDirective =
        directives.base.length > 0 ||
        directives.components.length > 0 ||
        directives.utilities.length > 0;

      if (!hasAnyDirective) return;

      // 3. Hoisting de bloques `@layer base|components|utilities` (comportamiento exacto Tailwind v3)
      const hoisted = { base: [], components: [], utilities: [] };
      root.walkAtRules("layer", (atRule) => {
        const layerName = String(atRule.params ?? "").trim();
        if (
          (layerName === "base" && directives.base.length > 0) ||
          (layerName === "components" && directives.components.length > 0) ||
          (layerName === "utilities" && directives.utilities.length > 0)
        ) {
          if (atRule.nodes && atRule.nodes.length > 0) {
            hoisted[layerName].push(...atRule.nodes.map((node) => node.clone()));
          }
          atRule.remove();
        }
      });

      // 4. Reemplazar `@tailwind base` / `@nostalgia base`
      if (directives.base.length > 0) {
        const preflightCss = options.includePreflight === false ? "" : readPreflightCss();
        for (const atRule of directives.base) {
          if (preflightCss) {
            const parsedBase = postcss.parse(preflightCss);
            atRule.before(parsedBase.nodes);
          }
          if (hoisted.base.length > 0) {
            atRule.before(hoisted.base.map((n) => n.clone()));
          }
          atRule.remove();
        }
      }

      // 5. Reemplazar `@tailwind components` / `@nostalgia components`
      if (directives.components.length > 0) {
        for (const atRule of directives.components) {
          if (hoisted.components.length > 0) {
            atRule.before(hoisted.components.map((n) => n.clone()));
          }
          atRule.remove();
        }
      }

      // 6. Reemplazar `@tailwind utilities` / `@nostalgia utilities`
      if (directives.utilities.length > 0) {
        const candidates = scanCandidates(content, cwd);
        if (Array.isArray(options.extraCandidates)) {
          for (const c of options.extraCandidates) candidates.add(c);
        }

        // Registrar dependencias de directorios para HMR en Next.js / Vite
        if (result && Array.isArray(result.messages)) {
          const watchedDirs = new Set();
          for (const pattern of content) {
            const parsed = parseContentPattern(pattern, cwd);
            if (!watchedDirs.has(parsed.rootDir)) {
              watchedDirs.add(parsed.rootDir);
              result.messages.push({
                type: "dir-dependency",
                plugin: "nostalgia-tailwind",
                dir: path.resolve(parsed.rootDir),
                parent: root.source?.input?.file,
              });
            }
          }
        }

        const utilitiesCss = compileClasses(candidates, config);
        for (const atRule of directives.utilities) {
          if (utilitiesCss) {
            const parsedUtils = postcss.parse(utilitiesCss);
            atRule.before(parsedUtils.nodes);
          }
          if (hoisted.utilities.length > 0) {
            atRule.before(hoisted.utilities.map((n) => n.clone()));
          }
          atRule.remove();
        }
      }
    },
  };
}

nostalgiaTailwindPostcss.postcss = true;
