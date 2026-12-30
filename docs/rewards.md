---
title: 奖励函数
description: Rewards 列表里的全部函数、参数、表达式变量与写法（字符串式 / YAML 式）
slug: /rewards
sidebar_position: 7
---

# 奖励函数

一颗宝石的 `Rewards` 是一个列表，**从上到下顺序执行**；每一条就是一次函数调用。

两种写法**等价**：

```yaml
Rewards:
  # ① 一行式（配置简短，旧示例文件的写法）
  - Attribute{name=health;operation=0;slot=auto;var=v+1;limit=5}
  - Enchant{name=sharpness;limit=5}

  # ② YAML 式（可读性好，游戏内编辑器保存成此写法）
  - action: Point
    amount: "500"
  - action: Conditional
    condition: "$LORE:[BUFF] 生命提升?:$>=3"
    then:
      action: Attribute
      name: health
      var: v+1
```

参数用 `;` 分隔（一行式）或直接写成键值（YAML 式）。

## 函数总表

| 函数                   | 主要参数                                             | 作用                                    | 可撤销     |
| ---------------------- | ---------------------------------------------------- | --------------------------------------- | ---------- |
| `Attribute`            | `name` `operation` `slot` `var` `limit`              | 给装备加属性修饰符                      | ✅          |
| `Enchant`              | `name` `level` `limit` `var`                         | 增 / 减附魔等级                         | ✅          |
| `LoreAdd`              | `lore` `mode` `locator` `limit` `force`              | 往 lore 加一行                          | ✅          |
| `LoreReplace`          | `old` `new`（或 `lore`）`locator`                    | 替换 lore 里的一行                      | ✅          |
| `LoreVar`              | `lore` `var` `inv` `format` `limit` `locator` `mode` | lore 里维护一个可堆叠的数字             | ✅          |
| `Name`                 | `name`                                               | 改物品显示名称                          | ✅          |
| `Unbreakable`          | —                                                    | 设为无法破坏                            | ✅          |
| `ItemFlag`             | `HIDE_ENCHANTS` 等标记名                             | 加物品标记（隐藏附魔说明等）            | ✅          |
| `SkillToNbt`           | —                                                    | 把 [技能]/[BUFF] 行收进 NBT（隐技粉尘） | ✅          |
| `Conditional`          | `condition` `reward`/`then` `roman`                  | 条件成立才执行嵌套奖励                  | 取决于嵌套 |
| `ItemGive` / `ItemSet` | `gem` `amount`                                       | 发宝石物品                              | ❌          |
| `ItemTake`             | `GEM:<宝石ID>`                                       | 收走指定宝石物品                        | ❌          |
| `Point`                | `amount`（表达式）                                   | 给点券                                  | ❌          |
| `Money`                | `amount`（表达式）                                   | 给金币（需 Vault）                      | ❌          |
| `ExpLevel`             | `amount`                                             | 给经验等级                              | ❌          |
| `MaxHealth`            | `amount` `limit`                                     | 直接改最大生命上限                      | ❌          |
| `Durability`           | `amount`                                             | 修耐久（一次性，不登记）                | ❌          |
| `Command`              | `command`/`commands` `as` `requireEffect`            | 以玩家 / 控制台身份执行命令             | ❌          |
| `Empty`                | —                                                    | 空动作（占位）                          | ❌          |

:::tip[**「可撤销」这一列很重要**：]

拆卸一颗宝石时，其每条奖励都必须**支持撤销并且撤销成功**，才会移除这条镶嵌记录并进入返还判定。如果混合了金币、修复这类不可撤销效果的记录，拆卸会拒绝并提示「**此记录包含不可撤销的效果，无法拆卸返还**」。

:::

## 逐项说明

### Attribute —— 属性加成

```yaml
- Attribute{name=health;operation=0;slot=auto;var=v+1;limit=5}
```

| 参数        | 说明                                                                                                                                                              |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`      | 属性名。走服务端注册表解析，支持新旧写法与常见别名（`health` `attack_damage` `armor` `toughness` `safe_fall` `block_reach` `mining_efficiency` `scale` `move` …） |
| `operation` | `0` 加法、`1` 乘基数、`2` 乘总值（越界会报错）                                                                                                                    |
| `slot`      | `auto`（按装备类型自动判断）或 `hand` `head` `chest` `legs` `feet` `off_hand`                                                                                     |
| `var`       | 以当前累计值 `v` 计算新值，如 `v+1`、`v+0.5`、`v-0.1`                                                                                                             |
| `limit`     | 上限（按方向比较绝对值）。到达上限时这次镶嵌视为「未生效」，不消耗宝石                                                                                            |

- `var` 与 `limit` **只针对宝石累计加的值**，不含装备自带属性；
- 装备自带的护甲 / 韧性 / 击退抗性会被固化进 NBT 再合并，所以下界合金套镶属性宝石后原数值不会消失；
- 同一属性、同 `operation`、同 `slot` 共用一份累计值；`limit` 比当前累计值更小导致「反而变弱」时会被拒绝，不会降级；
- 例子：`Attribute{name=safe_fall;operation=0;slot=auto;var=v+2;limit=6}`（靴子，安全落地距离）。

### Enchant —— 附魔

```yaml
- Enchant{name=sharpness;limit=5}          # 每镶一次 +1，最高 5 级
- Enchant{name=density;level=3}            # 直接设为 3 级
- Enchant{name=lunge;var=v+1;limit=3}      # 用表达式算新等级
- Enchant{name=looting;level=0}            # 移除附魔并记住原等级
- Enchant{name=looting;level=restore}      # 恢复上次记住的等级(形态切换用)
```

不写 `level` 时默认当前等级 +1；附魔名同样走注册表，支持数据包自定义附魔。

### LoreAdd / LoreReplace / LoreVar —— Lore

三项都是「在装备说明里维护内容」，区别在于：

| 函数          | 适用的场景                                                    |
| ------------- | ------------------------------------------------------------- |
| `LoreAdd`     | 加一行固定文字（符文标记、[BUFF] 行）                         |
| `LoreReplace` | 把某一行换成另一行（升级文案）                                |
| `LoreVar`     | 维护「前缀 + 数字」，每次镶嵌按表达式递增，拆卸按实际增量回退 |

```yaml
- LoreAdd{lore="&c强攻 I"}
- LoreReplace{old="&c强攻 I";new="&c强攻 II"}
- LoreVar{lore="&7宝石等级: ";var=v+1;inv=v-1;format=%.0f;limit=v<=3}
```

- `LoreAdd` 支持 `locator`（定位在这行后面/前面插入）、`mode=after|before|line`、`limit`（最多存在几行）、`force`；
- `LoreVar` 支持 `format`（如 `%.2f%%`）、`inv`（拆卸时的逆运算，默认 `v-1`）、`limit`（写成关于 `v` 的条件，如 `v<=3`）；
- 老物品没有撤销记录时，`LoreVar` 会按 `inv` 退回一颗，归零后整行删掉。

### Name / Unbreakable / ItemFlag / SkillToNbt / Durability

```yaml
- Name{name="&c&l永恒之刃"}
- Unbreakable
- ItemFlag{HIDE_ENCHANTS}
- SkillToNbt
- Durability{amount=300}
```

- `SkillToNbt` 就是「匠心隐技粉尘」干的事：把装备上的 `[技能]` / `[BUFF]` 行藏进 NBT，**效果继续生效**；先拆粉尘再拆别的宝石，否则会被拒绝（`请先拆下技能隐藏粉尘，再修改装备上的宝石`）；
- `Unbreakable`、`ItemFlag`、`SkillToNbt` 都保存撤销凭据，拆卸时能原样还原；
- `Durability` 是**一次性**修复，不登记、不可撤销。修装备用的宝石请配 `TrackApplied: false`。

### ItemGive / ItemTake / Point / Money / ExpLevel / MaxHealth

```yaml
- ItemGive{gem=点券兑换券-500;amount=2}
- ItemTake{GEM:红色符文I=1}          # 注意: 参数名就是 GEM:<宝石ID>, 值写数量
- Point{amount=500}                  # 支持表达式, 如 100*3
- Money{amount=1000}
- ExpLevel{amount=5}
- MaxHealth{amount=2;limit=40}
```

- `ItemTake` 在随机宝石里也可用：抽奖之前先收走「票」；
- `Point` 需要点券商可用：后端见 [经济与点券](/docs/economy)；
- `Money` 走 Vault，没装 Vault 时会失败并记日志。

### Command

```yaml
- Command{command="give %player% diamond 1";as=console}
- Command{command="say 你好 %player%";as=player}
```

`as` 可选 `player`（默认）/ `op` / `console`；`%player%` 会替换为执行玩家名。带 `commands` 参数（要执行多条、但至少一条成功才算生效）时默认 `requireEffect=true`。

### Conditional

```yaml
- action: Conditional
  condition: "$LORE:[BUFF] 生命提升?:$>=3"
  then:
    action: Attribute
    name: health
    var: v+1
```

条件语法 `$LORE:<定位文本>?:$<运算符><数值>`：从物品 lore 里找到含该文本的行，取其后的数字与目标值比较。支持 `== != >= <= > <`；`roman: true` 时把行尾的罗马数字（I / II / III…）当数值。条件不成立时这条奖励什么都不做（不算失败）。

## 行尾标记

奖励行尾可以挂标记，控制它**什么时候执行**：

| 标记         | 含义                             |
| ------------ | -------------------------------- |
| `$onSuccess` | 只在镶嵌阶段执行（默认）         |
| `$onRemove`  | 只在拆卸阶段执行（撤销旧逻辑用） |
| `$ignorable` | 这条失败也不算整次失败（可忽略） |

YAML 写法里对应 `phase: remove` 与 `ignorable: true`。

## 执行与失败的语义

1. 宝石的 `Success` 判定为失败 → **整份 Rewards 都不执行**，只按 `FailTip` 提示并消耗宝石；
2. 判定成功 → 顺序执行每条奖励；
3. **一条都没真正生效** → 整次镶嵌判为失败、**不消耗宝石**（防止「宝石没了但装备没变」）；
4. 登记「已镶嵌」的条件是装备**真的被改动了**（属性 / 附魔 / lore / NBT 任一处），而不是「有可撤销奖励」；
5. 游戏内编辑器保存奖励时写的是短格式，例如 `Attribute name=health, operation=0, var=v+2, limit=10`，加载时会自动转换成标准写法。
