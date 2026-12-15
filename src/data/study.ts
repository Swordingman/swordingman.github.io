import type { Figure } from "./types";

/**
 * STS2 Penance case-study content.
 *
 * Every code excerpt is copied from the author's own repository during the
 * phase-1 audit; nothing is paraphrased or reconstructed. Where a snippet is
 * shortened, a banner comment says so.
 *
 * Deliberately excluded (author decision Q-2): the "still existing boundary"
 * note about per-player skin state being runtime-only. It was inferred from
 * source rather than confirmed by the author, so it is not published.
 */

export const study = {
  status: "done" as const,
  year: "2026.05 – 2026.11",
  character: "斥罪",
  game: "杀戮尖塔 2",
  title: "同一个 Mod，两套互不兼容的游戏 API",
  subtitle: "杀戮尖塔 2 的正式版与测试版接口不同，而玩家不该被迫关心这件事。",
  intro: [
    "这是一个为《杀戮尖塔 2》制作的自定义角色模组，把《明日方舟》的叙拉古法官斥罪带进尖塔。它包含 101 张卡牌、31 个 Power 效果、13 件遗物、5 场事件、3 瓶药水与三套语言（Steam 创意工坊 4,000+ 订阅、92% 好评），但真正花时间的不是内容量，而是三件事：让同一个 Mod 同时支持游戏的正式版与测试版、让多人联机时每个玩家看到自己选的皮肤、以及把不断增长的流派、挑战规则与表现反馈维持在可控的结构里。",
  ],
  repo: { label: "GitHub 仓库", href: "https://github.com/Swordingman/STS2-PenanceMod" },
};

/** Overview fact table. Values verified against source & Steam Workshop records. */
export const studyFacts: { label: string; value: string }[] = [
  { label: "社区记录", value: "4,000+ 订阅 · 12,000+ 访客 · 92% 好评" },
  { label: "引擎", value: ".NET 9 · Godot 4.5.1 Mono · Harmony" },
  { label: "内容规模", value: "101 张卡牌 · 31 个 Power · 13 件遗物 · 5 场事件 · 3 瓶药水" },
  { label: "补丁收敛", value: "相比初代 51 处字节码补丁降至 14 处" },
  { label: "高难模式", value: "苦修之章 5 项规则修正挑战 + 起始卡组预设" },
  { label: "动态表现", value: "三套皮肤 + 战斗数值阈值驱动的三态 Spine 待机" },
  { label: "本地化", value: "简体中文 · 英文 · 俄文" },
];

/** Section B — what the mod is. Four mechanics, from README + source. */
export const mechanics: { key: string; name: string; body: string; barrier?: boolean }[] = [
  {
    key: "barrier",
    name: "屏障 Barrier",
    body: "跨回合保留的防御数值。与普通格挡不同，它在格挡耗尽之后才吸收伤害，并且不会在回合结束时消失。",
    barrier: true,
  },
  {
    key: "judgement",
    name: "裁决 Judgement",
    body: "屏障受到来自敌人的伤害时，对攻击者造成等同于当前裁决层数的伤害。",
  },
  {
    key: "thorn",
    name: "荆棘环身 Thorn Aura",
    body: "回合结束时，对所有敌人造成等同于荆棘环身层数的伤害。",
  },
  {
    key: "wolves",
    name: "狼群诅咒 Wolves' Curse",
    body: "由叙拉古狼群带来的特殊诅咒，通常具有强大的正面效果，同时附带限制、风险或不可预测的混乱。",
  },
];

export interface StudyBlock {
  heading: string;
  body: string[];
  /** Screenshots for this block, in display order. */
  figures?: Figure[];
  code?: {
    file: string;
    path: string;
    code: string;
    caption?: string;
  };
}

export interface StudySection {
  id: string;
  /** Chapter number shown in the meta rail. */
  index: string;
  title: string;
  /** Files touched, shown in the meta rail. */
  files: string[];
  /** Key mechanism, shown in the meta rail. */
  mechanism: string;
  blocks: StudyBlock[];
}

/** Section C — the dual-API problem, the strongest engineering story. */
export const dualApi: StudySection = {
  id: "dual-api",
  index: "01",
  title: "同一个 Mod，两套 API",
  files: ["PenanceMod.csproj", "Loader/PenanceModLoader.cs", "StableAssemblyRegistration.cs"],
  mechanism: "反射签名探测 · 程序集延迟登记",
  blocks: [
    {
      heading: "问题",
      body: [
        "《杀戮尖塔 2》的正式版和测试版使用不同的游戏接口。同一份模组要同时服务两边，而玩家不应该知道、也不应该关心自己用的是哪个版本。",
      ],
    },
    {
      heading: "角色选择、苦修之章与预设卡组",
      body: [
        "模组在选人界面动态构建了「苦修之章」5 项高难规则修正挑战（屏障上限转格挡、屏障衰减换可治疗、荆棘/裁决右键主动触发器、狼群诅咒能量代价）以及起始卡组预览卡，皮肤、流派预设与挑战规则都在这里集中配置。",
      ],
      figures: [
        {
          src: "/media/sts2-penance-challenges.jpg",
          alt: "《杀戮尖塔 2》斥罪 Mod 选人界面的苦修之章挑战列表与起始卡组预设卡。",
          width: 1440,
          height: 809,
          caption: "苦修之章 5 项规则修正挑战与起始卡组预设",
        },
      ],
    },
    {
      heading: "编译期：一个源码，两个产物",
      body: [
        "构建时用一个属性切换引用目录与条件编译符号，产出两个实现程序集，共用同一个资源包。差异只落在需要差异的地方。",
      ],
      code: {
        file: "PenanceMod.csproj",
        path: "sts2/penance_zhengshiban/",
        caption: "GameBranch 决定引用哪个版本的 sts2.dll、是否定义 STS2_BETA，以及输出文件名。",
        code: `<!-- 节选自 PenanceMod.csproj -->
<!-- 引用目录随分支切换 -->
<GameReferenceDir>...\\mods\\References\\$(GameBranch)</GameReferenceDir>

<!-- Beta 分支才定义 STS2_BETA -->
<DefineConstants Condition="'$(GameBranch)' == 'Beta'">
  $(DefineConstants);STS2_BETA
</DefineConstants>

<!-- 两个分支产出同名程序集，部署时按分支重命名 -->
<Copy SourceFiles="$(TargetPath)"
      DestinationFiles="$(ModOutputDir)\\PenanceMod.$(GameBranch).dll" />`,
      },
    },
    {
      heading: "运行期：不读版本号，读方法签名",
      body: [
        "加载器不检查游戏版本号——版本号字符串不可靠。它反射读取游戏程序集里攻击指令类型的 FromCard 方法重载：只有一个参数的是正式版，两个参数的是测试版。两者都匹配或都不匹配时直接报错，不做猜测。",
      ],
      code: {
        file: "PenanceModLoader.cs",
        path: "sts2/penance_zhengshiban/Loader/",
        caption: "用方法签名而不是版本号来判断 API 分支，并对无法判断的情况显式失败。",
        code: `// 节选自 PenanceModLoader.DetectApiBranch
MethodInfo[] fromCardMethods = attackCommandType
    .GetMethods(BindingFlags.Instance | BindingFlags.Static
              | BindingFlags.Public | BindingFlags.NonPublic)
    .Where(method => method.Name == "FromCard")
    .ToArray();

bool stableApi = fromCardMethods.Any(method =>
{
    ParameterInfo[] parameters = method.GetParameters();
    return parameters.Length == 1
        && parameters[0].ParameterType.Name == "CardModel";
});

bool betaApi = fromCardMethods.Any(method =>
{
    ParameterInfo[] parameters = method.GetParameters();
    return parameters.Length == 2
        && parameters[0].ParameterType.Name == "CardModel"
        && parameters[1].ParameterType.Name == "CardPlay";
});

if (stableApi && !betaApi) return ApiBranch.Stable;
if (betaApi && !stableApi) return ApiBranch.Beta;

// 两种都不是，或两种都是：不猜，直接失败
throw new NotSupportedException(
    $"无法判断当前游戏 API：Stable={stableApi}，Beta={betaApi}。");`,
      },
    },
    {
      heading: "更难的一层：程序集登记",
      body: [
        "游戏只允许一个程序集作为模组的「登记程序集」，但加载器与实现本来就是两个程序集。测试版可以通过反射调用游戏的关联方法；正式版的时序不同，只能在游戏完成登记之后把登记项替换成实现程序集，并在替换后回读校验、统计模型类型数量，确认替换真的成功。",
      ],
      code: {
        file: "StableAssemblyRegistration.cs",
        path: "sts2/penance_zhengshiban/PenanceModCore/",
        caption: "等待游戏完成登记，再替换登记程序集，然后回读校验。",
        code: `// 节选自 StableAssemblyRegistration.OnModDetected
string? detectedModId = mod.manifest?.id;
if (!string.Equals(detectedModId, ModId, StringComparison.Ordinal))
    return;

Assembly implementationAssembly = _implementationAssembly
    ?? throw new InvalidOperationException("Stable 实现程序集尚未保存。");

Assembly? previousAssembly = mod.assembly;

/*
 * 此时 ModManager 已完成：
 *   mod.state    = Loaded
 *   mod.assembly = HoolheyakMod.Loader.dll（或本例的 Loader）
 *
 * 将其换成真正包含所有游戏模型的 Stable 实现程序集。
 */
mod.assembly = implementationAssembly;

VerifyRegistration(mod, implementationAssembly);`,
      },
    },
    {
      heading: "这一层解决的是什么",
      body: [
        "它保证的不是「能加载」，而是「在两款游戏版本上都被识别成同一个模组」。作者在 v0.9.99 的更新记录里写明了程序集关联失败的实际后果：模型 ID 序列化与联机模型识别会出现异常。",
        "也就是说，双分支兼容不只是让模组跑起来，而是让存档与联机身份在两套 API 上保持一致。",
      ],
      code: {
        file: "更新记录",
        path: "v0.9.99",
        caption: "作者在更新记录里对这项工作的原话。",
        code: `使本 Mod 同时支持游戏正式版与测试版，并针对两版本中
不同的加载、动画接口和类型进行了兼容处理；
修复了正式版中 Mod 实现程序集未被正确关联，可能导致
模型 ID 序列化、联机模型识别等功能异常的问题；`,
      },
    },
  ],
};

/** Section D — multiplayer skin synchronisation. */
export const multiplayer: StudySection = {
  id: "multiplayer",
  index: "02",
  title: "多人联机里，每个人都该看到自己的皮肤",
  files: ["SkinSelectionMessage.cs", "LobbySkinNetwork.cs", "PenanceSkinState.cs"],
  mechanism: "自定义消息 · 逐玩家状态表",
  blocks: [
    {
      heading: "问题",
      body: [
        "游戏用本地配置给场上所有玩家构建角色模型。不做同步的话，联机时所有人都会看到房主选的那套皮肤。",
      ],
    },
    {
      heading: "消息层",
      body: ["皮肤选择通过一条自定义消息广播，线格式只占 2 bit——三套皮肤够用了。"],
      code: {
        file: "SkinSelectionMessage.cs",
        path: "sts2/penance_zhengshiban/PenanceModCore/Networking/",
        caption: "广播消息本身很小：一个 2 bit 的皮肤索引。",
        code: `// 节选自 SkinSelectionMessage
public sealed class SkinSelectionMessage : ICustomMessage
{
    public int SkinIndex { get; private set; }

    public bool ShouldBroadcast => true;
    public bool ShouldBuffer => false;

    public SkinSelectionMessage(int skinIndex)
    {
        SkinIndex = PenanceSkinState.Normalize(skinIndex);
    }

    public void Serialize(PacketWriter writer)
    {
        // 三套皮肤，2 bit 足够
        writer.WriteByte((byte)SkinIndex, 2);
    }

    public void Deserialize(PacketReader reader)
    {
        SkinIndex = PenanceSkinState.Normalize(reader.ReadByte(2));
    }

    public void HandleMessage(ulong senderId)
    {
        // 记进「玩家 -> 皮肤」的表里
        PenanceSkinState.SetSkin(senderId, SkinIndex);
    }
}`,
      },
    },
    {
      heading: "状态层",
      body: [
        "本地维护一张「玩家 ID → 皮肤索引」的表。本地玩家始终以本地配置为准，其他玩家从这张表里读。",
      ],
      code: {
        file: "PenanceSkinState.cs",
        path: "sts2/penance_zhengshiban/PenanceModCore/Scripts/",
        caption: "逐个玩家保存皮肤索引，并对索引做环绕取模。",
        code: `// 节选自 PenanceSkinState
private const int SkinCount = 3;
private static readonly Dictionary<ulong, int> SkinIndices = new();

public static int Normalize(int index)
{
    index %= SkinCount;
    if (index < 0) index += SkinCount;
    return index;
}

public static void SetSkin(ulong playerNetId, int skinIndex)
{
    SkinIndices[playerNetId] = Normalize(skinIndex);
}`,
      },
    },
    {
      heading: "生命周期",
      body: [
        "挂接大厅的构造与清理：大厅建立时注册消息处理器并广播自己的皮肤，有玩家加入时重发一次，大厅清理时全部解除。",
      ],
    },
    {
      heading: "三套皮肤，逐玩家显示",
      body: [
        "模组提供三套角色皮肤，每套都有独立的骨骼动画。联机时每位玩家看到的是自己选择的那一套。",
      ],
      figures: [
        {
          src: "/media/sts2-penance-skins.jpg",
          alt: "三套斥罪皮肤并排展示的画面。",
          width: 1440,
          height: 808,
          caption: "三套皮肤",
        },
      ],
    },
    {
      heading: "这不是一次性工作",
      body: [
        "v0.9.99 的更新记录里，多人相关的修复占了大半：不同玩家的皮肤在战斗、篝火、商店、假商人事件以及读档后分别正确显示；修复了联机时只有一名角色的「裁决」效果能生效的问题；修复了多人读档等待界面错误显示皮肤选择器的问题。",
      ],
      code: {
        file: "更新记录",
        path: "v0.9.99",
        caption: "多人相关修复的原文摘录。",
        code: `完善多人联机皮肤同步，现在不同玩家选择的不同皮肤能够在
战斗、篝火、商店、假商人事件及读档后分别正确显示。
修复了多人联机时，只有一名角色的"裁决"效果能够生效的问题，
现在所有拥有该效果的玩家都能正确触发；
修复了多人读档等待界面错误显示皮肤选择器和挑战选项的问题；`,
      },
    },
  ],
};

/** Section E — content organisation. */
export const contentOrg: StudySection = {
  id: "content",
  index: "03",
  title: "把内容变多而不失控",
  files: ["PenanceModCardPool.cs", "BarrierBar.cs", "localization/"],
  mechanism: "声明式注册 · 自绘控件 · 三语言",
  blocks: [
    {
      heading: "声明式注册",
      body: [
        "卡牌、遗物、药水通过特性声明所属卡池，不需要维护一份手动清单——101 张卡牌全部有明确归属，新增内容不会漏注册。",
      ],
      code: {
        file: "StrikePenance.cs",
        path: "sts2/penance_zhengshiban/PenanceModCore/Cards/",
        caption: "一张卡牌的完整声明：卡池、费用、类型、稀有度、目标与效果。",
        code: `// 节选自 StrikePenance
[Pool(typeof(PenanceModCardPool))]
public class StrikePenance : PenanceBaseCard
{
    private const int energyCost = 1;
    private const CardType type = CardType.Attack;
    private const CardRarity rarity = CardRarity.Basic;
    private const TargetType targetType = TargetType.AnyEnemy;

    protected override IEnumerable<DynamicVar> CanonicalVars =>
        [new DamageVar(6, ValueProp.Move)];

    protected override HashSet<CardTag> CanonicalTags =>
        new HashSet<CardTag> { CardTag.Strike };

    public StrikePenance()
        : base(energyCost, type, rarity, targetType, true) { }
}`,
      },
    },
    {
      heading: "皮肤与三态动态 Spine 待机",
      body: [
        "三套皮肤均具备战斗、篝火、商店三种场景的独立骨骼动画，并在联机时逐玩家同步。在 0.100.0 更新（c507067）中，还接入了由战斗数值阈值驱动的三态动态待机状态机：持有活力或力量 ≥ 5 切换一技能待机，荆棘环身 ≥ 20 切换二技能待机，裁决 ≥ 20 且力量 ≥ 8 切换三技能待机，让数值成长直接反馈到角色动作上。",
      ],
    },
    {
      heading: "自绘的屏障条",
      body: [
        "屏障是模组的核心资源，游戏原本没有对应的界面元素，所以它需要一个自己的控件：每帧读取屏障值、做脏检查决定是否重绘，并绘制一个随屏障比例变化的进度条。",
      ],
      figures: [
        {
          src: "/media/sts2-penance-barrier.jpg",
          alt: "战斗界面中屏障条的局部特写。",
          width: 207,
          height: 45,
          maxWidth: 414,
          shape: "portrait",
          caption: "屏障条特写（原图 207×45）",
        },
      ],
      code: {
        file: "BarrierBar.cs",
        path: "sts2/penance_zhengshiban/PenanceMod/scenes/",
        caption: "屏障条是引擎里的一个普通控件，有自己的每帧逻辑。",
        code: `// 节选自 BarrierBar
public partial class BarrierBar : Control
{
    public Creature? TargetCreature { get; set; }

    private int _lastAmount = -1;
    private bool _lastVisible;

    public override void _Process(double delta)
    {
        var barrier = TargetCreature?.GetPower<BarrierPower>();
        int amount = barrier?.Amount ?? 0;
        bool shouldShow = amount > 0;

        // 值没变就不重绘
        if (_lastAmount == amount && _lastVisible == shouldShow)
            return;

        SetDisplay(shouldShow, amount);
    }
}`,
      },
    },
    {
      heading: "本地化",
      body: [
        "三种语言，按卡牌、能力、遗物、药水、事件等领域分文件维护。俄语本地化由贡献者 @konnystra 提供（提交 9f5da8f）。",
      ],
      code: {
        file: "提交 9f5da8f",
        path: "v0.9.13",
        caption: "作者在提交信息里对这位贡献者的致谢。",
        code: `v0.9.13版本更新：
新增了俄语本地化文件（感谢@konnystra的大力支持！我们敬爱你呀！）`,
      },
    },
  ],
};

/** Section F — mechanics specification. */
export interface MechanicSpec {
  key: string;
  name: string;
  /** When it fires. */
  trigger: string;
  /** Where the number comes from. */
  source: string;
  /** How it relates to the other mechanics. */
  interaction: string;
  /** Implementation site. */
  impl: string;
  barrier?: boolean;
}

export const mechanicSpecs: MechanicSpec[] = [
  {
    key: "barrier",
    name: "屏障 Barrier",
    trigger: "格挡耗尽后、血量扣除前",
    source: "屏障层数（能力计数）",
    interaction: "吸收伤害时触发裁决与相关能力；破碎时触发「沉默之怒」",
    impl: "BarrierPower.ModifyHpLostBeforeOstyLate",
    barrier: true,
  },
  {
    key: "judgement",
    name: "裁决 Judgement",
    trigger: "屏障吸收过来自敌人的伤害之后",
    source: "裁决层数，可叠加力量、遗物与「以法之名」加成",
    interaction: "由屏障驱动；对攻击者造成伤害，可触发「复仇法典」",
    impl: "JudgementPower.TriggerJudgementDamageAsync",
  },
  {
    key: "thorn",
    name: "荆棘环身 Thorn Aura",
    trigger: "我方回合结束时",
    source: "荆棘环身层数",
    interaction: "对全体敌人造成伤害；对存活者追加「以法之名」层数的虚弱",
    impl: "ThornAuraPower.BeforeSideTurnEnd",
  },
  {
    key: "wolves",
    name: "狼群诅咒 Wolves' Curse",
    trigger: "诅咒牌被打出或自动打出时",
    source: "由携带该标签的卡牌决定",
    interaction: "带正面效果与风险；单回合触发次数有上限，达到上限后转为「狂欢时刻」",
    impl: "PenanceBaseCard.TriggerWolfAutoplay",
  },
];

/** Section H — current state and where to send feedback. */
export const studyCurrent = {
  body: [
    "模组仍在维护中，部分机制和数值仍在持续调整。",
    "提交问题时如果带上游戏版本、模组版本、使用的分支、是否联机以及复现步骤，会更容易定位。",
  ],
  channels: [
    {
      kind: "link" as const,
      label: "GitHub Issues",
      value: "Swordingman/STS2-PenanceMod",
      href: "https://github.com/Swordingman/STS2-PenanceMod/issues",
    },
    {
      kind: "link" as const,
      label: "Steam 创意工坊主页",
      value: "作者的全部发布",
      href: "https://steamcommunity.com/profiles/76561198180111626/myworkshopfiles/?appid=0&sort=score&browsefilter=myfiles&view=imagewall",
    },
    {
      kind: "text" as const,
      label: "QQ",
      value: "505392837",
    },
  ],
};
