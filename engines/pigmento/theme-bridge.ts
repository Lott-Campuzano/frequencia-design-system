/**
 * Pigmento — Puente de paletas validadas y emisión de variables CSS (--token / --token-rgb).
 */

import { buildDualScales, hexToRgbTuple, rgbTupleToString } from "./scales.ts";
import {
  adaptAccentForTheme,
  ensureDualContrast,
  evaluateSurfaceSafety,
  pickOnAccentColor,
  type SurfaceSafetyReport,
} from "./contrast-wcag-apca.ts";

export interface RawPaletteInput {
  ink: string;
  surface: string;
  surface2: string;
  surface3: string;
  paper: string;
  paperDim: string;
  muted: string;
  line: string;
  lineStrong: string;
  signal: string;
  ipodShell?: string;
  ipodShellEdge?: string;
  ipodScreen?: string;
  ipodWheel?: string;
}

export interface VerifiedThemePalette {
  ink: string;
  surface: string;
  surface2: string;
  surface3: string;
  paper: string;
  paperDim: string;
  muted: string;
  line: string;
  lineStrong: string;
  signal: string;
  onSignal: string;
  ipodShell: string;
  ipodShellEdge: string;
  ipodScreen: string;
  ipodWheel: string;
}

/**
 * Construye una paleta semántica garantizando cumplimiento dual
 * WCAG 2.1 AA (>= 4.5:1) y APCA (|Lc| >= 60 cuerpo / >= 75 principal).
 */
export function buildVerifiedPalette(p: RawPaletteInput): VerifiedThemePalette {
  const safeSignal = ensureDualContrast(p.signal, p.surface, { minWcag: 4.5, minApca: 60 }).fgHex;
  const onSignal = pickOnAccentColor(safeSignal).onAccent;
  const safePaper = ensureDualContrast(p.paper, p.surface, { minWcag: 7.0, minApca: 75 }).fgHex;
  const safePaperDim = ensureDualContrast(p.paperDim, p.surface, { minWcag: 4.8, minApca: 62 }).fgHex;
  const safeMuted = ensureDualContrast(p.muted, p.surface, { minWcag: 4.5, minApca: 60 }).fgHex;

  return {
    ink: p.ink,
    surface: p.surface,
    surface2: p.surface2,
    surface3: p.surface3,
    paper: safePaper,
    paperDim: safePaperDim,
    muted: safeMuted,
    line: p.line,
    lineStrong: p.lineStrong,
    signal: safeSignal,
    onSignal,
    ipodShell: p.ipodShell ?? p.surface2,
    ipodShellEdge: p.ipodShellEdge ?? p.lineStrong,
    ipodScreen: p.ipodScreen ?? p.surface,
    ipodWheel: p.ipodWheel ?? p.surface3,
  };
}

export function buildCssColorVariables(
  palette: VerifiedThemePalette,
  mode: "light" | "dark",
  options: { accentHex?: string | null; opacity?: number } = {},
): {
  vars: Record<string, string>;
  safety: SurfaceSafetyReport;
} {
  const baseAccent = options.accentHex ?? palette.signal;
  const adapted = adaptAccentForTheme(baseAccent, mode, palette.surface);
  const opacity = options.opacity ?? 0.92;
  const safety = evaluateSurfaceSafety({
    textHex: palette.paper,
    surfaceHex: palette.surface,
    backdropHex: palette.ink,
    accentHex: adapted.hex,
    opacity,
    mode,
  });

  const scales = buildDualScales(adapted.hex);
  const activeScale = mode === "dark" ? scales.dark : scales.light;

  const vars: Record<string, string> = {};
  const setPair = (name: string, hex: string) => {
    vars[`--${name}`] = hex;
    vars[`--${name}-rgb`] = rgbTupleToString(hexToRgbTuple(hex));
  };

  setPair("ink", palette.ink);
  setPair("surface", palette.surface);
  setPair("surface-2", palette.surface2);
  setPair("surface-3", palette.surface3);
  setPair("paper", safety.safeModeActive ? safety.safeTextHex : palette.paper);
  setPair("paper-dim", palette.paperDim);
  setPair("muted", palette.muted);
  setPair("line", palette.line);
  setPair("line-strong", palette.lineStrong);
  setPair("signal", safety.safeModeActive ? safety.safeAccentHex : adapted.hex);
  setPair("acid", safety.safeModeActive ? safety.safeAccentHex : adapted.hex);

  vars["--on-signal"] = safety.safeModeActive ? safety.safeOnAccentHex : adapted.onAccent;
  vars["--on-acid"] = vars["--on-signal"];
  vars["--ipod-shell"] = palette.ipodShell;
  vars["--ipod-shell-edge"] = palette.ipodShellEdge;
  vars["--ipod-screen"] = palette.ipodScreen;
  vars["--ipod-wheel"] = palette.ipodWheel;
  vars["--pigmento-scrim"] = safety.scrimOverlay;
  vars["--pigmento-safe-mode"] = safety.safeModeActive ? "1" : "0";

  for (const step of activeScale) {
    vars[`--pigmento-accent-${step.step}`] = step.hex;
  }

  return { vars, safety };
}

export function applyPigmentoToRoot(
  root: HTMLElement,
  palette: VerifiedThemePalette,
  mode: "light" | "dark",
  options: { accentHex?: string | null; opacity?: number } = {},
): SurfaceSafetyReport {
  const { vars, safety } = buildCssColorVariables(palette, mode, options);
  for (const [k, v] of Object.entries(vars)) {
    root.style.setProperty(k, v);
  }
  root.dataset.pigmentoSafe = safety.safeModeActive ? safety.severity : "ok";
  return safety;
}
