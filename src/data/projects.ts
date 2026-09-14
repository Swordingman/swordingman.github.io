import type { Project } from "./types";

/**
 * Selected work — every number below was machine-verified in phase 1 by
 * classifying source files, not copied from a README. Where the README
 * disagrees, the verified figure is used and the discrepancy is noted in
 * `evidence`.
 *
 * Terminology (spec §7): "N 个 Power 效果" counts Power classes. It is
 * deliberately NOT written as "N 个能力", which would collide with the card
 * type 能力牌 (STS2 Penance has 19 of those).
 *
 * Screenshots live in public/media/ and are copied there from the author's
 * materials/ folder by scripts/sync-media.mjs.
 *
 * `alt` text is written from each capture's filename/role, not from looking
 * at the pixels — this agent cannot view images. Wording may need a
 * correction pass by the author.
 */
export const projects: Project[] = [
  {
    id: "sts2-penance",
    status: "done",
    year: "2026",
    character: "斥罪",
    game: "杀戮尖塔 2",
    summary:
      "把《明日方舟》的叙拉古法官带进尖塔 2，并解决同一款游戏两套 API 并存带来的问题：一个 Mod，要同时活在正式版和测试版上。",
    facts: [
      { value: "101", label: "张卡牌", evidence: "逐文件分类：29 攻 / 43 技 / 19 能力牌 / 10 诅咒" },
      { value: "31", label: "个 Power 效果", evidence: "PenanceModCore/Powers 下 31 个 .cs，无抽象基类" },
      { value: "5", label: "场事件", evidence: "PenanceModCore/Events 下 5 个类，与三语言本地化键数一致" },
      { value: "3", label: "种语言", evidence: "PenanceMod/localization/ 下 zhs / eng / rus" },
    ],
    highlights: [
      {
        lead: "双分支加载器",
        body: "运行时不读版本号，而是探测游戏 API 的方法签名，再加载对应的实现程序集。",
      },
      {
        lead: "多人联机",
        body: "逐玩家同步角色皮肤，让每个玩家看到自己选的那一套。",
      },
      {
        lead: "构建管线",
        body: ".NET 9 + Godot 4.5.1，构建后自动导出资源包并部署。",
      },
    ],
    meta: [
      { label: "引擎", value: ".NET 9 · Godot 4.5.1 Mono" },
      { label: "规模", value: "101 张卡牌 · 31 个 Power 效果" },
      { label: "语言", value: "简体中文 · 英文 · 俄文" },
    ],
    figures: [
      {
        src: "/media/sts2-penance-gameplay.jpg",
        alt: "《杀戮尖塔 2》斥罪 Mod 的实机战斗画面。",
        width: 1440,
        height: 807,
        caption: "实机画面",
      },
    ],
    repo: { label: "GitHub", href: "https://github.com/Swordingman/STS2-PenanceMod" },
    featured: true,
  },
  {
    id: "sts1-penance",
    status: "done",
    year: "2026",
    character: "斥罪",
    game: "杀戮尖塔 1",
    summary: "原版没有「屏障」这个概念，所以只能拦住伤害管线，自己算抵扣。",
    facts: [
      { value: "90", label: "张卡牌", evidence: "91 个 .java − 1 个抽象基类；30 攻 / 35 技 / 15 能力牌 / 10 诅咒" },
      { value: "13", label: "件遗物", evidence: "14 个 .java − 1 个抽象基类；与 RelicStrings 键数一致" },
      { value: "27", label: "个 Power 效果", evidence: "28 个 .java − 1 个抽象基类" },
    ],
    highlights: [
      {
        lead: "手写伤害抵扣",
        body: "拦截 AbstractPlayer.damage，把插入点定位到格挡扣完、血量未扣之间。",
      },
      { lead: "自绘血条", body: "在原版血条之上手绘一条屏障条。" },
      { lead: "写入教程", body: "把踩过的坑整理成 spine38 导入教程，随仓库发布。" },
    ],
    meta: [
      { label: "引擎", value: "Java 8 · Maven · ModTheSpire" },
      { label: "规模", value: "90 张卡牌 · 13 件遗物" },
      { label: "语言", value: "简体中文 · 英文 · 韩文" },
    ],
    figures: [
      {
        src: "/media/sts1-penance-gameplay.jpg",
        alt: "《杀戮尖塔 1》斥罪 Mod 的实机演示画面。",
        width: 1440,
        height: 810,
      },
    ],
    repo: { label: "GitHub", href: "https://github.com/Swordingman/thePenance" },
  },
  {
    id: "sts1-hoolheyak",
    status: "done",
    year: "2026",
    character: "霍尔海雅",
    game: "杀戮尖塔 1",
    summary: "六个互斥的占星相位，和一套让玩家在现场选择运算方式的卡牌系统。",
    facts: [
      { value: "82", label: "张卡牌", evidence: "83 个 .java − 1 个抽象基类；31 攻 / 31 技 / 14 能力牌 / 6 相位牌" },
      { value: "34", label: "个 Power 效果", evidence: "28 个常规 + 6 个相位，与 PowerStrings 键数一致" },
      { value: "16", label: "件遗物", evidence: "17 个 .java − 1 个抽象；15 件注册 + 1 件仅由事件给予" },
    ],
    highlights: [
      {
        lead: "六相位状态机",
        body: "切换时先清空全部旧相位再施加新相位，从架构上保证同时只有一个相位生效。",
      },
      {
        lead: "全屏极光效果",
        body: "生命周期由游戏状态驱动，没有固定时长；相位消失时自行淡出。",
      },
      { lead: "变量抉择系统", body: "卡牌让玩家从 α / β / ω 中现场选择效果。" },
      {
        lead: "假死与全队复活的 Boss",
        body: "分身被打倒后进入复活倒计时；若本体先死，整队一起倒下。",
      },
    ],
    meta: [
      { label: "引擎", value: "Java 8 · Maven · ModTheSpire" },
      { label: "规模", value: "82 张卡牌 · 34 个 Power 效果" },
      { label: "语言", value: "简体中文 · 英文" },
    ],
    figures: [
      {
        src: "/media/sts1-hoolheyak-phase.jpg",
        alt: "《杀戮尖塔 1》霍尔海雅 Mod 的相位效果演示。",
        width: 1440,
        height: 810,
      },
    ],
    repo: { label: "GitHub", href: "https://github.com/Swordingman/Hoolheyak" },
  },
];
