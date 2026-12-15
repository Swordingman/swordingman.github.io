import type { Fact, Figure } from "./types";

/**
 * In Development content — STS2 SilverAsh (凛御银灰).
 *
 * Status discipline: the three groups below are strictly separated and never
 * merged or softened. Verified directly against STS2_SilverAsh/README.md,
 * local source file counts, and the 2026-12 resumes.
 */

export interface DevelopmentGroup {
  id: "done" | "wip" | "planned";
  /** Group heading, e.g. "已完成". */
  title: string;
  /** One line explaining what this group means. */
  caption: string;
  items: string[];
}

export interface Milestone {
  date: string;
  tag: string;
  subject: string;
}

export const developmentProject = {
  character: "凛御银灰",
  game: "杀戮尖塔 2",
  codeName: "STS2_SilverAsh",
  updated: "框架复用原型 · 2026.09 – 2026.11",
  summary:
    "霍尔海雅正式版上线后，将双分支 Loader、Spine GDExtension 与共用 PCK 构建管线抽离复用，快速落地第三套原创角色体系。围绕「投资（入场成长）」「周旋（抽弃牌堆调度）」与「开放性开局」探索手牌运营与节奏博弈。",
};

export const devFacts: Fact[] = [
  { value: "89", label: "张卡牌已实现", evidence: "SilverAshModCore/Cards 下 89 个 .cs 文件" },
  { value: "26", label: "个 Power 效果", evidence: "SilverAshModCore/Powers 下 26 个 .cs 文件" },
  { value: "5", label: "件遗物", evidence: "SilverAshModCore/Relics 下 5 个 .cs 文件" },
  { value: "2", label: "套 Spine 外观", evidence: "原皮与一皮 Spine 骨骼接入，选人页可切换" },
];

export const developmentGroups: DevelopmentGroup[] = [
  {
    id: "done",
    title: "已完成",
    caption: "源码中已落地并通过 Beta 冒烟测试的部分。",
    items: [
      "复用双分支 Loader 与共用 PCK 构建管线（Stable / Beta 同目录适配）",
      "89 张卡牌、26 个 Power 效果、5 件遗物核心玩法逻辑",
      "「投资 / 周旋 / 寒冷 / 奇巧 / 远见 / 奇迹」机制与结算规则",
      "原皮与一皮双 Spine 模型接入及本机偏好保存",
      "Beta v0.113.1+ 游戏内战斗与构筑冒烟测试",
    ],
  },
  {
    id: "wip",
    title: "进行中",
    caption: "已经跑通核心框架、正在持续迭代的部分。",
    items: [
      "手牌运营节奏与「开放性开局」数值平衡调优",
      "先古牌「真卫式」获取入口与构筑闭环完善",
      "补齐专属卡图、能力与遗物图标（当前用引擎内置占位图验证玩法）",
    ],
  },
  {
    id: "planned",
    title: "计划中",
    caption: "待核心数值定型后推进的阶段。",
    items: [
      "专属事件、挑战选项与开局预设卡组",
      "中 / 英 / 俄三语本地化整理",
      "Stable 正式版全流程验收与 Steam 创意工坊发布",
    ],
  },
];

/** Recent verified cross-project milestones across the STS2 Mod line (2026.09 – 2026.11). */
export const milestones: Milestone[] = [
  {
    date: "2026-09-26",
    tag: "STS2 斥罪",
    subject: "上线战斗数值驱动的三态动态 Spine 待机动画（c507067）",
  },
  {
    date: "2026-11-03",
    tag: "STS2 霍尔海雅",
    subject: "完成基础版本并补全俄语本地化，上线 Steam 创意工坊（147a890 / 1c537cd）",
  },
  {
    date: "2026-11-17",
    tag: "双作联动更新",
    subject: "斥罪实装苦修之章 5 项挑战；霍尔海雅新增念写相机与 6 套可叠加预设（be69423 / 9b76cae）",
  },
  {
    date: "2026-11-25",
    tag: "工具链 & 银灰",
    subject: "落地 Python .NET API Diff 工具链，完成凛御银灰 89 张卡牌原型冒烟测试",
  },
];

/** Authorised verbatim quote, shown as a real commit record. */
export const authorQuote = {
  text: "又一次修复了小酌一杯。代码之神保佑我最后一次修复这卡吧！",
  hash: "82f5c8b",
  note: "杀戮尖塔 1 · 斥罪 Mod 的开发记录",
};

/** Fresh in-game captures of STS2 SilverAsh prototype. */
export const devFigures: Figure[] = [
  {
    src: "/media/sts2-silverash-select.jpg",
    alt: "《杀戮尖塔 2》凛御银灰原型的角色选择界面，展示一皮 Spine 模型、切换箭头与初始遗物冰晶剑鞘。",
    width: 1440,
    height: 809,
    caption: "选人界面 · 双皮 Spine 切换（遗物图标为原型占位）",
  },
  {
    src: "/media/sts2-silverash-gameplay.jpg",
    alt: "《杀戮尖塔 2》凛御银灰原型的实机战斗画面，可见 Spine 角色模型、风雪之眼与占位卡面。",
    width: 1440,
    height: 809,
    caption: "实机战斗冒烟测试 · 验证核心机制先于美术资产",
  },
];
