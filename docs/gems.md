---
title: 宝石配置
description: gems/*.yml 的每一个字段：三种宝石类型、Require 写法、上限与互斥、随机宝石
slug: /gems
sidebar_position: 6
---

# 宝石配置

所有宝石都写在 `plugins/SnowyGems/gems/*.yml` 里。

- **一个节点 = 一颗宝石**，节点名就是它的 **宝石 ID**（全局唯一，`/sgem give` 用的就是它）；
- **文件名（不含扩展名）会变成分类名**，也就是 `/sgem view` 里的分组，所以按用途分文件就自动有了分类；
- 首次启动释放 10 个示例文件，共 195 颗宝石，直接复制最接近需求的那颗改。

## 字段总表

| 字段                     | 类型   | 默认     | 说明                                                                                          |
| ------------------------ | ------ | -------- | --------------------------------------------------------------------------------------------- |
| *（节点名）*             | 字符串 | —        | 宝石 ID，全局唯一；改 ID 会让已发出去的旧物品变成「未知宝石」                                 |
| `Name`                   | 字符串 | 同 ID    | 内部名称，用于辨认                                                                            |
| `Type`                   | 枚举   | `NORMAL` | `NORMAL` 镶嵌类 / `PlayerGem` 右键直接生效 / `RandomGem` 抽奖                                 |
| `Require`                | 列表   | 空=不限  | 可镶嵌的装备范围，见 [Require 写法](#require-写法)                                            |
| `Display`                | 字符串 | 空       | 物品在游戏里显示的名字，支持 `&` 颜色码                                                       |
| `Tips`                   | 列表   | 空       | 物品说明（lore）多行                                                                          |
| `Material`               | 字符串 | 无       | 物品图标材质，如 `REDSTONE`、`HEAVY_CORE`                                                     |
| `Texture`                | 字符串 | 无       | 玩家头颅的 base64 纹理；写了会用 `PLAYER_HEAD` 并保留 `Glow`                                  |
| `Color`                  | 字符串 | 无       | 皮书 / 药水等的颜色                                                                           |
| `Glow`                   | 布尔   | `false`  | 是否显示附魔光效                                                                              |
| `Success`                | 0–100  | `100`    | 镶嵌成功率，失败时消耗宝石并按 `FailTip` 提示                                                 |
| `Embed`                  | 整数   | `0`      | **同 ID 在一件装备上的数量上限**（按已登记实例计数），`0` = 不限                              |
| `ExclusiveGroup`         | 字符串 | 空       | 互斥组名：同组内不同 ID 不能共存于一件装备                                                    |
| `TrackApplied`           | 布尔   | `true`   | `false` 时不登记「已镶嵌实例」，适合修复石这类一次性物品                                      |
| `Removable`              | 布尔   | `true`   | `false` 表示只能镶嵌、不能拆卸                                                                |
| `Eat`                    | 布尔   | `false`  | 允许通过食用触发（饮品类），仍受 `snowygems.use` 控制                                         |
| `Gui`                    | 列表   | 空       | 限定只能在哪些菜单里使用（填菜单名），空 = 通用镶嵌台受理                                     |
| `SuccessTip` / `FailTip` | 字符串 | 语言文件 | 成功 / 失败时给玩家的提示；写 `none` 表示不提示                                               |
| `Rewards`                | 列表   | 空       | 奖励函数列表，见 [奖励函数](/docs/rewards)                                                    |
| `Gems`                   | 映射   | 空       | 仅 `RandomGem`：子宝石 ID → 权重                                                              |
| `GiveItem`               | 布尔   | `false`  | 仅 `RandomGem`：`true` 时把抽中的子宝石作为物品放进背包；`false` 则当场执行子宝石的 `Rewards` |

:::note[`Embed` 计算的是「已经登记在该装备上的这份宝石」的条数] 
`TrackApplied: false` 的宝石不产生登记，所以不受 `Embed` 与 `ExclusiveGroup` 约束。
:::

## 三种宝石类型

### NORMAL（默认，镶嵌类）

放进镶嵌台的宝石槽，选中装备，确认。流程是：`Require` 校验 → `Embed` / `ExclusiveGroup` 校验 → 掷 `Success` → 顺序执行 `Rewards` → 装备真的被改动时登记实例。

**如果掷中成功但奖励不生效生效**（例如附魔名写错、当前版本没有这个属性），此次镶嵌**失败、不消耗宝石**，玩家可直接重试 —— 避免出现「宝石已使用但装备没变化」的现象。

### PlayerGem（右键直接生效）

兑换券、药水、礼包这类不需要选中装备的宝石。右键使用（或 `Eat: true` + 食用、`/sgem use`、菜单里的 `USE_GEM` 按钮），使用 `snowygems.use` 权限。

```yaml
点券兑换券-500:
  Name: 点券兑换券-500
  Type: PlayerGem
  Display: "&8&l&k||&9&l点券兑换券&8&l&k||"
  Tips:
    - "&7获得&9500&f点券"
    - "&7(&c!&7) 右键使用"
  SuccessTip: "none"
  Rewards:
    - action: Point
      amount: "500"
```

### RandomGem（开箱抽奖）

右键后按 `Gems` 里的权重抽一颗子宝石：

```yaml
随机点券兑换券:
  Name: 随机点券兑换券-500-10000
  Type: RandomGem
  SuccessTip: "none"
  Gems:
    点券兑换券-10000: 1
    点券兑换券-2000: 10
    点券兑换券-1000: 20
    点券兑换券-500: 69
```

- `GiveItem: false`（默认）：**当场执行**抽中子宝石的 `Rewards`（随机点券券直接到账用这个）；
- `GiveItem: true`：把抽中的子宝石**作为物品**放进背包（背包满则掉在安全地面），礼包类用这个。

## Require 写法

`Require` 是列表，命中**任意一条**即通过（OR 语义）。支持的写法：

| 写法                      | 含义                     | 例子                                                                                                                                                                                                                                               |
| ------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NOTHING` / `ALL` / `ANY` | 无条件通过               | `Require: [NOTHING]`                                                                                                                                                                                                                               |
| 分类关键字                | 由注册表建立的索引决定   | `WEAPON` `TOOL` `ARMOR` `SWORD` `PICKAXE` `AXE` `SHOVEL` `HOE` `HELMET` `CHESTPLATE` `LEGGINGS` `BOOTS` `MACE` `SPEAR` `RANGED` `MELEE` `BOW` `CROSSBOW` `TRIDENT` `SHIELD` `ELYTRA` `TOOL` `ANIMAL_ARMOR` `HEAD` `CHEST` `LEGS` `FEET` `OFF_HAND` |
| `_后缀`                   | 物品名以此结尾，任意材质 | `_SWORD`、`_SPEAR`                                                                                                                                                                                                                                 |
| `前缀*`                   | 物品名以此开头           | `COPPER_*`                                                                                                                                                                                                                                         |
| `LORE:文本`               | 物品 lore 里包含这段文字 | `LORE:&7已强化`                                                                                                                                                                                                                                    |
| 精确物品名                | 材质名完全匹配           | `DIAMOND_SWORD`                                                                                                                                                                                                                                    |

写错时 `/sgem compat all` 会报「既不是当前版本的物品名，也不是可用的分类关键字」，并列出可用分类。

:::warning[矛是近战武器不是发射物]
1.21.11 版本加入的矛（`SPEAR`）属于 `WEAPON` / `MELEE` / `SPEAR`，**不属于** `RANGED`；它的技能用 `onUse` / `onShiftUse` / `onSwing` / `onAttack` 触发， 不要使用 `onHit:TRIDENT`。
:::

## 上限与互斥

```yaml
我的攻击宝石:
  Name: 我的攻击宝石
  Material: DIAMOND
  Require: [WEAPON]
  Embed: 2                 # 同一件装备最多镶 2 颗
  ExclusiveGroup: attack-style   # 同组内不允许另一种宝石共存
  Rewards:
    - Attribute{name=attack_damage;operation=0;slot=auto;var=v+1;limit=2}
```

- 预览与实际执行**共用同一套规则**，批量镶嵌会逐颗重新校验；
- `Embed` 只管「同 ID 的数量」，`ExclusiveGroup` 只管「不同 ID 不能同组」，互不替代。

## 其它写法

```yaml
突进宝石:
  Name: 突进宝石
  Require: [SPEAR]
  Display: "&e&l突进宝石"
  Tips:
    - "&7为矛的突进等级 +1(上限3级)"
  Material: BREEZE_ROD
  Glow: true
  Rewards:
    - Enchant{name=lunge;limit=3}
```

- `Gui: [符文镶嵌台]` 把宝石锁到某个自定义菜单（示例里的红 / 蓝 / 绿符文就是这么做的）；
- 带概率与多条奖励的稀有宝石：

```yaml
战锤大师宝石:
  Name: 战锤大师宝石
  Require: [MACE]
  Display: "&8&l战锤大师宝石"
  Material: HEAVY_CORE
  Glow: true
  Success: 40                  # 40% 成功率
  SuccessTip: "&f锤已成为神话武器"
  FailTip: "&c镶嵌失败了..."
  Rewards:
    - Enchant{name=density;limit=5}
    - Enchant{name=breach;limit=4}
    - Enchant{name=wind_burst;limit=3}
    - Attribute{name=safe_fall;operation=0;slot=hand;var=v+3;limit=9}
```

## 写完之后

1. `/sgem reload` —— 配置有重复 ID、奖励语法错误、关键引用缺失时会**拒绝整次加载**并保留旧注册表，详见 [兼容与排错](/docs/compat)；
2. `/sgem compat all` —— 检查写错的条目与当前版本不支持的条目；
3. `/sgem give <自己> <新ID>` → `/sgem open 宝石镶嵌台` 实测一次；
4. 或者用 [游戏内编辑器](/docs/editor) 直接改，保存即校验。
