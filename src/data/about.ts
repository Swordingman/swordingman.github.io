import type { SkillGroup } from "./types";

/**
 * Identity, skills, contact and legal text.
 *
 * The self-introduction and name-origin notes are the author's own words,
 * reproduced verbatim. Profile/skill metadata aligns with the author's three
 * resumes (Game Design, Game Development, Web Full-Stack).
 */

export const identity = {
  realName: "郑昊",
  name: "食草兽",
  handle: "Chirpchump",
  fullName: "花盆上屹立的不明食草兽",
  education: "重庆移通学院 · 软件工程（本科，2021 – 2025 · CET-6）",
  careerFocus: "游戏玩法与客户端研发 · 战斗/系统策划 · Web 全栈开发",
};

/** Avatar supplied by the author (materials/Chirpchump.jpg). */
export const avatar = {
  src: "/media/avatar.jpg",
  alt: "食草兽的头像。",
  width: 640,
  height: 640,
};

/**
 * Self-introduction — written by the author, reproduced verbatim.
 */
export const intro: string[] = [
  "我是花盆上屹立的不明食草兽，Chirpchump 是我写代码时常用的名字。",
  "我做 Mod 的理由通常没有那么宏大。最开始只是觉得某种音效放进《怪物猎人：荒野》一定很酷；后来想玩斥罪的角色 Mod，发现居然没人做，于是抱着「别人厨的角色都有，我的不能没有」的想法自己动了手。霍尔海雅则是因为看到别人实现的浮空机制后，我开始想：如果换成我，会怎么设计？",
  "很多项目就是从这样的一个念头开始的。觉得某个东西会很酷，或者脑子里冒出了一个更有意思的做法，就想真的把它做出来。至于过程中要补机制、改界面、碰字节码、处理兼容还是联机，往往都是后来的事。",
];

/**
 * Where the name comes from — also written by the author.
 */
export const nameOrigin: { title: string; body: string }[] = [
  {
    title: "花盆上屹立的不明食草兽",
    body: "这个名字来自我高中时期画的第一幅像素画。画里的主角叫做「花盆上屹立的不明食草兽」，从那之后我就一直沿用了这个名字。现在展示的形象，是后来根据那幅像素画重新高清化之后的版本。",
  },
  {
    title: "Chirpchump",
    body: "Chirpchump 是后来给自己补上的英文名字。最开始想过很多版本，总觉得不太对，后来看到毒妖鸟的英文名 Pukei-Pukei，受到一点启发，最后把 Chirp 和 Chump 拼成了现在这个名字。",
  },
];

/** Structured skills & background consolidated from the three resumes. */
export const skillGroups: SkillGroup[] = [
  {
    title: "游戏研发与引擎",
    items: [
      "C#（.NET 9）、Java、Godot 4.5 Mono 玩法逻辑与自定义 UI 控件开发",
      "Harmony 运行时补丁、BaseMod / StSLib 底层扩展与 Spine 2D 骨骼动画接入调校",
      "多人联机自定义消息同步、批量粒子渲染优化与双分支兼容加载架构",
    ],
  },
  {
    title: "战斗与系统策划",
    items: [
      "角色人设向战斗机制转译、卡牌/肉鸽多流派构筑体系与资源循环设计",
      "高难规则修正挑战与局外预设卡组设计，基于 3 万+ 订阅玩家反馈长线迭代",
      "坚持用真实可玩原型验证机制假设，具备完整闭环交付能力",
    ],
  },
  {
    title: "Web 全栈与部署运维",
    items: [
      "Vue 3（Composition API）、TypeScript、Vite、Pinia、Element Plus、Electron、uni-app 与微信小程序",
      "Spring Boot（Java 21）、Spring Security + JWT、WebSocket、Node.js、PHP、MySQL、MongoDB 与阿里云 OSS",
      "Linux（Ubuntu）、阿里云 ECS、Nginx 反向代理、Certbot 自动 HTTPS 与 systemd 进程守护",
    ],
  },
  {
    title: "工具链与资产管线",
    items: [
      "Python（dnfile / pefile）程序集静态分析、API Diff 与自动化构建脚本",
      "中/英/俄三语本地化工程、Git / Maven 工程化协作",
      "ComfyUI / SD、PR / AE 演示剪辑与 AI 辅助原型研发工作流；CET-6 英文技术文档阅读",
    ],
  },
];

export const links = {
  github: "https://github.com/Swordingman",
  bilibili: "https://space.bilibili.com/7779669",
  workshop:
    "https://steamcommunity.com/profiles/76561198180111626/myworkshopfiles/?appid=0&sort=score&browsefilter=myfiles&view=imagewall",
  email: "505392837@qq.com",
  qq: "505392837",
};

/**
 * One-line summary so the obligation is visible without expanding.
 */
export const copyrightSummary =
  "本站展示的模组均为免费、非商业性质的粉丝创作。相关角色、素材与游戏版权归各自权利人所有。";

/**
 * Full statement. Paragraphs, rendered in order.
 */
export const copyrightParagraphs: string[] = [
  "本站展示的 Slay the Spire 系列模组均为免费、非商业性质的粉丝创作。",
  "《明日方舟》相关角色、名称、世界观及官方素材版权归鹰角网络（Hypergryph）所有。模组中的卡牌美术包含来自 Pixiv、Twitter 及其他网络平台的官方与同人作品；由于素材收集时间跨度较长，项目制作初期未能完整记录所有画师的名称与出处。如你是相关作品的作者，请通过 GitHub Issues 或 Bilibili 联系，相关素材将被无条件替换或删除。",
  "《杀戮尖塔》与《杀戮尖塔 2》版权归 MegaCrit 所有。《怪物猎人：荒野》版权归 CAPCOM 所有。《泰拉瑞亚》版权归 Re-Logic 所有。",
  "本站所有游戏截图均为模组运行实机画面，不包含也不代表任何官方立场。",
];

/** Build-info footer. */
export const buildInfo = [
  "本站为静态站点，不使用 Cookie，不加载第三方分析或追踪脚本。",
  "页面中的游戏截图与卡牌素材版权归各自权利人所有，详见上方声明。",
];
