/**
 * Earlier work & gameplay prototypes — Monster Hunter Wilds audio mods & Terraria Mod.
 *
 * Evidence boundary for MHW: only video titles, publication dates, saved covers,
 * and public Bilibili pages are stated. View counts are historical point-in-time
 * records, always presented with the footnote.
 */

export interface EarlierWork {
  id: string;
  title: string;
  /** Publication date as recorded by the author. */
  date: string;
  /** Weapon category, taken from the author's own title. */
  weapon: string;
  /** Point-in-time playback count from the saved screenshot. */
  plays: string;
  /** True when the author's record was itself approximate ("约"). */
  playsApproximate: boolean;
  href: string;
  /** Bilibili video cover, supplied by the author (materials/monster-hunter). */
  cover: string;
  coverWidth: number;
  coverHeight: number;
}

export interface PrototypeNote {
  title: string;
  game: string;
  date: string;
  stack: string;
  summary: string;
}

export const earlierWork: EarlierWork[] = [
  {
    id: "insect-glaive",
    title: "构式虫棍音效 Mod",
    date: "2025-04-12",
    weapon: "操虫棍",
    plays: "7.4 万",
    playsApproximate: true,
    href: "https://www.bilibili.com/video/BV13Ad8YUECW",
    cover: "/media/mhw-insect-glaive.jpg",
    coverWidth: 1440,
    coverHeight: 809,
  },
  {
    id: "lance",
    title: "拉玛刹长枪音效 Mod",
    date: "2025-03-25",
    weapon: "长枪",
    plays: "2.7 万",
    playsApproximate: true,
    href: "https://www.bilibili.com/video/BV1dnotYHEGg",
    cover: "/media/mhw-lance.jpg",
    coverWidth: 1258,
    coverHeight: 707,
  },
  {
    id: "longsword",
    title: "暗裔剑魔太刀音效 Mod",
    date: "2025-03-22",
    weapon: "太刀",
    plays: "3,597",
    playsApproximate: false,
    href: "https://www.bilibili.com/video/BV1KkXxYRErR",
    cover: "/media/mhw-longsword.jpg",
    coverWidth: 769,
    coverHeight: 432,
  },
];

export const terrariaPrototype: PrototypeNote = {
  title: "薛定谔的蒙眼布（装备机制 Mod）",
  game: "泰拉瑞亚 · tModLoader",
  date: "2025-08",
  stack: "C# · tModLoader API",
  summary:
    "在投入《杀戮尖塔》角色体系之前的一次 C# 玩法原型实验：独立设计与实现「装备特效 + 随机武器切换」规则与程序逻辑，用来验证高随机性战斗节奏的趣味性。",
};

export const earlierIntro =
  "在做大型角色 Mod 之前，我先从重构打击音效和小型机制原型开始。";

export const earlierFootnote =
  "B 站播放数据为发布时可确认的历史记录，非实时数据。";
