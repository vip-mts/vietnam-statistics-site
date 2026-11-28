// VietStat Atlas — entry program for the make.fun national statistics site bounty.
//
// Copies app/ and screenshots/ from this repository into the output
// directory and writes dossier.json there, built with buildDossier
// from vendor/makefun-frontend.ts. Run with Node 22.18 or later:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// Without MAKEFUN_OUTPUT_DIR the output directory is /output.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  app_max_files: 993,
  app_max_bytes: 16 * 1024 * 1024,
  app_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(repoRoot, name);
  const to = join(outDir, name);
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree("app");
copyTree("screenshots");

const dossier = buildDossier(outDir, caps);
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("wrote " + join(outDir, "dossier.json") + " (" + dossier.length + " bytes)");

// Verify the output is complete before reporting success: the grader
// treats a missing index or dossier as a broken entry, so fail loudly
// here instead of exiting 0 with a partial output directory.
const indexPath = join(outDir, "app", "index.html");
if (!existsSync(indexPath)) {
  throw new Error("output is missing app/index.html: " + indexPath);
}
const shotCount = readdirSync(join(outDir, "screenshots")).filter((f) =>
  /\.(png|jpe?g)$/i.test(f),
).length;
if (shotCount < 3 || shotCount > 4) {
  throw new Error("expected 3 or 4 screenshots, found " + shotCount);
}
if (!existsSync(join(outDir, "dossier.json"))) {
  throw new Error("dossier.json was not written to " + outDir);
}
console.log(
  "verified output: " +
    shotCount +
    " screenshot(s), app/index.html present, dossier.json present",
);
