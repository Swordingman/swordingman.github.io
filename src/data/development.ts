/**
 * In Development content — STS2 Ho'olheyak.
 *
 * Status discipline (author requirement, PORTFOLIO_CONTEXT.md §3.4): the
 * three groups below are strictly separated and must never be merged or
 * softened. "计划中" items are things the author explicitly confirmed as
 * future work; nothing here is inferred from the source tree.
 *
 * Every entry below was checked against the repository during the phase-1
 * audit. Where a feature is disabled rather than missing (the commented-out
 * encounters and event), it is listed under 计划中 because the author
 * confirmed those will be built on the STS1 template.
 */

export interface DevelopmentGroup {
  id: "done" | "wip" | "planned";
  /** Group heading, e.g. "已完成". */
  title: string;
  /** One line explaining what this group means. */
  caption: string;
  items: string[];
}

export interface Commit {
  hash: string;
  date: string;
  /** Commit subject, translated from the original Chinese message. */
  subject: string;
  /** The original message, kept verbatim. */
  original: string;
}

export const developmentGroups: DevelopmentGroup[] = [
  {
    id: "done",
    title: "已完成",
    caption: "源码中已经存在并接入的部分。",
    items: [
      "工程骨架与双分支构建",
      "相位系统架构（六相位互斥）",
      "变量子系统（α–ω 符号）",
      "观星机制",
      "3 套皮肤",
    ],
  },
  {
    id: "wip",
    title: "进行中",
    caption: "已经开始、尚未收尾的部分。",
    items: [
      "更多卡牌设计",
      "3 个事件与 2 个怪物",
      "中文本地化收尾",
      "英文本地化（待中文全部完成后添加）",
    ],
  },
  {
    id: "planned",
    title: "计划中",
    caption: "已确认要做、目前尚未开始的部分。",
    items: [
      "2 个遭遇战（按杀戮尖塔 1 的模板制作）",
      "怪物场景资源",
      "挑战与难度界面",
    ],
  },
];

/**
 * Real commit history. Five commits, 2026-09-07 → 2026-09-09.
 * `original` is the author's own message, unedited.
 */
export const commits: Commit[] = [
  {
    hash: "bf0ab43",
    date: "2026-09-07",
    subject: "提交初始架构",
    original: "提交初始架构",
  },
  {
    hash: "d86be6c",
    date: "2026-09-07",
    subject: "重构相位机制的实现方法",
    original: "重构了相位机制的实现方法",
  },
  {
    hash: "16f5e35",
    date: "2026-09-07",
    subject: "优化观星逻辑并修 bug",
    original: "优化观星逻辑，并修改了bug",
  },
  {
    hash: "e00f901",
    date: "2026-09-08",
    subject: "修改大量本地化文本",
    original: "修改了大量本地化文本语言",
  },
  {
    hash: "c5b7a84",
    date: "2026-09-09",
    subject: "进行资源管理",
    original: "进行了资源管理",
  },
];

/** Authorised verbatim quote (B4 / Q-7), shown as a real commit record. */
export const authorQuote = {
  text: "又一次修复了小酌一杯。代码之神保佑我最后一次修复这卡吧！",
  hash: "82f5c8b",
  note: "杀戮尖塔 1 · 斥罪 Mod 的开发记录",
};

/**
 * Screenshots for the in-development section. No gameplay capture exists yet,
 * so these show the character-select screen and the three skins.
 *
 * `alt` is written from each file's role, not from looking at the pixels.
 */
export const devFigures = [
  {
    src: "/media/sts2-hoolheyak-select.jpg",
    alt: "《杀戮尖塔 2》霍尔海雅 Mod 的角色选择界面。",
    width: 1440,
    height: 808,
  },
  {
    src: "/media/sts2-hoolheyak-skins.jpg",
    alt: "霍尔海雅的三套皮肤并排展示的画面。",
    width: 1440,
    height: 807,
  },
];

export const devRepo = {
  label: "GitHub",
  href: "https://github.com/Swordingman/STS2_HoolheyakMod",
};
