---
title: 符文与锻造
description: 符文镶嵌台、/sgem rune 合成、runes/*.yml 配方写法、远征符文包
slug: /runes
sidebar_position: 10
---

# 符文与锻造

符文是**带 `Gui` 限制的宝石**：它只在指定的菜单里生效。整套系统由三块组成：

| 组件                | 位置                                                                          | 作用                        |
| ------------------- | ----------------------------------------------------------------------------- | --------------------------- |
| 符文定义            | `gems/*.yml`（示例在 `RuneGem.yml`、`RuneUpgrade.yml`、`ExpeditionRune.yml`） | 符文本身，就是宝石          |
| 符文镶嵌台 / 分解台 | `gui/gui.yml`、`gui/rune.yml`                                                 | 4 个专用槽位 / 用分解券分解 |
| 合成与回收配方      | `runes/forge.yml`、`runes/packs/*.yml`                                        | `/sgem rune` 里的锻造列表   |

## 符文就是宝石

```yaml
红色符文I:
  Name: 红色符文I
  Gui: [符文镶嵌台]            # 只在“符文镶嵌台”受理
  Require: [WEAPON, TOOL]
  Display: '&c红色符文 I'
  Material: RED_DYE
  Glow: true
  Success: 100
  Tips:
    - '&7一级符文 · 红色符文'
    - '&7向物品添加 Lore 标记「强攻 I」；具体属性由其他插件读取'
  Rewards:
    - action: LoreAdd
      lore: "&c强攻 I"
```

- `Gui: [符文镶嵌台]` 让它在通用镶嵌台里无法使用，只认可指定菜单；
- 示例里的红 / 蓝 / 绿 / 技能符文只负责往装备上加 lore 标记，属性交给别的插件读（也可以自己换成 `Attribute` / `Enchant` 等任意 [奖励函数](/docs/rewards)）；
- `Require` 依旧检查装备类型：`[WEAPON, TOOL]` 等。

### 符文镶嵌台

`gui/gui.yml` 里的「符文镶嵌台」给了 4 个专属宝石槽：

```yaml
符文镶嵌台:
  Permission: snowygems.rune
  Items:
    B:
      Type: GEM_SLOT
      Require: 蓝色符文
      Amount: 1
    G:
      Type: GEM_SLOT
      Require: 绿色符文
      Amount: 1
    R:
      Type: GEM_SLOT
      Require: 红色符文
      Amount: 1
    S:
      Type: GEM_SLOT
      Require: 技能符文
      Amount: 1
```

`GEM_SLOT` 的 `Require` 决定了这个槽位能放哪些宝石，写法见 [界面与菜单](/docs/menus#槽位与按钮类型)。

### 符文分解台

`gui/rune.yml` 的「符文分解台」演示了 `USE_GEM` 类型的按钮：往工具槽放符文，点「分解」按钮执行 `符文分解券` 的 `Rewards`（受 `snowygems.use` 管）。

## 配方文件

配方放在 `runes/forge.yml` 与 `runes/packs/` 第一层的 `*.yml` / `*.yaml`：

```yaml
Recipes:
  red-1:
    Display: '&c合成红色符文 I'
    Result: 红色符文I
    Ingredients:
      符文碎片: 24
  red-2:
    Display: '&c升级红色符文 II'
    Result: 红色符文II
    Ingredients:
      红色符文I: 3
      符文碎片: 20
  recycle-red-2:
    Display: '&6回收红色符文 II'
    Result: 符文碎片
    Amount: 30                 # Result 的数量, 默认 1
    Ingredients:
      红色符文II: 1
```

| 字段                | 说明                                                |
| ------------------- | --------------------------------------------------- |
| `Enabled`           | 文件顶层或单条配方里都可以写 `false` 停用           |
| `Display`           | `/sgem rune` 里显示的标题                           |
| `Result` / `Amount` | 产出的宝石 ID 与数量（`Amount` 必须为整数，默认 1） |
| `Ingredients`       | 材料：宝石 ID → 数量                                |

- `Result` 与 `Ingredients` 引用的是 `gems/` 里的**宝石 ID**；
- 同一个配方 ID 不能重复定义；**冲突或引用了不存在的 ID，会拒绝整次重载并保留旧注册表**；
- 不递归加载更深层目录，也不加载 `runes/` 根目录里其它草稿文件。

## 锻造界面 `/sgem rune`

- 左侧是配方列表，点开可以看**配方详情与确认**（材料「拥有 / 需要」一目了然）；
- **只扣主背包**里带宝石 ID 的物品，不读取副手、装备或光标；
- 合成**必定成功**，没有额外金币费用，**没有随机失败**；
- 缺料、背包空间不足、背包在确认时发生变化，都会**保持背包原样**并提示；
- 预览与确认之间配方被重载会提示你重新打开。

## 远征符文包（示例大礼包）

`runes/packs/expedition.yml` 里 32 条配方把 `ExpeditionRune.yml` 的 16 种符文串成完整循环：

| 系列 | 等级   | 效果与适用装备                                  |
| ---- | ------ | ----------------------------------------------- |
| 星锋 | I / II | 剑的主手攻击力 +1 / +2                          |
| 磐岩 | I / II | 对应盔甲槽位护甲 +1 / +2                        |
| 生息 | I / II | 对应盔甲槽位生命上限 +2 / +4 点                 |
| 轻捷 | I / II | 靴子移动速度属性 +0.01 / +0.02（不是百分比）    |
| 矿脉 | I / II | 主手持镐续加急迫 I / II                         |
| 疾行 | I / II | 主手持剑潜行右键：速度 I / II，5 秒，冷却 12 秒 |
| 夜航 | 单级   | 佩戴头盔续加夜视                                |
| 潮息 | 单级   | 佩戴头盔续加水下呼吸                            |
| 净毒 | 单级   | 主手持剑潜行右键清除中毒，成功后冷却 10 秒      |
| 轻羽 | 单级   | 主手持剑潜行右键获得 6 秒缓降，冷却 16 秒       |

- 实际 ID 是 `远征星锋符文I`、`远征夜航符文` 这种形式；
- 每件装备同 ID 最多一颗，同系 I / II 互斥；疾行 / 净毒 / 轻羽还共用一个「主动符文」互斥组，避免同一次潜行右键触发多个主动符文；
- 矿脉与疾行两个等级共用**同一个技能 ID**，等级从固定 lore 数字读取 —— 换 I / II 不会刷新同一技能的冷却；
- 锻造 / 回收：I 级 = 24 符砂（回收得 8），II 级 = 3 颗同系 I 级 + 16 符砂（回收得 24），单级符文 = 32 符砂（回收得 10）；「远征符文匣」右键等概率开出六种 I 级符文之一；
- **升级 / 回收只动背包里未镶嵌的符文**，不会改装备上已有的等级。想换 II 级：先按原拆卸规则拆下 I 级，再镶 II 级；
- 符砂是独立材料 ID，不自动兑换旧的「符文碎片」，插件也不会自动发材料，自己接商店 / 任务：

```text
/sgem give 玩家名 远征符砂 128
/sgem give 玩家名 远征符文匣 1
/sgem give 玩家名 匠心轻落宝石 1
/sgem give 玩家名 远征疾行符文I 1
```

## 停用默认包

不想用远征符文包又不影响已发出去的物品：

```yaml
# plugins/SnowyGems/runes/packs/expedition.yml 顶层
Enabled: false
```

:::danger[**不要用删除 ID 或删除文件的方式来停用**] 

按照上述方法停用默认包就可以让已发放物品失去定义；如果直接删默认文件，下次加载还会被补回来。

:::
