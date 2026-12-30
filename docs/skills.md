---
title: 技能引擎
description: 技能怎么写：Lore 触发、触发标记、技能行语法、24 个技能函数、条件与嵌套
slug: /skills
sidebar_position: 8
---

# 技能引擎

技能绑在**装备的 lore 文本**上，不硬编码在宝石里。想给某件装备加技能，往 lore 写一行标记就行；技能的行为写在 `plugins/SnowyGems/skills/*.yml` 里。

所以整条链路是：

```text
宝石 Rewards 往装备 lore 写一行标记   ← 例如 LoreAdd{lore="&b疾风步"} 或 LoreVar{...}
        ↓
玩家的装备上有这行文本
        ↓
skills/*.yml 里 Lore 相同的技能被激活
        ↓
事件(右键/攻击/挖矿/定时)命中触发标记 → 执行 Skills 里的技能行
```

## 一个技能定义长什么样

```yaml
# plugins/SnowyGems/skills/ExampleSkills.yml
疾风步:
  Lore: "&b疾风步"                    # 装备上出现这行文字 → 这个技能生效
  Cooldown: 6.0                        # 冷却(秒)
  CooldownTip: ActionBar{p=&b疾风冷却;s=&b%.2fs;empty=&8|;full=&b|;length=40}
  Skills:
    - Velocity{forward=1.8;up=0.35} ~onShiftUse
    - Particle{name=CLOUD;count=30} ~onShiftUse
    - Sound{name=ENTITY_ENDER_DRAGON_FLAP;pitch=1.6} ~onShiftUse
```

| 字段          | 说明                                                                              |
| ------------- | --------------------------------------------------------------------------------- |
| *（节点名）*  | 技能 ID，全局唯一；`Switch` 形态切换用的就是这些名字                              |
| `Lore`        | 触发标记文本（去色后按包含关系匹配），不写这个技能的 `Skills` 就不会自动生效      |
| `Cooldown`    | 冷却秒数；主动技能与定时技能**共用**同一份「玩家 + 技能 ID」冷却                  |
| `CooldownTip` | 冷却提示模板，见下                                                                |
| `Slot`        | 限定技能来源栏位：`mainhand` `offhand` `head` `chest` `legs` `feet`（默认不限定） |
| `Skills`      | 技能行列表                                                                        |

技能行两种写法都行：

```yaml
Skills:
  # 一行式
  - Blink{distance=120} ~onHit:EGG @Location
  # YAML 式(游戏内编辑器保存成这种)
  - action: Potion
    type: "SPEED"
    level: "1"
    duration: "5"
    trigger: "onShiftUse"
    target: "Self"
```

## 触发标记

写在技能行末尾，`~onUse` 这种形式；一行可以挂多个（`~onUse ~onAttack`），命中多个时**只执行一次**。

| 标记                    | 触发时机                                                           |
| ----------------------- | ------------------------------------------------------------------ |
| `~onUse`                | 右键使用                                                           |
| `~onShiftUse`           | 潜行 + 右键                                                        |
| `~onSwing`              | 左键挥臂                                                           |
| `~onShiftSwing`         | 潜行 + 左键（三叉戟 / 矛这类没有可靠 AnimationEvent 的物品也能用） |
| `~onAttack`             | 近战攻击命中实体                                                   |
| `~onKill`               | 击杀实体                                                           |
| `~onHit`                | 发射物命中（任意类型）                                             |
| `~onHit:ARROW` 等       | 发射物命中指定类型（`ARROW` / `TRIDENT` / `EGG` …）                |
| `~onLaunch`             | 发射物射出（任意类型）                                             |
| `~onLaunch:SNOWBALL` 等 | 发射物射出指定类型                                                 |
| `~onBreak`              | 挖掉方块                                                           |
| `~onDamaged`            | 物品即将损失耐久                                                   |
| `~onTimer`              | 每秒轮询（常驻 BUFF 用，见 [常驻 BUFF](/docs/buffs)）              |

随时用 `/sgem triggers` 查看这一份清单。

:::warning[矛不是发射物]
1.21.11 的矛是近战武器，不会触发 `onLaunch` / `onHit`。矛的技能请用 `onUse` / `onShiftUse` / `onSwing` / `onAttack`。
:::

## 目标 `@`

| 写法           | 指向                                                                                 |
| -------------- | ------------------------------------------------------------------------------------ |
| 不写 / `@Self` | 施法玩家自己                                                                         |
| `@Entity`      | 这次触发命中的生物（攻击 / 击杀 / 命中时才有；没有目标时整行跳过，不会退回玩家自身） |
| `@Location`    | 发射物命中点（`~onHit` 时），没有命中点时退回玩家位置                                |

嵌套函数里没写 `@` 的子动作**继承外层目标**；显式写 `@Self` 可以切回玩家。

## 技能函数（`/sgem skills` 可查当前版本可用清单）

### 位移与战斗

| 函数        | 别名               | 参数与说明                                                      |
| ----------- | ------------------ | --------------------------------------------------------------- |
| `Blink`     | Teleport / 闪现    | `{distance=10}` 沿视线瞬移；写 `@Location` 则传送到发射物命中点 |
| `Velocity`  | Push / 击退 / 冲刺 | `{forward=1.5;up=0.5}` 相对朝向，或 `{x=0;y=1;z=0}` 绝对分量    |
| `Damage`    | 伤害               | `{amount=5}` 对目标造成伤害（配 `@Entity`）                     |
| `Heal`      | 治疗 / 恢复        | `{amount=5}`                                                    |
| `Fire`      | 点燃 / 燃烧        | `{ticks=100}`，20 tick = 1 秒                                   |
| `Lightning` | 闪电 / 雷击        | `{damage=true}`，`false` 只有视觉效果                           |

### 反馈

| 函数        | 别名                 | 参数与说明                                                                            |
| ----------- | -------------------- | ------------------------------------------------------------------------------------- |
| `Chat`      | Message / Msg / 消息 | `{m=&a技能发动!}`                                                                     |
| `ActionBar` | 动作栏               | `{m=&b蓄力完成}`                                                                      |
| `Title`     | 标题                 | `{m=主标题;s=副标题;fadeIn=10;stay=40;fadeOut=10}`                                    |
| `Sound`     | 音效                 | `{name=ENTITY_PLAYER_LEVELUP;volume=1;pitch=1}`，名字随版本走注册表，写错会跳过并提示 |
| `Particle`  | 粒子                 | `{name=FLAME;count=20;ox=0.5;oy=0.5;oz=0.5;speed=0}`                                  |
| `Command`   | Cmd / 命令           | `{c=give %player% diamond 1;as=console}`，`as` 可选 player / op / console             |

### 药水

| 函数          | 别名                     | 参数与说明                                                                                                    |
| ------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `Potion`      | PotionBuff / Buff / 药水 | `{type=SPEED;level=2;duration=10}`，duration 单位是**秒**                                                     |
| `Debuff`      | 负面                     | `{type=move;duration=5}`（`move`=强力缓慢，`fly`=禁飞），或直接写效果名 `{type=BLINDNESS;level=1;duration=5}` |
| `ClearPotion` | RemovePotion / 清除效果  | `{type=POISON}`；不写 `type` 清除全部                                                                         |

### 物品

| 函数      | 别名            | 参数与说明                                                                                                 |
| --------- | --------------- | ---------------------------------------------------------------------------------------------------------- |
| `Enchant` | 附魔            | `{name=sharpness;level=5}`；`level=0` 移除并记住原等级，`level=restore` 恢复记住的等级，不写 `level` 则 +1 |
| `Repair`  | 修复 / 耐久     | `{amount=100}`，`amount=full` 完全修复                                                                     |
| `Switch`  | 形态切换 / 切换 | `{s=精准;时运}`：两个形态各自是一个技能定义（见下）                                                        |

### 控制流

| 函数     | 别名             | 说明                                             |
| -------- | ---------------- | ------------------------------------------------ |
| `All`    | Group / 组合     | 依次执行多个嵌套函数，全部执行完才结束           |
| `Chance` | Random / 概率    | `{p=0.3;...}` `p` 是 0~1 的概率                  |
| `If`     | Condition / 条件 | `{c=health<0.3;...}` 条件成立才执行嵌套          |
| `Delay`  | 延迟             | `{t=20;...}` 延迟若干 tick（20 tick = 1 秒）     |
| `Repeat` | 循环             | `{times=3;interval=10;...}` 重复执行，可指定间隔 |
| `Reward` | Do / 执行        | `{Chat{m=&a触发!}}` 把效果包一层（兼容老写法）   |

`If` 可用的变量：`health`（生命比例 0~1） `raw_health` `max_health` `food` `level` `y` `target_health` `target_raw_health`，运算符 `>` `>=` `<` `<=` `==` `!=`。

## 组合与条件示例

```yaml
处刑:
  Lore: "&4处刑"
  Cooldown: 8.0
  Skills:
    - All{Damage{amount=8};Particle{name=CRIT;count=30}} ~onAttack @Entity
    - Chance{p=0.5;Fire{ticks=60}} ~onAttack @Entity
    - Delay{t=20;Sound{name=ENTITY_WITHER_SPAWN;pitch=0.6}} ~onAttack
```

每一行独立判定、独立执行：`@Entity` 没有目标的行会直接跳过，`Chance` 未命中只是不做，不影响同一技能里其它行。

## 从 lore 读数值（多等级技能）

```yaml
疾风步:
  Lore: "&b[技能] 疾风步"
  Cooldown: 6.0
  Skills:
    - Velocity{forward=$LORE:[技能] 疾风步?1$;up=0.3} ~onShiftUse
```

`$LORE:标签?默认值$` 会去装备 lore 里找含「标签」的那一行，取它**后面**出现的数字；找不到就用默认值。这样同一个技能 ID 可以靠 lore 上的等级（I / II / III）自然变强，还不会因为换等级而重置冷却。

:::note[为什么要去色]
lore 里颜色码是穿插在文字中间的（`§6§l[§c§lBUFF§6§l] §b§l生命提升 3`），插件会先统一去色再比较，所以配置里写纯文本标签即可。
:::

## 形态切换（Switch）

```yaml
精准时运切换:
  Lore: "§2Shift+右键切换模式(精准/时运)"
  Cooldown: 4.0
  Skills:
    - Switch{s=精准;时运} ~onShiftUse

精准:
  Skills:
    - RewardSwitch{Enchant{name=SILK_TOUCH;level=restore}}
    - RewardSwitch{Enchant{name=LOOT_BONUS_BLOCKS;level=0}}
    - RewardSwitch{ActionBar{m="&b&l切换为精准模式"}}

时运:
  Skills:
    - RewardSwitch{Enchant{name=LOOT_BONUS_BLOCKS;level=restore}}
    - RewardSwitch{Enchant{name=SILK_TOUCH;level=0}}
    - RewardSwitch{ActionBar{m="&a&l切换为时运模式"}}
```

- `Switch{s=形态A;形态B}` 在两个技能定义之间切换，**形态名就是技能定义的节点名**；
- 每个形态用 `RewardSwitch{...}` 声明「进入这个形态要做什么」，不需要触发标记；
- 引擎会从配置反推当前是哪个形态（看哪个形态的特征附魔还在装备上），所以掉线重连也认得出；
- `level=0` 移除附魔时会把原等级记进物品 NBT，`level=restore` 再原样挂回去 —— 来回切不会丢等级。

## 冷却与提示

```yaml
CooldownTip: ActionBar{p=&f闪现冷却时间;s=&a%.2fs;empty=&f|;full=&a|;length=75}
```

`CooldownTip` 支持 `ActionBar{...}` / `Title{...}` / `none` 三种发送方式前缀（与 [语言与文案](/docs/language) 里的前缀语法一致），`%.2f` 会被替换成剩余秒数。

- 至少一条技能效果成功才会进入冷却；成功排入 `Delay` / `Repeat` 任务也算施放成功；
- 定时技能按 主手 → 副手 → 头 → 胸 → 腿 → 脚 的顺序检查装备，同 ID 每轮最多成功施放一次（不会自动挑等级最高的那件）；
- `Slot: [head, chest]` 可以限制定时技能只从这些栏位的装备上生效；主动交互技能目前以主手为入口。

## 安全上限

每次施放共享：最多 256 次函数分派、16 层嵌套、128 个延迟任务。延迟任务在 `reload` 后失效；玩家离线 / 死亡或目标失效时不执行。

## 调试技能

```text
/sgem debug Skill,SkillExec,Buff
```

- `Skill` 看触发判定，`SkillExec` 看每个函数的执行；
- `/sgem skills <关键字>` 过滤函数清单，不可用的函数会标 `✘` 并写明原因。
