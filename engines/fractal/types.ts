/**
 * Fractal — Evolución de Liquid Glass con aberración cromática en bordes,
 * refracción/deformación (efecto popote en vaso traslúcido), 24 tipos de cristal
 * y fallback progresivo CSS/SVG/WebGL.
 */

export type FractalGlassId =
  | "extra-claro"
  | "acanalado"
  | "lluvia-cascada"
  | "martillado"
  | "esmerilado"
  | "laminado-malla"
  | "lacado"
  | "tintado"
  | "arenado"
  | "escarchado"
  | "crackelado"
  | "burbuja"
  | "piel-de-naranja"
  | "martele-fino"
  | "estuco"
  | "enrejado"
  | "diacroico"
  | "espejo-antiguo"
  | "antirreflejante"
  | "serigrafiado"
  | "biselado"
  | "laminado-tela-papel"
  | "fundido-molde"
  | "opalino";

export type FractalPatternFamily =
  | "clear"
  | "fluted"
  | "rain"
  | "hammered"
  | "frosted"
  | "wire-mesh"
  | "lacquered"
  | "tinted"
  | "sandblasted"
  | "ice-frost"
  | "crackle"
  | "bubble"
  | "orange-peel"
  | "fine-martele"
  | "stucco"
  | "lattice"
  | "dichroic"
  | "antique-mirror"
  | "anti-reflective"
  | "silkscreen"
  | "beveled"
  | "fabric-paper"
  | "cast-mold"
  | "opaline";

export type FractalRenderMode = "auto" | "svg" | "webgl" | "css-fallback";

export interface FractalGlassSpec {
  id: FractalGlassId;
  /** Nombre canónico en español */
  label: string;
  pattern: FractalPatternFamily;
  /** Índice de refracción (Snell / efecto popote en vaso traslúcido, ~1.10-1.72) */
  ior: number;
  /** Desplazamiento refractado en px */
  refractionPx: number;
  /** Aberración cromática en bordes [0..0.6] */
  chromaEdge: number;
  /** Intensidad de curvatura/desplazamiento cilíndrico (efecto popote) [0..1] */
  strawWarp: number;
  /** Desenfoque base en px */
  blurPx: number;
  /** Rugosidad superficial [0..1] */
  roughness: number;
  /** Fuerza especular en bisel [0..1] */
  specular: number;
  /** Frecuencia/escala de microtextura */
  patternScale: number;
  /** Opacidad de tinte protector recomendado */
  tintAlpha: number;
  description: string;
}

export interface FractalConfig {
  enabled: boolean;
  glassType: FractalGlassId;
  /** Intensidad global de aberración cromática en bordes [0..1] */
  chromaEdge: number;
  /** Intensidad del efecto popote / deformación refractiva [0..1] */
  strawRefraction: number;
  /** Radio de desenfoque extra en px [0..40] */
  blurPx?: number;
  /** Modo de renderizado preferido */
  renderMode?: FractalRenderMode;
  /** Desactiva efectos pesados automáticamente si el dispositivo está en bajo consumo */
  lowPower?: boolean;
}

export interface FractalController {
  update: (patch: Partial<FractalConfig>) => void;
  getState: () => FractalConfig & { activeBackend: Exclude<FractalRenderMode, "auto"> };
  destroy: () => void;
}
