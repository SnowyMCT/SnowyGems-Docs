---
title: 经济与点券
description: 金币走 Vault、点券的内置账户与 PlayerPoints 后端
slug: /economy
sidebar_position: 14
---

# 经济与点券

插件里会花钱 / 给钱的地方：点券（`Point` 奖励、拆卸费用）、金币（`Money` 奖励、拆卸费用）、经验等级（`ExpLevel` 奖励、拆卸费用）。

## 金币：Vault

- 奖励 `Money{amount=...}` 与拆卸费用里的金币都走 Vault；
- 没装 Vault（或没有经济插件）时，`Money` 奖励会失败并在控制台输出一条 error：`未检测到 Vault 经济插件, Money 奖励未生效`；
- 换算 / 精度由你的经济插件决定，插件只负责存 / 取。

## 点券：两种后端

```yaml
# config.yml
Points:
  Provider: Internal      # Internal(默认) 或 PlayerPoints
```

| 后端           | 数据位置                                              | 适用                             |
| -------------- | ----------------------------------------------------- | -------------------------------- |
| `Internal`     | `plugins/SnowyGems/data/points.yml`（同步 YAML 存储） | 单机 / 测试服 / 没有点券插件的服 |
| `PlayerPoints` | 由 PlayerPoints 插件管理                              | 正式服推荐                       |

:::warning[Internal 不推荐用在正式服]
它是同步读写的 YAML 简易账户，配置注释里也写着「不推荐在正式服务器中使用」。正式服请装 [PlayerPoints](https://modrinth.com/plugin/playerpoints) 插件并把 `Provider` 改成 `PlayerPoints`。
:::

明确配置 `PlayerPoints` 之后，如果未检测到 `PlayerPoints` 插件，**点券交易会暂停**并输出一次警告，**不会**退回内置账户 —— 避免两个账户体系并存导致数据错乱。

## 点券在哪些地方出现

| 场景                       | 配置位置                                           |
| -------------------------- | -------------------------------------------------- |
| 发点券（兑换券 / 礼包）    | 宝石 `Rewards: [Point{amount=500}]`                |
| 收点券（抽奖要先买票之类） | 宝石 `Rewards` 里用负数额，如 `Point{amount=-100}` |
| 拆卸收点券                 | `dismantle/*.yml` 的 `Cost.Points`                 |

## 示例：一个点券兑换券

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

## 调试

```text
/sgem debug Points
/sgem debug Money
/sgem debug PlayerPoints
```

以上命令分别对应内置点券账户、Vault 金币、PlayerPoints 插件对接过程。看「为什么点券没到账」时先执行它们。
