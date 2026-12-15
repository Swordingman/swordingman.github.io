import type { Project } from "./types";

/**
 * Selected work — Slay the Spire 1 & 2 published character Mods.
 *
 * Numbers and community stats are verified against local source trees,
 * git history, and Steam Workshop records consolidated in the author's
 * 2026-12 resumes.
 *
 * Terminology: "N 个 Power 效果" counts Power classes, deliberately distinct
 * from the card type 能力牌.
 */
export const projects: Project[] = [
  {
    id: "sts2-penance",
    status: "done",
    year: "2026.05 – 2026.11",
    character: "斥罪",
    game: "杀戮尖塔 2",
    traction: "4,000+ 订阅 · 12,000+ 访客 · 92% 好评",
    summary:
      "把《明日方舟》的叙拉古法官带进尖塔 2：围绕「屏障 / 裁决 / 荆棘衰竭 / 狼群诅咒」重构全套战斗流派，并用双分支加载器让同一个 Mod 同时跑在正式版与测试版上。",
    facts: [
      { value: "101", label: "张卡牌", evidence: "逐文件分类：29 攻 / 43 技 / 19 能力牌 / 10 诅咒" },
      { value: "31", label: "个 Power 效果", evidence: "PenanceModCore/Powers 下 31 个 .cs，无抽象基类" },
      { value: "13", label: "件遗物 · 5 场事件", evidence: "简历与源码核验：13 遗物、5 事件、3 瓶药水" },
      { value: "3", label: "种语言", evidence: "PenanceMod/localization/ 下 zhs / eng / rus" },
    ],
    highlights: [
      {
        lead: "双分支兼容与架构演进",
        body: "运行时探测游戏 API 方法签名分流加载（兼容 Stable / Beta）；相比初代 51 处字节码补丁重构为模型类注册与伤害管线钩子覆写（补丁降至 14 处）。",
      },
      {
        lead: "战斗流派与痛点重构",
        body: "新增荆棘衰竭流（按敌方虚弱层数引爆荆棘伤害）补足主动输出；重塑律法净化流（定向消耗高风险「狼群诅咒」换费用/过牌）并协同优化裁决反伤与死线苦修。",
      },
      {
        lead: "苦修之章与表现反馈",
        body: "设计 5 项高难规则修正挑战（屏障上限转格挡、衰减换可治疗、荆棘/裁决右键主动触发器等）与预设卡组预览；实现战斗数值阈值驱动的三态动态 Spine 待机动画。",
      },
      {
        lead: "多人联机同步",
        body: "逐玩家同步多套角色皮肤与团队交互机制，确保联机对局中每位玩家状态与外观一致。",
      },
    ],
    meta: [
      { label: "引擎", value: ".NET 9 · Godot 4.5.1 Mono · Harmony" },
      { label: "规模", value: "101 牌 · 31 Power · 13 遗物 · 5 事件 · 3 药水" },
      { label: "社区", value: "4,000+ 订阅 · 92% 好评" },
      { label: "语言", value: "简体中文 · 英文 · 俄文" },
    ],
    figures: [
      {
        src: "/media/sts2-penance-gameplay.jpg",
        alt: "《杀戮尖塔 2》斥罪 Mod 的实机战斗画面，展示角色模型、屏障条与专属卡牌。",
        width: 1440,
        height: 807,
        caption: "实机战斗画面",
      },
      {
        src: "/media/sts2-penance-challenges.jpg",
        alt: "《杀戮尖塔 2》斥罪 Mod 选人界面的苦修之章 5 项挑战与起始卡组预设面板。",
        width: 1440,
        height: 809,
        caption: "苦修之章挑战与起始卡组预设",
      },
    ],
    repo: { label: "GitHub", href: "https://github.com/Swordingman/STS2-PenanceMod" },
    featured: true,
  },
  {
    id: "sts2-hoolheyak",
    status: "done",
    year: "2026.10 – 2026.11",
    character: "霍尔海雅",
    game: "杀戮尖塔 2",
    traction: "500+ 订阅 · 2,000+ 访客 · 91% 好评",
    summary:
      "将初代 Java 角色完整迁移并升级至续作：把六相位重建为显式互斥状态机，新增「蜕生 / 变量 / 观星」、念写相机与 6 套可叠加预设卡组，已正式发布至 Steam 创意工坊。",
    facts: [
      { value: "98", label: "张卡牌", evidence: "简历与源码核验：含远古牌与多人联机专属牌「深求」" },
      { value: "48", label: "个 Power 效果", evidence: "STS2_Hoolheyak Powers 目录 48 个 .cs" },
      { value: "17", label: "件遗物 · 3 场事件", evidence: "17 件遗物、3 场专属事件与 3 瓶药水" },
      { value: "6", label: "套可叠加预设", evidence: "commit 9b76cae 新增 6 套开局预设与挑战遗物「念写相机」" },
    ],
    highlights: [
      {
        lead: "六相位状态机与核心子系统",
        body: "分离加载器与核心逻辑，MSBuild 分支参数构建独立程序集并共用 PCK 资源；重构吉相/凶相/中性六相位全局博弈，新增「蜕生」「变量」「观星」机制拓展构筑深度。",
      },
      {
        lead: "局外构筑与念写相机",
        body: "自建 Godot 挑战与预设预览面板，提供 6 套可叠加开局预设与记录遗物「念写相机」，降低复杂机制上手门槛并提升重玩乐趣。",
      },
      {
        lead: "联机同步与渲染优化",
        body: "编写皮肤选择、预设同步与主动技能动作自定义联机网络消息；针对连续相位切换卡顿改为批量粒子绘制，修复相位光束边缘截断与 UI 缩放异常。",
      },
    ],
    meta: [
      { label: "引擎", value: ".NET 9 · Godot 4.5.1 Mono" },
      { label: "规模", value: "98 牌 · 48 Power · 17 遗物 · 3 事件 · 3 药水" },
      { label: "社区", value: "500+ 订阅 · 91% 好评" },
      { label: "语言", value: "简体中文 · 英文 · 俄文" },
    ],
    figures: [
      {
        src: "/media/sts2-hoolheyak-gameplay.jpg",
        alt: "《杀戮尖塔 2》霍尔海雅 Mod 的实机战斗画面，展示念写相机、跨色预设与重力状态。",
        width: 1440,
        height: 809,
        caption: "实机战斗画面（含念写相机与跨色预设）",
      },
      {
        src: "/media/sts2-hoolheyak-challenges.jpg",
        alt: "《杀戮尖塔 2》霍尔海雅 Mod 的选人界面，展示自定义挑战设置与起始牌组预设卡。",
        width: 1440,
        height: 809,
        caption: "自定义 Godot 挑战设置与预设面板",
      },
    ],
    repo: { label: "GitHub", href: "https://github.com/Swordingman/STS2_HoolheyakMod" },
    extraLinks: [
      {
        label: "Steam 创意工坊",
        href: "https://steamcommunity.com/sharedfiles/filedetails/?id=3832406756",
      },
    ],
    featured: true,
  },
  {
    id: "sts1-penance",
    status: "done",
    year: "2026.01 – 2026.02",
    character: "斥罪",
    game: "杀戮尖塔 1",
    traction: "18,000+ 订阅 · 33,000+ 访客 · 94% 好评",
    summary:
      "初代原创角色体系：原版没有「屏障」，于是通过字节码补丁拦截伤害结算管线，以跨回合屏障为资源中枢构建裁决反击与自残苦修路线。",
    facts: [
      { value: "85+", label: "张卡牌", evidence: "简历标注 85 张主卡池（源码 90 个具体类含 10 张诅咒/衍生）" },
      { value: "13", label: "件遗物", evidence: "14 个 .java − 1 个抽象基类；与 RelicStrings 键数一致" },
      { value: "27", label: "个 Power 效果", evidence: "28 个 .java − 1 个抽象基类" },
    ],
    highlights: [
      {
        lead: "屏障与反击博弈中枢",
        body: "拦截 AbstractPlayer.damage 在格挡扣完与扣血之间结算屏障；构建裁决反击、荆棘清场、主动扣血换力量及「止戈 / 正当防卫」博弈机制。",
      },
      {
        lead: "自绘血条与选人控件",
        body: "在原版血条之上手绘屏障条，并自建选人界面难度切换与抽牌即触发判定逻辑。",
      },
      {
        lead: "社区沉淀",
        body: "整理 Spine 3.8 导入教程随仓库发布，收获 1.8 万+ 订阅与 94% 好评。",
      },
    ],
    meta: [
      { label: "引擎", value: "Java 8 · BaseMod · 字节码补丁" },
      { label: "社区", value: "18,000+ 订阅 · 94% 好评" },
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
    year: "2026.02 – 2026.03",
    character: "霍尔海雅",
    game: "杀戮尖塔 1",
    traction: "7,000+ 订阅 · 19,000+ 访客 · 88% 好评",
    summary:
      "六个互斥的占星相位与重力浮空破防体系，并引入双轨律动、跨色研学与现场多选的变量卡牌系统。",
    facts: [
      { value: "82", label: "张卡牌", evidence: "83 个 .java − 1 个抽象基类；31 攻 / 31 技 / 14 能力牌 / 6 相位牌" },
      { value: "34", label: "个 Power 效果", evidence: "28 个常规 + 6 个相位，与 PowerStrings 键数一致" },
      { value: "16", label: "件遗物", evidence: "17 个 .java − 1 个抽象；15 件注册 + 1 件事件专属" },
    ],
    highlights: [
      {
        lead: "重力/升力 → 浮空破防",
        body: "突破重力阈值清空敌方格挡、附加解构并触发高额倍率伤害；跟踪攻守交替的「博览/逶迤」与「解析」倍率放大。",
      },
      {
        lead: "六相位极光与跨色研学",
        body: "切换时强制互斥清空旧相位，全屏极光生命周期由游戏状态驱动；打出异色牌触发减费与动态衍生。",
      },
      {
        lead: "变量抉择与复活 Boss",
        body: "卡牌支持现场从 α / β / ω 分支抉择；使用 Spine 3.8 调校角色动画并设计分身倒计时复活 Boss。",
      },
    ],
    meta: [
      { label: "引擎", value: "Java 8 · BaseMod · StSLib · Spine 3.8" },
      { label: "社区", value: "7,000+ 订阅 · 88% 好评" },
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
