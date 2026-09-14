/**
 * Earlier work — Monster Hunter Wilds audio mods.
 *
 * Evidence boundary (PORTFOLIO_CONTEXT.md §4): the only admissible facts are
 * the video titles, publication dates, the saved screenshots, and the public
 * Bilibili pages. The author cannot recall the production process, so there
 * is deliberately NO description of tools, audio processing, file formats or
 * reverse engineering anywhere in this file — and none may be added.
 *
 * The monster-hunter images are the author's own Bilibili video covers, so
 * they represent the works accurately. They remain historical records, not
 * marketing artwork.
 *
 * View counts are point-in-time records captured by the author, not live
 * figures. The UI must always present them with the historical footnote.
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

export const earlierIntro = "在做角色 Mod 之前，我先从改声音开始。";

export const earlierFootnote =
  "播放数据为发布时可确认的历史记录，非实时数据。";
