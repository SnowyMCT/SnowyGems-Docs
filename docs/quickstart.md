---
title: 快速上手
description: 五分钟走通第一颗宝石：拿宝石 → 镶嵌 → 查看 → 拆卸
slug: /quickstart
sidebar_position: 3
---

# 快速上手

这一页假设你已经把 `jar` 文件丢进 `plugins/` 并启动过一次服务器，所有配置文件都已经生成完备。

## 快速上手步骤

```text
/sgem compat                                     ← 1. 看这个版本支持什么
/sgem give 你的名字 生命宝石                       ← 2. 拿一颗示例宝石
/sgem open 宝石镶嵌台                              ← 3. 把宝石和一件盔甲分别放进去，点确认
/sgem inspect                                    ← 4. 手持那件盔甲看镶了什么
/sgem open 宝石拆卸台                              ← 5. 拆除，会收费
```

:::tip[ ]

步骤 3 中打开的 `宝石镶嵌台` 页面可以在 `/gui/gui.yml` 中设置。

步骤 5 中打开的 `宝石拆卸台` 页面可以在 `/gui/dis.yml` 中设置。 
:::

## 玩家常用指令

| 指令                                   | 作用                                      |
| -------------------------------------- | ----------------------------------------- |
| `/sgem open 宝石镶嵌台`                | 把宝石镶到装备上                          |
| `/sgem open 宝石拆卸台`                | 把已镶嵌的宝石拆下来（收费 + 有概率损坏） |
| `/sgem open 符文镶嵌台` / `符文分解台` | 符文类宝石的专属界面                      |
| `/sgem inspect`                        | 只读查看手持装备上镶了哪些宝石            |
| `/sgem catalog`                        | 只读宝石图鉴                              |
| `/sgem use`                            | 使用手持的兑换券 / 饮品类宝石             |
| `/sgem rune`                           | 打开符文锻造界面（配方预览 / 合成）       |

这些默认所有人可用（权限节点默认值都是 `TRUE`），完整列表见 [指令一览](/docs/commands) 与 [权限节点](/docs/permissions)。

## 想自己改一颗宝石

看 [宝石配置](/docs/gems)，或者直接在游戏里 `/sgem editor` 改（保存即校验，写错会自动回滚）。

下面是一颗最简单的宝石：

```yaml
# plugins/SnowyGems/gems/AttributeGem.yml
生命宝石:                      # 宝石 ID，全局唯一，中英文皆可
  Name: 生命宝石
  Require:
    - ARMOR                   # 只能镶在盔甲上
  Display: "&c&l生命宝石"
  Tips:
    - "&7镶嵌后生命上限 +1"
  Material: REDSTONE
  Success: 100
  SuccessTip: "&f生命上限&c&l+1"
  Rewards:
    - Attribute{name=health;operation=0;slot=auto;var=v+1;limit=5}
```

改完执行 `/sgem reload` 生效。

## 下一步看什么

- 想改指令 / 权限 → [指令一览](/docs/commands)、[权限节点](/docs/permissions)
- 想加新宝石 → [宝石配置](/docs/gems)、[奖励函数](/docs/rewards)
- 想写技能 / BUFF → [技能引擎](/docs/skills)、[常驻 BUFF](/docs/buffs)
- 配了没效果 → [兼容与排错](/docs/compat)、[FAQ](/docs/faq)
