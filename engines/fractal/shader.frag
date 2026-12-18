// Fractal Fragment Shader — Evolución de Liquid Glass
// - Aberración cromática perimetral en bisel (uChromaEdge)
// - Refracción/deformación cilíndrica tipo "popote en vaso traslúcido" (uStrawWarp + uIor)
// - Micro-normales procedimentales parametrizadas para los 24 tipos de cristal (uPatternId)

#ifdef GL_ES
precision highp float;
#endif

uniform sampler2D uTexture;
uniform vec2 uResolution;
uniform float uTime;
uniform float uIor;            // 1.10 .. 1.72
uniform float uRefractionPx;   // Desplazamiento óptico base en px
uniform float uChromaEdge;     // Aberración cromática en bordes [0..0.6]
uniform float uStrawWarp;      // Deformación tipo popote en vaso traslúcido [0..1]
uniform float uRoughness;      // Rugosidad superficial [0..1]
uniform float uSpecular;       // Intensidad especular en bisel [0..1]
uniform float uPatternScale;   // Frecuencia espacial de textura
uniform int uPatternId;        // 0..23 según FRACTAL_GLASS_TYPES
uniform vec4 uTintColor;       // RGB + alpha protector de contraste

varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// Normal procedimental según familia de cristal (24 variantes)
vec2 glassMicroNormal(vec2 uv, float scale, int patternId) {
  vec2 p = uv * max(scale, 1.0);
  if (patternId == 1) {
    // Acanalado (fluted ribs verticales)
    return vec2(sin(p.x * 6.28318), 0.0) * 0.85;
  }
  if (patternId == 2) {
    // Lluvia o cascada
    float streak = sin(p.x * 5.0 + valueNoise(vec2(p.x * 2.0, p.y * 0.45 - uTime * 0.15)) * 4.0);
    return vec2(streak * 0.65, cos(p.y * 3.0) * 0.25);
  }
  if (patternId == 3 || patternId == 13 || patternId == 22) {
    // Martillado / Martele fino / Fundido en molde
    float n1 = valueNoise(p);
    float n2 = valueNoise(p + vec2(0.17, 0.23));
    return (vec2(n1, n2) - 0.5) * 1.45;
  }
  if (patternId == 5 || patternId == 15) {
    // Laminado con malla / Enrejado
    vec2 g = sin(p * 6.28318);
    return g * 0.55;
  }
  if (patternId == 10 || patternId == 11) {
    // Crackelado / Burbuja
    vec2 cell = fract(p) - 0.5;
    float d = length(cell);
    return normalize(cell + 1e-4) * smoothstep(0.45, 0.05, d);
  }
  // Difusión suave / esmerilado / arenado / opalino / diacroico / biselado
  float nx = valueNoise(p * 1.5) - 0.5;
  float ny = valueNoise(p * 1.5 + vec2(7.1, 3.3)) - 0.5;
  return vec2(nx, ny) * (0.25 + uRoughness);
}

void main() {
  vec2 uv = vUv;
  vec2 centered = uv * 2.0 - 1.0;

  // Distancia al borde para concentrar bisel y aberración cromática perimetral
  vec2 edgeDist = abs(centered);
  float rimMask = smoothstep(0.55, 1.0, max(edgeDist.x, edgeDist.y));

  // Efecto "popote en vaso traslúcido":
  // Simula refracción cilíndrica Snell (n1=1.0 -> n2=uIor) con desplazamiento lateral continuo
  float cylX = clamp(centered.x, -0.98, 0.98);
  float sinThetaI = cylX;
  float sinThetaT = clamp(sinThetaI / max(uIor, 1.01), -0.95, 0.95);
  float strawShift = (sinThetaI - sinThetaT) * uStrawWarp * 0.055;
  float verticalShear = sin(centered.y * 1.5708) * uStrawWarp * 0.012;

  // Normal del bisel + microtextura del tipo de cristal elegido
  vec2 bezelNormal = normalize(centered + 1e-4) * rimMask;
  vec2 micro = glassMicroNormal(uv, uPatternScale, uPatternId);
  vec2 pxScale = vec2(uRefractionPx) / max(uResolution, vec2(1.0));
  vec2 baseOffset = (bezelNormal * 0.85 + micro * 0.55) * pxScale + vec2(strawShift, verticalShear);

  // Aberración cromática en bordes (dispersión R / G / B)
  vec2 chromaDir = bezelNormal * (uChromaEdge * 0.022 + rimMask * uChromaEdge * 0.014);
  vec2 uvR = clamp(uv + baseOffset + chromaDir, 0.001, 0.999);
  vec2 uvG = clamp(uv + baseOffset, 0.001, 0.999);
  vec2 uvB = clamp(uv + baseOffset - chromaDir, 0.001, 0.999);

  float r = texture2D(uTexture, uvR).r;
  float g = texture2D(uTexture, uvG).g;
  float b = texture2D(uTexture, uvB).b;
  vec3 refracted = vec3(r, g, b);

  // Tinte diacroico opcional en borde (patternId == 16)
  if (uPatternId == 16) {
    float angle = atan(centered.y, centered.x);
    vec3 irid = 0.5 + 0.5 * cos(angle + vec3(0.0, 2.1, 4.2));
    refracted = mix(refracted, refracted * (0.75 + 0.5 * irid), rimMask * 0.45);
  }

  // Realce especular direccional en bisel (luz superior izquierda)
  vec2 lightDir = normalize(vec2(-0.65, -0.75));
  float spec = pow(max(dot(normalize(bezelNormal + micro * 0.25 + 1e-4), lightDir), 0.0), 3.0);
  vec3 highlight = vec3(1.0) * (spec * uSpecular * 0.45 * rimMask);

  // Composición con tinte protector para preservar contraste WCAG AA / APCA
  vec3 finalRgb = mix(refracted + highlight, uTintColor.rgb, clamp(uTintColor.a, 0.0, 0.92));
  gl_FragColor = vec4(finalRgb, 1.0);
}
