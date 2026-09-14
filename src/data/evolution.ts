/**
 * Evolution content — the STS1 → STS2 comparison.
 *
 * Every snippet below is a REAL excerpt from the author's own source, copied
 * out of the repositories during the phase-1 audit. They are trimmed to the
 * lines that matter and annotated with a comment banner saying so; nothing is
 * paraphrased, prettified or invented.
 *
 * Source paths are shown to the reader so each claim can be checked.
 */

export interface CodeSnippet {
  /** File name, shown as the snippet's title. */
  file: string;
  /** Repository-relative path, shown as meta. */
  path: string;
  lang: "java" | "csharp";
  code: string;
  /** One line describing what this side does. */
  note: string;
}

export interface Comparison {
  id: string;
  /** Tab label, e.g. "屏障如何生效". */
  label: string;
  /** The question this pair answers. */
  question: string;
  sts1: CodeSnippet;
  sts2: CodeSnippet;
  /** What actually changed, and why it matters. */
  takeaway: string;
}

/** Row in the six-dimension overview table. */
export interface EvolutionRow {
  dimension: string;
  sts1: string;
  sts2: string;
}

export const evolutionRows: EvolutionRow[] = [
  { dimension: "扩展手段", sts1: "字节码补丁，51 处", sts2: "模型类注册，14 处补丁" },
  { dimension: "屏障的实现", sts1: "拦下伤害自己算抵扣", sts2: "覆写伤害管线钩子" },
  { dimension: "自定义 UI", sts1: "直接绘制到画面", sts2: "自定义 Godot 控件" },
  { dimension: "难度与预设", sts1: "自建选人界面控件", sts2: "配置项 + 动态面板" },
  { dimension: "动画运行时", sts1: "自带 Spine 3.8", sts2: "引擎提供 + 格式转换" },
  { dimension: "多人联机", sts1: "不存在", sts2: "逐玩家状态同步" },
];

export const comparisons: Comparison[] = [
  {
    id: "barrier",
    label: "屏障如何生效",
    question: "「屏障」在原版里并不存在。两代分别怎么把它接进伤害流程？",
    sts1: {
      file: "BarrierDamagePatch.java",
      path: "Penance/src/main/java/thePenance/patches/",
      lang: "java",
      note: "拦下玩家受伤方法，在指定字节码位置注入，自己完成抵扣与破碎判定。",
      code: `// 节选自 BarrierDamagePatch（省略定位器与外围分支）
if (damage >= barrierAmount) {
    // 【情况A：屏障破碎】
    damageBlockedByBarrier = barrierAmount;
    damageAmount[0] = damage - barrierAmount;

    barrier.amount = 0;
    barrier.updateDescription();

    // 移除屏障
    AbstractDungeon.actionManager.addToTop(
        new RemoveSpecificPowerAction(__instance, __instance, barrier)
    );

    // 只有屏障彻底破碎才触发的能力放这里
    if (__instance.hasPower(SilenceWrathPower.POWER_ID)) {
        SilenceWrathPower wrathPower =
            (SilenceWrathPower) __instance.getPower(SilenceWrathPower.POWER_ID);
        wrathPower.onBarrierBroken();
    }
} else {
    // 【情况B：屏障幸存】
    damageBlockedByBarrier = damage;
    barrier.amount -= damage;
    barrier.updateDescription();
    barrier.flash();

    damageAmount[0] = 0;
}`,
    },
    sts2: {
      file: "BarrierPower.cs",
      path: "sts2/penance_zhengshiban/PenanceModCore/Powers/",
      lang: "csharp",
      note: "作为能力模型覆写伤害管线的钩子，抵扣逻辑留在能力自己身上。",
      code: `// 节选自 BarrierPower.ModifyHpLostBeforeOstyLate
public override decimal ModifyHpLostBeforeOstyLate(
    Creature target, decimal amount, ValueProp props,
    Creature? dealer, CardModel? cardSource)
{
    var owner = Owner;

    if (owner == null || target != owner || amount <= 0
        || props.HasFlag(ValueProp.Unblockable) || Amount <= 0)
        return amount;

    decimal damageBlocked;

    if (amount >= Amount)
    {
        damageBlocked = Amount;
        decimal remainingDamage = amount - Amount;

        SetAmount(0);
        _pendingBarrierBroken = true;
        amount = remainingDamage;
    }
    else
    {
        damageBlocked = amount;
        SetAmount(Amount - (int)amount);
        amount = 0;
    }`,
    },
    takeaway:
      "STS1 里屏障是一个被硬塞进伤害流程的外部逻辑，抵扣代码住在补丁里；STS2 里它就是伤害管线的一个参与者和一个正常的能力模型。同样是「先扣屏障再扣血」，一个是拦截，一个是接入。",
  },
  {
    id: "barrier-ui",
    label: "屏障条怎么画",
    question: "屏障没有对应的界面元素，两代分别怎么把它画出来？",
    sts1: {
      file: "BarrierRenderPatch.java",
      path: "Penance/src/main/java/thePenance/patches/",
      lang: "java",
      note: "挂在血量渲染之后，用一张白色方块贴图按比例拉伸成条。",
      code: `// 节选自 BarrierRenderPatch.renderBarrier
float x = creature.hb.cX - creature.hb.width / 2.0F;
float y = creature.hb.cY - creature.hb.height / 2.0F + BAR_Y_OFFSET;

float maxHealth = (float) creature.maxHealth;
if (maxHealth <= 0) maxHealth = 1;

float scale = (float) amount / maxHealth;
if (scale > 1.0F) scale = 1.0F;

float targetWidth = creature.hb.width * scale;

sb.setColor(BARRIER_COLOR);
sb.draw(ImageMaster.WHITE_SQUARE_IMG, x, y, targetWidth, BAR_HEIGHT);

// --- 3. 绘制文字 ---
float textY = y + BAR_HEIGHT / 2.0F + (5.0F * Settings.scale);

FontHelper.renderFontCentered(sb, FontHelper.healthInfoFont,
        String.valueOf(amount), creature.hb.cX, textY, TEXT_COLOR);`,
    },
    sts2: {
      file: "BarrierBar.cs",
      path: "sts2/penance_zhengshiban/PenanceMod/scenes/",
      lang: "csharp",
      note: "是一个真正的 Godot 控件：每帧读值，靠脏检查决定要不要重绘。",
      code: `// 节选自 BarrierBar._Process
public override void _Process(double delta)
{
    if (TargetCreature == null)
    {
        SetDisplay(false, 0);
        return;
    }

    var barrier = TargetCreature.GetPower<BarrierPower>();
    int amount = barrier?.Amount ?? 0;

    bool shouldShow = amount > 0;

    // 值没变就什么都不做
    if (_lastAmount == amount && _lastVisible == shouldShow)
        return;

    SetDisplay(shouldShow, amount);
}`,
    },
    takeaway:
      "同样是「自己画一条」，STS1 是往别人的渲染流程里插一段绘制代码，STS2 是一个有自己生命周期、自己状态的界面组件（它还用多边形绘制了一个随比例变化的六边形进度条）。前者是寄生在渲染帧里，后者是引擎里的一个节点。",
  },
  {
    id: "difficulty",
    label: "难度与预设",
    question: "两代都需要「带不同初始条件的开局」，实现方式差在哪？",
    sts1: {
      file: "PenanceDifficultyHelper.java",
      path: "Penance/src/main/java/thePenance/character/",
      lang: "java",
      note: "自己在选人界面画控件、管命中框、存配置——因为原版没有这套东西。",
      code: `// 节选自 PenanceDifficultyHelper
public enum DifficultyLevel {
    NORMAL(0), HARD(1), HELL(2);
    int index;
    DifficultyLevel(int i) { this.index = i; }
}
public static DifficultyLevel currentDifficulty = DifficultyLevel.NORMAL;

// --- 核心变化：存储3张卡牌实例 ---
private static Map<DifficultyLevel, AbstractCard> difficultyCards =
    new HashMap<>();

// UI 控件
private static Hitbox leftHb =
    new Hitbox(70.0f * Settings.scale, 70.0f * Settings.scale);
private static Hitbox rightHb =
    new Hitbox(70.0f * Settings.scale, 70.0f * Settings.scale);

public static void saveDifficulty() {
    PenanceMod.penanceConfig.setInt("difficulty", currentDifficulty.index);
    PenanceMod.penanceConfig.save();
}`,
    },
    sts2: {
      file: "PenanceConfig.cs",
      path: "sts2/penance_zhengshiban/PenanceModCore/Scripts/",
      lang: "csharp",
      note: "同样的需求变成一个配置项，由框架负责存储，界面另行动态构建。",
      code: `// 节选自 PenanceConfig
[ConfigHoverTipsByDefault]
public sealed class PenanceConfig : SimpleModConfig
{
    [ConfigHideInUI]
    public static int CurrentSkinIndex { get; set; } = 0;

    [ConfigHideInUI]
    public static List<int> EnabledChallenges { get; set; } = new();

    // ===================================
    // 语音设置 (Voice Settings)
    // ===================================
    [ConfigSection("Voice Settings")]
    [ConfigHoverTip]
    public static VoiceLanguage CharacterVoice { get; set; } =
        VoiceLanguage.CN;
}`,
    },
    takeaway:
      "想做的事没变——让玩家选不同的开局条件。变的是这件事要花多少力气：STS1 得自己造控件、自己管输入、自己存盘；STS2 交给框架，代码只剩下一个声明。这是「想法没变，实现想法的方式变轻了」。",
  },
];
