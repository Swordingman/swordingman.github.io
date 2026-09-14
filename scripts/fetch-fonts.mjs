/**
 * Fetch the source font files used by scripts/subset-fonts.mjs.
 *
 * The subsetter needs full font binaries, which are far too large to keep in
 * the repository (Noto Serif SC is ~12 MB per weight). They are cached in
 * `.fonts/` and reused across builds; run this only when the cache is cold.
 *
 * Both families are SIL OFL 1.1, so the woff2 subsets they produce are
 * redistributable.
 *
 * Usage: node scripts/fetch-fonts.mjs
 */

import { mkdir, writeFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const CACHE = join(ROOT, ".fonts");

// raw.githubusercontent.com is markedly faster than the github.com/raw
// redirect in this environment (~2.7 MB/s vs ~0.06 MB/s).
const BASE = "https://raw.githubusercontent.com/notofonts/noto-cjk/main";

export const FONT_FILES = [
  {
    file: "NotoSerifSC-Regular.otf",
    url: `${BASE}/Serif/SubsetOTF/SC/NotoSerifSC-Regular.otf`,
  },
  {
    file: "NotoSerifSC-Bold.otf",
    url: `${BASE}/Serif/SubsetOTF/SC/NotoSerifSC-Bold.otf`,
  },
];

/** Local system fonts that ship with the OS; no download needed. */
export const SYSTEM_FONTS = {
  sans: ["/mnt/c/Windows/Fonts/NotoSansSC-VF.ttf", "/usr/share/fonts/opentype/noto/NotoSansCJKsc-Regular.otf"],
  mono: ["/mnt/c/Windows/Fonts/CascadiaMono.ttf", "/mnt/c/Windows/Fonts/CascadiaCode.ttf"],
};

async function download(spec) {
  const dest = join(CACHE, spec.file);
  if (existsSync(dest) && (await stat(dest)).size > 100_000) {
    return { ...spec, path: dest, cached: true };
  }

  try {
    const res = await fetch(spec.url, { redirect: "follow" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(dest, buf);
    return { ...spec, path: dest, cached: false, bytes: buf.length };
  } catch (err) {
    return { ...spec, path: null, error: String(err) };
  }
}

await mkdir(CACHE, { recursive: true });

for (const spec of FONT_FILES) {
  const r = await download(spec);
  if (r.path) {
    console.log(
      `[fonts] ${spec.file}: ${r.cached ? "cached" : `downloaded ${(r.bytes / 1024 / 1024).toFixed(1)} MB`}`,
    );
  } else {
    console.warn(`[fonts] ${spec.file}: unavailable (${r.error}) — serif will fall back`);
  }
}
