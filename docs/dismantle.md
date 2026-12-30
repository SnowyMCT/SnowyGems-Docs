---
title: 拆卸系统
description: 拆一颗宝石要多少钱、成功率多少：dismantle/ 规则、表达式变量、保护与审计
slug: /dismantle
sidebar_position: 11
---

# 拆卸系统

拆卸的入口是 `/sgem open 宝石拆卸台`（权限 `snowygems.dismantle`）。价格与成功率**不在 `gems/` 里**，而是独立放在 `plugins/SnowyGems/dismantle/*.yml`。

拆一颗宝石的流程：

1. 放入装备 → 界面列出这件装备上**已登记**的宝石（可翻页）；
2. 点某一颗 → 按规则算出金币 / 点券 / 经验费用与成功率；
3. 扣费 → 掷成功率 → 逐条撤销这颗宝石的奖励（属性修饰符、附魔、lore、NBT…）；
4. 成功则移除这条镶嵌记录并返还宝石；失败则**宝石损坏**，记录也移除。

费用不够会直接拒绝，**不会更改装备**。

## 规则文件

`dismantle/` 下可以有多个文件，按路径排序加载，**整个目录只能有一个 `Default`**。

```yaml
# dismantle/default.yml
Default:
  Rarity: 1
  Cost:
    Money: "100 + (rarity - 1) * 25 + (total - 1) * 10 + damage * 0.5 + enchants * 20"
    Points: 0
    Exp: 0
  Success: "80 - (rarity - 1) * 3 - (total - 1) * 2"

Rules:
  precious-gems:
    Priority: 100
    Match:
      GemIds: ["神生命宝石", "神速度宝石"]
    Rarity: 4
    Cost:
      Money: "100 + rarity * 50 + total * 20 + enchants * 20"
      Points: "rarity * 100 + same * 50"
      Exp: "rarity + total"
    Success: "85 - rarity * 5 - damage * 0.05"

  armor-example:
    Enabled: false
    Priority: 200
    Match:
      Equipment: [ARMOR]
    Cost:
      Exp: "total + enchants"
```

| 字段                                                                     | 说明                                                                  |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `Enabled`                                                                | 文件顶层或单条规则里都可写 `false`                                    |
| `Default.Rarity` / `Default.Cost.{Money,Points,Exp}` / `Default.Success` | 必填，作为兜底方案                                                    |
| `Rules.<id>.Priority`                                                    | 叠加顺序，**从低到高**；同优先级按规则 ID 排序                        |
| `Rules.<id>.Match.GemIds`                                                | 宝石 ID 列表                                                          |
| `Rules.<id>.Match.Categories`                                            | 分类名（= `gems/` 里的文件名，不含扩展名）                            |
| `Rules.<id>.Match.Equipment`                                             | 装备范围，写法与宝石的 `Require` 相同（`ARMOR`、`WEAPON`、`_SWORD`…） |
| `Rarity` / `Cost` / `Success`                                            | 覆盖对应字段；**没写的字段继承上一层**                                |

- 三个 `Match` 条件都满足才算命中；一个都不写表示「全都匹配」；
- `Money` / `Points` / `Exp` / `Success` 四个公式各自独立覆盖，所以一条规则可以只改点券价格；
- 文件里有不认识的字段会直接报错（拼错不会静默失效）。

## 表达式

变量：

| 变量          | 含义                                              |
| ------------- | ------------------------------------------------- |
| `rarity`      | 当前珍贵程度（来自规则，默认是 `Default.Rarity`） |
| `total`       | 这件装备上已登记的宝石总数                        |
| `same`        | 其中与本次这颗同 ID 的数量                        |
| `damage`      | 装备损坏百分比 0~100                              |
| `enchants`    | 附魔种数                                          |
| `unbreakable` | 是否无法破坏（0 或 1）                            |

运算符与函数：`+ - * / ()`，以及 `min(a,b)`、`max(a,b)`、`clamp(value,min,max)`。

结果处理：

- 金币保留 2 位小数并**向上取整**到分；点券 / 经验向上取整成整数；
- 负数或超出上限会报错，不会变成「倒给钱」；
- `Success` 会被夹到 0~100。

## 保护：哪些东西不可拆卸

| 方式                                               | 效果                                                                                          |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `config.yml` 的 `DismantleProtection.Lore`         | 装备说明里包含其中任一文字时，**整件装备**的宝石都不能拆卸（仍可镶嵌）。默认 `['&c不可拆卸']` |
| 装备的 PDC 里写 `snowygems:no_dismantle`（BYTE=1） | 同上，由其它插件 / 数据包打标                                                                 |
| 宝石配置 `Removable: false`                        | 只有这颗宝石不能拆卸                                                                          |
| 奖励里含不可撤销效果（点券、金币、命令、修复…）    | 拆卸被拒绝并提示「此记录包含不可撤销的效果，无法拆卸返还」                                    |
| 撤销凭据缺失或效果已被外部改动                     | 拆卸取消并提示「效果已改变或缺少撤销记录，拆卸已取消」                                        |

拆卸台每点一次都会复查 `snowygems.dismantle`（撤销权限立刻生效）。若扣费后拆卸失败，费用会自动退回；万一退款失败，日志里会记下来并提示玩家联系管理员。

## 与金币 / 点券的配合

```yaml
# dismantle/potions.yml
Rules:
  potion-500:
    Priority: 100
    Match:
      GemIds: ["渗浆药水", "盘丝药水", "寄生药水", "隐身药水"]
    Rarity: 2
    Cost:
      Money: 100
      Points: 500
    Success: 80
```

- 金币走 Vault；点券后端见 [经济与点券](/docs/economy)；

- 经验指**玩家等级**，不够就拒绝；

- 旧版本把点券花费写在宝石 `Rewards` 里的做法已废弃，统一迁到 `dismantle/`，加载时控制台会给警告提示。

## 审计与排查

- `/sgem history <玩家>` 看最近 5 条记录（动作 `拆卸`，结果 `已拆卸，宝石返还` / `已拆卸，宝石损坏` / `取消，费用已退`）；
- 持久日志：`plugins/SnowyGems/logs/operations-*.log`（5 个轮换，每个约 1 MiB，含时间、UUID、玩家名、操作类型与结果）；
- `/sgem debug Dismantle,Money,Points` 看扣费与损坏判定的每一步；
- `/sgem compat all` 会检查 `dismantle/` 里的公式是否引用了不存在的变量。
