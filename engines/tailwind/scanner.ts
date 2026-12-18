/**
 * Nostalgia Tailwind Engine — Escáner de archivos fuente y compilador de proyectos.
 * Escanea archivos `.ts`, `.tsx`, `.js`, `.jsx`, `.html`, `.mdx`, `.vue`, `.svelte` sin dependencias externas.
 *
 * Créditos y atribución obligatoria:
 * Basado en Tailwind CSS (Tailwind Labs Inc., licencia MIT — https://github.com/tailwindlabs/tailwindcss).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { extractCandidates, processCssDirectives } from "./compiler.ts";
import type { NostalgiaTailwindConfig } from "./types.ts";

const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  ".next",
  ".turbo",
  "dist",
  "build",
  "coverage",
  ".cache",
]);

const DEFAULT_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".html",
  ".htm",
  ".mdx",
  ".md",
  ".vue",
  ".svelte",
  ".astro",
]);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let cachedPreflight: string | null = null;

/** Lee y cachea la hoja base `preflight.css` incluida dentro de Nostalgia UI. */
export function readPreflightCss(): string {
  if (cachedPreflight !== null) return cachedPreflight;
  const preflightPath = path.join(__dirname, "preflight.css");
  cachedPreflight = fs.readFileSync(preflightPath, "utf8");
  return cachedPreflight;
}

/** Convierte un patrón glob simple (p. ej. `./src/**\/*.{ts,tsx}`) en directorio raíz + extensiones permitidas. */
export function parseContentPattern(
  pattern: string,
  cwd: string,
): { rootDir: string; extensions: Set<string>; singleFile?: string } {
  const normalized = pattern.replace(/\\/g, "/");
  const globIndex = normalized.search(/[*?{]/);

  if (globIndex === -1) {
    const abs = path.resolve(cwd, normalized);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) {
      return { rootDir: path.dirname(abs), extensions: DEFAULT_EXTENSIONS, singleFile: abs };
    }
    return { rootDir: abs, extensions: DEFAULT_EXTENSIONS };
  }

  const staticPrefix = normalized.slice(0, globIndex).replace(/\/+$/, "") || ".";
  const rootDir = path.resolve(cwd, staticPrefix);

  // Extraer extensiones de `{ts,tsx,js,jsx,html}` o `*.html`
  const braceMatch = normalized.match(/\.\{([^}]+)\}$/);
  if (braceMatch) {
    const exts = new Set(
      braceMatch[1]
        .split(",")
        .map((e) => e.trim())
        .filter(Boolean)
        .map((e) => (e.startsWith(".") ? e : `.${e}`)),
    );
    return { rootDir, extensions: exts.size ? exts : DEFAULT_EXTENSIONS };
  }

  const singleExtMatch = normalized.match(/(\.[a-zA-Z0-9]+)$/);
  if (singleExtMatch) {
    return { rootDir, extensions: new Set([singleExtMatch[1]]) };
  }

  return { rootDir, extensions: DEFAULT_EXTENSIONS };
}

function walkFiles(dir: string, extensions: Set<string>, out: Set<string>): void {
  if (!fs.existsSync(dir)) return;
  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(fullPath, extensions, out);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (extensions.has(ext)) {
        out.add(fullPath);
      }
    }
  }
}

/** Resuelve todos los archivos fuente cubiertos por los patrones `content`. */
export function scanContentFiles(contentPatterns: string[], cwd = process.cwd()): string[] {
  const files = new Set<string>();
  const patterns = contentPatterns.length ? contentPatterns : ["./src/**/*.{ts,tsx,js,jsx,html}"];

  for (const pattern of patterns) {
    const parsed = parseContentPattern(pattern, cwd);
    if (parsed.singleFile) {
      if (fs.existsSync(parsed.singleFile)) files.add(parsed.singleFile);
      continue;
    }
    walkFiles(parsed.rootDir, parsed.extensions, files);
  }

  return [...files].sort();
}

/** Extrae el conjunto deduplicado de candidatos Tailwind desde todos los archivos del proyecto. */
export function scanCandidates(contentPatterns: string[], cwd = process.cwd()): Set<string> {
  const files = scanContentFiles(contentPatterns, cwd);
  const candidates = new Set<string>();

  for (const file of files) {
    try {
      const src = fs.readFileSync(file, "utf8");
      for (const token of extractCandidates(src)) {
        candidates.add(token);
      }
    } catch {
      // Omitir archivos ilegibles sin detener la compilación
    }
  }

  return candidates;
}

export interface CompileProjectOptions {
  inputCss: string;
  content?: string[];
  cwd?: string;
  config?: NostalgiaTailwindConfig;
  extraCandidates?: Iterable<string>;
  includePreflight?: boolean;
}

/** Compila una hoja CSS de proyecto completa (Preflight + `@apply` + utilidades JIT). */
export function compileProjectCss(options: CompileProjectOptions): {
  css: string;
  filesScanned: number;
  candidatesCount: number;
} {
  const cwd = options.cwd ?? process.cwd();
  const config = options.config ?? {};
  const patterns = options.content ?? config.content ?? ["./src/**/*.{ts,tsx,js,jsx,html}"];
  const files = scanContentFiles(patterns, cwd);
  const candidates = new Set<string>();

  for (const file of files) {
    try {
      const src = fs.readFileSync(file, "utf8");
      for (const tok of extractCandidates(src)) candidates.add(tok);
    } catch {
      // ignore
    }
  }

  if (options.extraCandidates) {
    for (const tok of options.extraCandidates) candidates.add(tok);
  }

  const preflight = options.includePreflight === false ? "" : readPreflightCss();
  const css = processCssDirectives(options.inputCss, candidates, config, preflight);

  return {
    css,
    filesScanned: files.length,
    candidatesCount: candidates.size,
  };
}
