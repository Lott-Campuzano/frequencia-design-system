#!/usr/bin/env node
/**
 * Nostalgia Tailwind Engine — CLI independiente (`nostalgia-tw`).
 * Compila hojas CSS con `@tailwind`/`@nostalgia` y `@apply` escaneando archivos fuente sin instalar `tailwindcss`.
 *
 * Uso:
 *   node engines/tailwind/cli.ts -i src/app/globals.css -o dist/output.css --content "./src/**\/*.{ts,tsx,html}"
 *
 * Créditos y atribución obligatoria:
 * Basado en Tailwind CSS (Tailwind Labs Inc., licencia MIT — https://github.com/tailwindlabs/tailwindcss).
 */

import fs from "node:fs";
import path from "node:path";
import { compileProjectCss } from "./scanner.ts";
import { TAILWIND_CREDITS } from "./theme.ts";

function parseArgs(argv: string[]) {
  const args: {
    input?: string;
    output?: string;
    content: string[];
    cwd: string;
    noPreflight: boolean;
    help: boolean;
    credits: boolean;
  } = {
    content: [],
    cwd: process.cwd(),
    noPreflight: false,
    help: false,
    credits: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "-i" || a === "--input") args.input = argv[++i];
    else if (a === "-o" || a === "--output") args.output = argv[++i];
    else if (a === "-c" || a === "--content") args.content.push(argv[++i]);
    else if (a === "--cwd") args.cwd = path.resolve(argv[++i]);
    else if (a === "--no-preflight") args.noPreflight = true;
    else if (a === "--credits") args.credits = true;
    else if (a === "-h" || a === "--help") args.help = true;
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.credits) {
    console.log(JSON.stringify(TAILWIND_CREDITS, null, 2));
    return;
  }

  if (args.help || !args.input) {
    console.log(`Nostalgia Tailwind Engine CLI (basado en Tailwind CSS — licencia MIT, Tailwind Labs Inc.)

Uso:
  nostalgia-tw -i <input.css> [-o <output.css>] [--content <glob>...] [--cwd <dir>] [--no-preflight] [--credits]

Opciones:
  -i, --input <archivo>     Hoja CSS de entrada con @tailwind/@nostalgia y @apply
  -o, --output <archivo>    Archivo CSS de salida (si se omite, imprime en stdout)
  -c, --content <glob>      Patrón de archivos fuente a escanear (repetible)
  --cwd <directorio>        Directorio raíz del proyecto (por defecto cwd)
  --no-preflight            Omitir reset base Preflight
  --credits                 Mostrar créditos y atribución MIT de Tailwind CSS
`);
    return;
  }

  const inputPath = path.resolve(args.cwd, args.input);
  const inputCss = fs.readFileSync(inputPath, "utf8");
  const { css, filesScanned, candidatesCount } = compileProjectCss({
    inputCss,
    content: args.content.length ? args.content : ["./src/**/*.{ts,tsx,js,jsx,html}"],
    cwd: args.cwd,
    includePreflight: !args.noPreflight,
  });

  if (args.output) {
    const outPath = path.resolve(args.cwd, args.output);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, css, "utf8");
    console.error(
      `[nostalgia-tw] Compilado ${outPath} (${filesScanned} archivos, ${candidatesCount} candidatos, ${css.length} bytes).`,
    );
  } else {
    process.stdout.write(css);
  }
}

main();
