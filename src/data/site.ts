import type { HeroCopy, HeroStat } from "./types";

// Identity lives in about.ts so the About section and the header share one
// source; re-exported here for the components that already import it.
export { identity, links } from "./about";

/**
 * Hero copy — candidate A merged with its closing line (Q-4, spec §8.1).
 */
export const heroCopy: HeroCopy = {
  lead: "做《杀戮尖塔》角色 Mod。",
  method: "引擎不给的能力，就自己补上；引擎换代了，就重新解一遍。",
  span: "从替换音效，到一整套角色系统。",
};

/**
 * Hero fact strip — every figure verified in phase 1.
 *
 * Note on "3 个公开仓库": Q-1 restricts this to the three repositories whose
 * public state was actually confirmed. The fourth (STS2_HoolheyakMod) is not
 * counted. The author also authorised dropping this item entirely if it does
 * not earn its place; it is kept because it is a distinct, verifiable fact,
 * not to pad the row to four.
 */
export const heroStats: HeroStat[] = [
  {
    value: "4",
    label: "个角色 Mod",
    evidence: "杀戮尖塔 1 / 2 × 斥罪 / 霍尔海雅 — 4 个本地项目目录",
  },
  {
    value: "2025",
    label: "起",
    evidence: "Monster Hunter Wilds 音效 Mod 发布年份（作者确认 A1）",
  },
  {
    value: "2",
    label: "个游戏",
    evidence: "《杀戮尖塔》与《怪物猎人：荒野》",
  },
  {
    value: "3",
    label: "个公开仓库",
    evidence:
      "thePenance / Hoolheyak / STS2-PenanceMod — GitHub API 已确认公开（Q-1）",
  },
];
