import type { EngineeringProject, WorkExperience } from "./types";

/**
 * Commercial work experience & full-stack engineering projects.
 *
 * Verified against 郑昊_Web全栈开发简历.pdf, 郑昊_游戏开发简历.pdf,
 * 郑昊_游戏策划简历.pdf, and local git repositories.
 */

export const workExperience: WorkExperience[] = [
  {
    id: "baoshiyu",
    company: "重庆宝时雨科技有限公司",
    role: "全栈开发工程师",
    period: "2025.09 – 2026.08",
    stack: ["Node.js", "MongoDB", "PHP", "MySQL", "Linux 云服务器"],
    summary:
      "作为核心技术负责人，独立承担 13 个商业电商网站与 CMS 后台管理系统从 0 到上线的全生命周期交付。",
    bullets: [
      "全链路独立交付：覆盖 UI 还原、前端交互开发、后端接口编写、数据库维护、集成测试与线上发布。",
      "业务架构与状态管理：负责商品管理、订单/交互链路、内容发布与多端接口联调，保障多个商业站点持续迭代。",
      "双栈落地与线上运维：基于 Node.js + MongoDB 与 PHP + MySQL 两套技术体系完成商业定制，独立承担 Linux 云服务器搭建、站点部署、监控与故障排查。",
    ],
  },
  {
    id: "kangju",
    company: "郑州康聚商贸有限公司",
    role: "Web / 小程序开发实习生",
    period: "2024.11 – 2025.01",
    stack: ["微信小程序", "前端交互", "接口联调"],
    summary:
      "参与微信小程序「筱品生活馆」研发，负责核心前台页面实现与上线前兼容性打磨。",
    bullets: [
      "负责商品展示、购物流程等核心前端模块页面实现、数据渲染与后端接口联调。",
      "协助完成多机型兼容性测试、交互细节打磨与缺陷修复，保障版本按期提审上线。",
    ],
  },
];

export const engineeringProjects: EngineeringProject[] = [
  {
    id: "easychat",
    name: "EasyChat",
    subtitle: "跨平台桌面端即时通讯全栈应用（独立研发）",
    year: "2025",
    stack: [
      "Spring Boot (Java 21)",
      "WebSocket",
      "Spring Security + JWT",
      "MySQL",
      "阿里云 OSS",
      "Electron",
      "Vue 3 · TypeScript",
      "Nginx · Certbot",
    ],
    summary:
      "从零搭建前后端分离即时通讯系统与仿微信桌面客户端，并独立完成阿里云 ECS 生产环境部署与 HTTPS 运维闭环。",
    highlights: [
      {
        lead: "实时通信与安全架构",
        body: "基于 WebSocket 实现私聊/群聊实时推送与未读提醒；Spring Security + JWT 无状态认证，MySQL + Spring Data JPA 持久化聊天记录与离线消息，集成阿里云 OSS 支持图片、视频与文件富媒体传输。",
      },
      {
        lead: "桌面端交互闭环",
        body: "使用 Electron + Vue 3 + TypeScript + Pinia + Element Plus 实现好友申请/管理、群组权限维护、富媒体预览及资料编辑，通过 Electron Builder 打包发布 Windows 安装包。",
      },
      {
        lead: "生产部署运维",
        body: "独立部署至阿里云 ECS（Ubuntu），配置 Nginx 反向代理、Certbot 自动 HTTPS 证书与 systemd 进程守护。",
      },
    ],
    links: [
      { label: "GitHub 仓库", href: "https://github.com/Swordingman/easychat" },
      {
        label: "Windows 安装包",
        href: "https://github.com/Swordingman/easychat/releases/tag/Easychat",
      },
    ],
  },
  {
    id: "blog-portfolio",
    name: "ChirpchumpBlog & 本作品集站点",
    subtitle: "前后端分离内容发布系统 & 数据驱动静态作品集",
    year: "2025 – 2026",
    stack: [
      "Spring Boot",
      "Spring Security · JWT",
      "MySQL",
      "Vue 3",
      "TypeScript",
      "Vite",
    ],
    summary:
      "独立实现包含鉴权、Markdown 解析与评论持久化的全栈博客后端，以及你当前正在浏览的这套零追踪、构建期字体子集化作品集网站。",
    highlights: [
      {
        lead: "全栈博客系统",
        body: "设计并实现 RESTful API、DTO 校验、JWT 鉴权、Markdown 解析与文章评论持久化。",
      },
      {
        lead: "前端工程化与性能",
        body: "本站基于 Vue 3 + TypeScript + Vite 构建，采用数据驱动内容结构、构建期自动中文字体子集化与响应式排版。",
      },
    ],
    links: [
      { label: "博客 GitHub", href: "https://github.com/Swordingman/ChirpchumpBlog" },
      { label: "本站源码", href: "https://github.com/Swordingman/swordingman.github.io" },
    ],
  },
  {
    id: "music-player",
    name: "MusicPlayer",
    subtitle: "跨平台音乐播放器",
    year: "2025",
    stack: ["uni-app", "Vue 3", "TypeScript"],
    summary:
      "基于 uni-app 独立开发的跨端音乐播放应用，注重状态管理与流畅的播放交互细节。",
    highlights: [
      {
        lead: "播放与缓存闭环",
        body: "实现在线音乐检索、本地音频下载缓存、播放列表状态管理（单曲 / 列表 / 随机循环）与实时进度拖拽。",
      },
      {
        lead: "动态视觉体验",
        body: "结合专辑封面实现动态毛玻璃视觉背景效果，适配多端屏幕布局。",
      },
    ],
    links: [{ label: "GitHub 仓库", href: "https://github.com/Swordingman/MusicPlayer" }],
  },
];
