/**
 * Automatic font subsetting (spec §5.5, author decision Q3).
 *
 * Requirement: the subset must be produced by the build, with no manually
 * maintained character list. So this script scans the source tree for every
 * character that can reach the screen, plus a safe ASCII/punctuation base,
 * and emits woff2 subsets.
 *
 * Source fonts (both SIL OFL 1.1, i.e. redistributable):
 *   - Noto Sans SC  — the only OFL Chinese family available in this
 *     environment. Used for body text and UI.
 *   - Cascadia Mono — Latin/digits only; it has no CJK coverage, so CJK
 *     monospace text falls back to the body family. Declared after the CJK
 *     family in the stack for that reason.
 *
 * Runs BEFORE `vite build`, so the generated woff2 files are picked up from
 * public/ and the generated CSS is bundled normally.
 *
 * Usage: node scripts/subset-fonts.mjs
 */

import { readFile, writeFile, mkdir, readdir, stat, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, extname } from "node:path";
import subsetFont from "subset-font";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const SRC = join(ROOT, "src");
const OUT_DIR = join(ROOT, "public", "fonts");

/**
 * Where the source fonts live. Overridable so the build is reproducible on a
 * machine with a different font layout; the WOFF2 result is what ships.
 */
const SOURCES = {
  body: {
    env: "FONT_NOTO_SANS_SC",
    candidates: [
      "C:/Windows/Fonts/NotoSansSC-VF.ttf",
      "/mnt/c/Windows/Fonts/NotoSansSC-VF.ttf",
      "/usr/share/fonts/opentype/noto/NotoSansCJKsc-Regular.otf",
      "/usr/share/fonts/truetype/noto/NotoSansSC-Regular.ttf",
    ],
    out: "noto-sans-sc-subset.woff2",
    family: "Noto Sans SC",
    weight: "400 700",
    style: "normal",
  },
  /* Headings. The book/manuscript direction needs a serif; fetched into
     .fonts/ by scripts/fetch-fonts.mjs (SIL OFL 1.1).
     Only the Regular weight is shipped: at heading sizes the browser's
     synthetic bolding is indistinguishable, and one real weight instead of
     two keeps the font payload inside budget. */
  serif: {
    env: "FONT_NOTO_SERIF_SC",
    candidates: [
      ".fonts/NotoSerifSC-Regular.otf",
      "/usr/share/fonts/opentype/noto/NotoSerifCJKsc-Regular.otf",
    ],
    out: "noto-serif-sc-regular-subset.woff2",
    family: "Noto Serif SC",
    weight: "400",
    style: "normal",
  },
  mono: {
    env: "FONT_CASCADIA_MONO",
    candidates: [
      "C:/Windows/Fonts/CascadiaMono.ttf",
      "C:/Windows/Fonts/CascadiaCode.ttf",
      "/mnt/c/Windows/Fonts/CascadiaMono.ttf",
      "/mnt/c/Windows/Fonts/CascadiaCode.ttf",
    ],
    out: "cascadia-mono-subset.woff2",
    family: "Cascadia Mono",
    weight: "400 600",
    style: "normal",
  },
};

/** Characters that must always be present regardless of content scanning. */
const BASE =
  " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
  "[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~" +
  "「」『』（）【】《》、。，．：；！？—…·×→←↑↓↗●◐°/±×÷≈≠≤≥" +
  "　’‘“”";

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

/** Collect every character appearing in the source tree. */
async function collectCharacters() {
  const files = await walk(SRC);
  const chars = new Set(BASE);

  for (const file of files) {
    if (![".vue", ".ts", ".css"].includes(extname(file))) continue;
    const text = await readFile(file, "utf8");
    for (const ch of text) {
      const cp = ch.codePointAt(0);
      // Skip control characters.
      if (cp < 0x20 && ch !== "\n" && ch !== "\t") continue;
      chars.add(ch);
    }
  }
  return [...chars].join("");
}

function resolveSource(spec) {
  const fromEnv = process.env[spec.env];
  if (fromEnv && existsSync(fromEnv)) return fromEnv;
  for (const candidate of spec.candidates) {
    const isAbs = candidate.startsWith("/") || /^[A-Za-z]:[\\/]/.test(candidate);
    const abs = isAbs ? candidate : join(ROOT, candidate);
    if (existsSync(abs)) return abs;
  }
  return null;
}

const text = await collectCharacters();
console.log(`[fonts] scanning source: ${text.length} unique characters`);

// Clear previously generated faces first: when a face is removed from
// SOURCES (or a subset shrinks), the old file must not keep shipping.
await rm(OUT_DIR, { recursive: true, force: true });
await mkdir(OUT_DIR, { recursive: true });

const css = [];
let anyProduced = false;

for (const [key, spec] of Object.entries(SOURCES)) {
  const source = resolveSource(spec);

  if (!source) {
    console.warn(
      `[fonts] ${key}: source font not found. Run \`npm run fetch-fonts\` ` +
        `(or set ${spec.env}). Falling back to the system stack for this face.`,
    );
    continue;
  }

  const input = await readFile(source);
  const subset = await subsetFont(input, text, { targetFormat: "woff2" });
  await writeFile(join(OUT_DIR, spec.out), subset);

  const before = (await stat(source)).size;
  console.log(
    `[fonts] ${key}: ${(before / 1024 / 1024).toFixed(1)} MB -> ` +
      `${(subset.length / 1024).toFixed(1)} KB  (${spec.out})`,
  );

  css.push(
    `@font-face {
  font-family: "${spec.family}";
  font-style: ${spec.style};
  font-weight: ${spec.weight};
  font-display: swap;
  src: url("/fonts/${spec.out}") format("woff2");
}`,
  );
  anyProduced = true;
}

if (!anyProduced) {
  console.warn("[fonts] no fonts produced; relying on the fallback stack");
}

const banner = `/* GENERATED by scripts/subset-fonts.mjs — do not edit by hand.
   Subset automatically from the source tree on every build (spec §5.5). */\n`;

await writeFile(join(SRC, "styles", "fonts.css"), banner + css.join("\n\n") + "\n");
console.log(`[fonts] wrote src/styles/fonts.css (${css.length} face(s))`);
