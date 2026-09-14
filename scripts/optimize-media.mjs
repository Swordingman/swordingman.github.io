/**
 * Optimise the author's screenshots for the web.
 *
 * `materials/` holds full-resolution captures — the Slay the Spire 1 PNGs are
 * ~3–4 MB each, which would blow the page budget several times over. This
 * script downscales anything wider than the largest slot it can appear in and
 * re-encodes as JPEG.
 *
 * Implementation notes:
 *  - There is no image toolchain inside this WSL environment, but the Windows
 *    side has System.Drawing.
 *  - Windows' PowerShell mangles non-ASCII paths coming from WSL, and passing
 *    arguments through bash -> PowerShell -Command is quoting-fragile. So the
 *    whole script is generated into an ASCII-only scratch file with every path
 *    baked in as a literal, then run with -File.
 *
 * Run: npm run media:optimize
 */

import { mkdir, copyFile, readdir, rm, writeFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join, basename } from "node:path";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const MEDIA = join(ROOT, "public", "media");

/** Largest rendered width for any slot on the site. */
const MAX_WIDTH = 1440;
const QUALITY = 82;

const STAGE_WSL = "/mnt/d/Projects/DSH/MyWeb/.imgtmp";
const STAGE_WIN = "D:\\Projects\\DSH\\MyWeb\\.imgtmp";

/**
 * Kept as-is: the barrier close-up is already 207×45, and the avatar is small
 * enough that re-encoding would only cost quality.
 */
const SKIP = new Set(["sts2-penance-barrier.jpg", "avatar.jpg"]);

function psScript(jobs) {
  const lines = [
    "Add-Type -AssemblyName System.Drawing",
    "$ErrorActionPreference = 'Stop'",
    `$maxW = ${MAX_WIDTH}`,
    `$q = ${QUALITY}`,
    "$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }",
    "function Convert-One($src, $dst) {",
    "  $img = [System.Drawing.Image]::FromFile($src)",
    "  $w = $img.Width; $h = $img.Height",
    "  if ($w -gt $maxW) { $h = [int][Math]::Round($h * $maxW / $w); $w = $maxW }",
    "  $bmp = New-Object System.Drawing.Bitmap($w, $h)",
    "  $g = [System.Drawing.Graphics]::FromImage($bmp)",
    "  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic",
    "  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality",
    "  $g.DrawImage($img, 0, 0, $w, $h)",
    "  $params = New-Object System.Drawing.Imaging.EncoderParameters(1)",
    "  $params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $q)",
    "  $bmp.Save($dst, $codec, $params)",
    "  $g.Dispose(); $bmp.Dispose(); $img.Dispose()",
    "  Write-Output \"$w x $h\"",
    "}",
  ];
  for (const { src, dst } of jobs) {
    lines.push(`Convert-One '${src}' '${dst}'`);
  }
  return lines.join("\n");
}

await rm(STAGE_WSL, { recursive: true, force: true });
await mkdir(STAGE_WSL, { recursive: true });

const files = (await readdir(MEDIA)).filter((f) => !SKIP.has(f));
const jobs = [];
const plan = [];

for (const file of files) {
  const src = join(MEDIA, file);
  const before = (await stat(src)).size;

  // Stage under an ASCII name so PowerShell never sees a non-ASCII path.
  const staged = "in_" + file.replace(/[^A-Za-z0-9._-]/g, "_");
  const outName = basename(file).replace(/\.(png|jpg|jpeg)$/i, "") + ".jpg";
  const stagedOut = "out_" + outName;

  await copyFile(src, join(STAGE_WSL, staged));
  jobs.push({ src: join(STAGE_WIN, staged), dst: join(STAGE_WIN, stagedOut) });
  plan.push({ file, outName, before, src });
}

const scriptWsl = join(STAGE_WSL, "run.ps1");
await writeFile(scriptWsl, psScript(jobs), "utf8");

let savedBefore = 0;
let savedAfter = 0;

try {
  const out = execFileSync(
    "powershell.exe",
    ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", join(STAGE_WIN, "run.ps1")],
    { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
  );
  const dims = out.trim().split(/\r?\n/).map((l) => l.trim());
  const errs = String(out).match(/Exception|Error/gi);

  for (let i = 0; i < plan.length; i++) {
    const { file, outName, before, src } = plan[i];
    savedBefore += before;
    const produced = join(STAGE_WSL, "out_" + outName);

    if (!existsSync(produced)) {
      savedAfter += before;
      console.warn(`[media] ${file}: no output; kept original`);
      continue;
    }

    await copyFile(produced, join(MEDIA, outName));
    if (outName !== file) await rm(src, { force: true });

    const after = (await stat(join(MEDIA, outName))).size;
    savedAfter += after;
    const pct = (((before - after) / before) * 100).toFixed(0);
    console.log(
      `[media] ${file} -> ${outName}  ${(before / 1024).toFixed(0)}K -> ${(after / 1024).toFixed(0)}K (-${pct}%)  ${dims[i] ?? ""}`,
    );
  }
} catch (err) {
  console.error("[media] PowerShell failed:", err.stdout || err.message);
  process.exitCode = 1;
}

await rm(STAGE_WSL, { recursive: true, force: true });

console.log(
  `\n[media] total ${(savedBefore / 1024 / 1024).toFixed(1)} MB -> ${(savedAfter / 1024 / 1024).toFixed(1)} MB`,
);
