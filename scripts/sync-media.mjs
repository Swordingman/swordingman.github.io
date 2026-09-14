/**
 * Sync the author's screenshots from `materials/` into `public/media/`.
 *
 * `materials/` is the author's own folder and is read-only for this project,
 * so the files are copied rather than referenced. Filenames are normalised to
 * ASCII so they survive URL encoding and any future host.
 *
 * Run after replacing any image in materials/:  npm run media
 */

import { mkdir, copyFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const SRC = join(ROOT, "..", "materials");
const OUT = join(ROOT, "public", "media");

/** source path (relative to materials/) -> destination filename */
const FILES = {
  // Identity
  "Chirpchump.jpg": "avatar.jpg",

  // Slay the Spire 2 · Penance
  "STS2斥罪/竖构封面图.png": "sts2-penance-cover.png",
  "STS2斥罪/实机截图.jpg": "sts2-penance-gameplay.jpg",
  "STS2斥罪/屏障条特写.jpg": "sts2-penance-barrier.jpg",
  "STS2斥罪/选择界面.jpg": "sts2-penance-select.jpg",
  "STS2斥罪/三皮肤同框.jpg": "sts2-penance-skins.jpg",

  // Slay the Spire 2 · Ho'olheyak
  "STS2霍尔海雅/选择界面.jpg": "sts2-hoolheyak-select.jpg",
  "STS2霍尔海雅/三皮肤同框.jpg": "sts2-hoolheyak-skins.jpg",

  // Slay the Spire 1 · Penance
  "STS1斥罪/游戏实机演示.png": "sts1-penance-gameplay.png",
  "STS1斥罪/角色选择界面.png": "sts1-penance-select.png",

  // Slay the Spire 1 · Ho'olheyak
  "STS1霍尔海雅/实机界面.jpg": "sts1-hoolheyak-gameplay.jpg",
  "STS1霍尔海雅/相位演示.png": "sts1-hoolheyak-phase.png",
  "STS1霍尔海雅/角色选择界面.png": "sts1-hoolheyak-select.png",

  // Monster Hunter Wilds — video covers
  "monster-hunter/Insect-Glaive.jpg": "mhw-insect-glaive.jpg",
  "monster-hunter/Lance.jpg": "mhw-lance.jpg",
  "monster-hunter/Longsword.jpg": "mhw-longsword.jpg",
};

await mkdir(OUT, { recursive: true });

let copied = 0;
const missing = [];

for (const [from, to] of Object.entries(FILES)) {
  const src = join(SRC, from);
  if (!existsSync(src)) {
    missing.push(from);
    continue;
  }
  await copyFile(src, join(OUT, to));
  copied++;
}

console.log(`[media] copied ${copied}/${Object.keys(FILES).length} files -> public/media/`);
if (missing.length) {
  console.warn(`[media] missing from materials/:\n  - ${missing.join("\n  - ")}`);
  console.warn("[media] the site falls back to its no-image layout for those slots");
}
