---
title: 常驻 BUFF
description: 装备 lore 带标记就持续生效的 BUFF：onTimer、等级叠加、隐藏与拆卸
slug: /buffs
sidebar_position: 9
---

# 常驻 BUFF

常驻 BUFF 就是**触发标记为 `~onTimer` 的技能**。引擎每秒（20 tick）扫一遍在线玩家的 6 个装备栏位，装备 lore 命中某个技能定义的 `Lore`，就执行它的 `onTimer` 行。

```yaml
# plugins/SnowyGems/skills/DefaultBuffs.yml
夜视:
  Lore: "&6&l[&c&lBUFF&6&l] &b&l夜视"
  Skills:
    - action: "PotionBuff"
      type: "NIGHT_VISION"
      duration: "9"
      trigger: "onTimer"
```

如果这个技能的 `Lore` 同时也有匹配的 NBT 技能名，两者可以用宝石互相转换。

## 写一个常驻 BUFF

```yaml
伤害吸收:
  Lore: "&6&l[&c&lBUFF&6&l] &b&l伤害吸收 "
  Skills:
    - action: "PotionBuff"
      type: "ABSORPTION"
      duration: "9"
      level: "$LORE:[BUFF] 伤害吸收?1$"
      trigger: "onTimer"
```

要点：

- **`Lore` 标记会去色 + trim 后做包含匹配**。上例 lore 末尾那个空格是有意为之：写进装备的行通常是 `[BUFF] 伤害吸收4`（数字紧贴标签），所以标记以空格收尾更稳；
- `duration` 要**大于 1 秒**（示例都是 5~12 秒），这样每秒刷新一次能续上，同时卸下装备后效果会在几秒内自然消失；
- `level` 用 `$LORE:标签?默认值$` 从装备 lore 里读等级，所以一件装备可以按 lore 上的数字决定 BUFF 等级（见 [技能引擎](/docs/skills#从-lore-读数值多等级技能)）；
- 一个装备上同一个 BUFF 定义每轮只会成功施放一次。

## 常驻 BUFF 也可以带条件

`onTimer` 走的是同一套技能函数，所以 `If` / `Chance` / `All` 都能用：

```yaml
血怒:
  Lore: "&c[BUFF] 血怒"
  Skills:
    - If{c=health<0.5;Potion{type=STRENGTH;level=1;duration=5}} ~onTimer
```

`If` 的变量见 [技能引擎](/docs/skills#控制流)。

## 限定时段 / 栏位

```yaml
远征/夜航:
  Lore: '&b[BUFF] 远征/夜航'
  Slot:
    - head
  Cooldown: 0
  Skills:
    - action: "Potion"
      type: "NIGHT_VISION"
      level: "1"
      duration: "12"
      trigger: "onTimer"
```

`Slot` 可以是 `mainhand` `offhand` `head` `chest` `legs` `feet`，不写表示 6 个栏位都算。扫描顺序固定为 主手 → 副手 → 头 → 胸 → 腿 → 脚。

## 怎么“安装”到装备上

两种方式，都在宝石的 `Rewards` 里做：

```yaml
# ① 固定写一行 [BUFF] 标记(示例里的药水类宝石都是这样)
Rewards:
  - LoreAdd{lore: "&6&l[&c&lBUFF&6&l] &b&l发光"}

# ② 可堆叠等级: 用 LoreVar 维护「前缀 + 数字」
Rewards:
  - LoreVar{lore="&7[BUFF] 生命提升 ";var=v+1;inv=v-1;format=%.0f;limit=v<=3}
```

用 `LoreVar` 的宝石拆卸时会按 `inv`（默认 `v-1`）退回，归零后整行删掉。

## 隐藏 BUFF 文字

「匠心隐技粉尘」的 `Rewards` 是 `SkillToNbt`：把装备上的 `[技能]` / `[BUFF]` 行收进 NBT，**效果继续生效**但看不见。

- 想修改装备上的其它宝石时，**先拆粉尘**，否则会被拒绝（`请先拆下技能隐藏粉尘，再修改装备上的宝石`）；
- 拆卸粉尘时隐藏的文本会追加回可见说明，但**不保证恢复原来的行位置**；
- 隐藏期间粉尘自身也按普通宝石记录，可以正常拆卸。

## 卸载装备之后

卸下装备只是**停止续加**：已经施加的药水效果会等自然到期（示例里夜视最多约 12 秒，其余定时效果约 5 秒）。这是设计如此 —— 不是删除效果，不会出现「卸下装备瞬间 buff 还在很久」或「瞬间清空」的突兀感。

## 排查 BUFF 不生效

```text
/sgem debug Buff,Skill
```

- `Buff` 会打印「谁的哪件装备命中了哪个 BUFF 定义」，相同内容不会重复刷；
- 标记匹配失败通常只有两个原因：**lore 里少了那行字**（看看是不是被隐技粉尘收进 NBT 了），或者**配置里的 `Lore` 与实际写进装备的文字不一致**（颜色 / 空格）。
