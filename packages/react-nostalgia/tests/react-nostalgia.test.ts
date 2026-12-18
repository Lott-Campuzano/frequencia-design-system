/**
 * Pruebas estructurales y de contrato para react-nostalgia:
 * - Aviso explícito de que `motion` es exclusivo de React en README y docs
 * - Existencia de los 4 hooks (useFractal, useBokeh, usePigmento, useSerifa)
 * - Existencia de los 13 componentes, soporte de estados, --ui-opacity / --ui-radius / --ui-radius-media
 * - Aislamiento de versionado respecto a La Freqüencia
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { resolveComponentState } from "../src/types.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

let passed = 0;
function test(name: string, fn: () => void) {
  try {
    fn();
    passed += 1;
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

console.log("=== React Nostalgia — Pruebas de Contratos, Hooks y Componentes ===\n");

test("1. README documenta explícitamente que motion (Framer Motion) es exclusivo de React", () => {
  const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
  assert.ok(/motion.*exclusivo de react/i.test(readme), "Falta aviso explícito de motion exclusivo de React");
  assert.ok(readme.includes("nostalgia-css"), "Debe referenciar nostalgia-css para proyectos sin React");
});

test("2. Los 4 hooks requeridos existen y conectan con los motores de nostalgia-ui", () => {
  for (const hook of ["useFractal.ts", "useBokeh.ts", "usePigmento.ts", "useSerifa.ts"]) {
    const file = path.join(ROOT, "src/hooks", hook);
    assert.ok(fs.existsSync(file), `Falta hook: ${hook}`);
    const content = fs.readFileSync(file, "utf8");
    assert.ok(content.includes("@lott-campuzano/nostalgia-ui"), `Hook ${hook} debe consumir el core`);
  }
});

test("3. Los 13 componentes existen y propagan --ui-opacity / --ui-radius / --ui-radius-media", () => {
  const components = [
    "Navbar.tsx",
    "PlayerBar.tsx",
    "SurfaceCard.tsx",
    "Drawer.tsx",
    "Modal.tsx",
    "Media.tsx",
    "Avatar.tsx",
    "Embed.tsx",
    "Button.tsx",
    "Input.tsx",
    "Slider.tsx",
    "Badge.tsx",
    "List.tsx",
  ];
  for (const comp of components) {
    const full = path.join(ROOT, "src/components", comp);
    assert.ok(fs.existsSync(full), `Falta componente ${comp}`);
    const src = fs.readFileSync(full, "utf8");
    assert.ok(src.includes("data-state="), `${comp} debe exponer data-state`);
  }

  for (const mediaComp of ["Media.tsx", "Avatar.tsx", "Embed.tsx", "PlayerBar.tsx"]) {
    const src = fs.readFileSync(path.join(ROOT, "src/components", mediaComp), "utf8");
    assert.ok(src.includes("--ui-radius-media"), `${mediaComp} debe respetar --ui-radius-media`);
  }

  for (const glassComp of ["Navbar.tsx", "Drawer.tsx", "Modal.tsx", "SurfaceCard.tsx", "PlayerBar.tsx"]) {
    const src = fs.readFileSync(path.join(ROOT, "src/components", glassComp), "utf8");
    assert.ok(src.includes("--ui-opacity"), `${glassComp} debe respetar --ui-opacity`);
  }
});

test("4. resolveComponentState cubre la jerarquía de estados y versionado está desacoplado", () => {
  assert.equal(resolveComponentState({}), "default");
  assert.equal(resolveComponentState({ disabled: true, loading: true }), "disabled");
  assert.equal(resolveComponentState({ loading: true }), "loading");
  assert.equal(resolveComponentState({ error: "Error" }), "error");
  assert.equal(resolveComponentState({ empty: true }), "empty");
  assert.equal(resolveComponentState({ state: "focus-visible" }), "focus-visible");

  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  assert.ok(!String(pkg.version).startsWith("3."), "react-nostalgia no debe heredar versión v3.x");
});

console.log(`\nResumen react-nostalgia: ${passed} pruebas aprobadas.`);
if (process.exitCode && process.exitCode !== 0) {
  process.exit(process.exitCode);
}
