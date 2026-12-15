import type { HeroCopy, HeroSlide, HeroStat } from "./types";

export { identity, links } from "./about";

/**
 * Hero copy — bridges the author's independent game Mod work with full-stack
 * software engineering while keeping the restrained, concrete voice.
 */
export const heroCopy: HeroCopy = {
  lead: "做《杀戮尖塔》角色 Mod，也写全栈工程。",
  method: "引擎不给的能力，就自己补上；引擎换代了，就重新解一遍。",
  span: "从 7.4 万播放的音效原型，到 3 万+ 订阅的角色体系与 13 个商业站点交付。",
  roles: "游戏玩法与客户端研发 · 战斗/系统策划 · Web 全栈开发",
};

/**
 * Hero fact strip — every figure verified against Steam Workshop records,
 * local source trees, and the author's resumes (2026.12).
 */
export const heroStats: HeroStat[] = [
  {
    value: "30,000+",
    label: "累计 Mod 订阅",
    evidence: "4 款已发布 STS 角色 Mod 累计订阅（18,000+ / 7,000+ / 4,000+ / 500+，88%–94% 好评）",
  },
  {
    value: "5",
    label: "套角色 Mod 体系",
    evidence: "4 款已发布（STS1/2 斥罪与霍尔海雅）+ 1 款开发中原型（STS2 凛御银灰）",
  },
  {
    value: "13",
    label: "个商业站点交付",
    evidence: "2025.09 – 2026.08 重庆宝时雨科技有限公司独立承担全栈研发与运维",
  },
  {
    value: "8",
    label: "个公开工程仓库",
    evidence: "4 款 STS Mod + EasyChat + ChirpchumpBlog + MusicPlayer + 本站源码",
  },
];

/** Selectable in-game plates for the Hero showcase (all 3 STS2 characters). */
export const heroSlides: HeroSlide[] = [
  {
    id: "penance",
    tab: "斥罪 · 尖塔 2",
    figure: {
      src: "/media/sts2-penance-gameplay.jpg",
      alt: "《杀戮尖塔 2》斥罪 Mod 的实机战斗画面，可见角色模型、屏障条与专属卡牌。",
      width: 1440,
      height: 807,
      caption: "杀戮尖塔 2 · 斥罪，实机画面（4,000+ 订阅 · 92% 好评）",
    },
  },
  {
    id: "hoolheyak",
    tab: "霍尔海雅 · 尖塔 2",
    figure: {
      src: "/media/sts2-hoolheyak-gameplay.jpg",
      alt: "《杀戮尖塔 2》霍尔海雅 Mod 的实机战斗画面，可见念写相机遗物、自定义能量球与专属卡牌。",
      width: 1440,
      height: 809,
      caption: "杀戮尖塔 2 · 霍尔海雅，实机画面（含念写相机与跨色预设）",
    },
  },
  {
    id: "silverash",
    tab: "凛御银灰 · 原型",
    figure: {
      src: "/media/sts2-silverash-select.jpg",
      alt: "《杀戮尖塔 2》凛御银灰角色原型的选人界面，展示双皮 Spine 模型切换与初始遗物。",
      width: 1440,
      height: 809,
      caption: "杀戮尖塔 2 · 凛御银灰，多角色框架复用原型（开发中）",
    },
  },
];
