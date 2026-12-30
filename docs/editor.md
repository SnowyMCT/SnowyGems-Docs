---
title: 游戏内编辑器
description: /sgem editor：不改文件也能改宝石与符文配方，保存即校验、失败自动回滚
slug: /editor
sidebar_position: 13
---

# 游戏内编辑器

执行下面的指令开启。

```text
/sgem editor
```

自由文本在铁砧界面里输入。保存时会自动运行完整校验，**校验失败自动回滚**到保存前的内容。

权限：`snowygems.edit`（默认仅 OP）。

## 能改什么

| 类型     | 位置                                   | 可改内容                                          |
| -------- | -------------------------------------- | ------------------------------------------------- |
| 宝石     | `gems/<分类>.yml`                      | 全部字段 + `Rewards` 动作列表 + `Gems` 随机池权重 |
| 符文配方 | `runes/forge.yml`、`runes/packs/*.yml` | `Display` `Result` `Amount` `Ingredients`         |

## 字段分组

字段分组和 `gems/*.yml` 里的键一一对应（中文说明在编辑器里 hover 就有）：

| 组   | 字段                                                                                  |
| ---- | ------------------------------------------------------------------------------------- |
| 基础 | `Name` `Type` `Enabled` `Success` `Embed` `TrackApplied` `Removable` `RandomGiveItem` |
| 外观 | `Display` `Material` `Texture` `Color` `Glow` `Tips` `Gui` `SuccessTip` `FailTip`     |
| 限制 | `Require` `Slot` `ExclusiveGroup` `Cooldown` `Eat` `GiveItem`                         |

- 列表类字段（`Tips`、`Require`、`Gui`）在铁砧里用 `|` 分隔多个条目；
- `Type` 可选 普通 / 玩家 / 随机 三种；
- `Success` 范围 0~100；
- `Embed` 是「同 ID 在单件装备上的数量上限」，0 = 不限。

:::caution[两个字段的现状]

- `Enabled` 对**宝石**目前不参与加载（配方文件里的 `Enabled` 才生效）；想停用一个宝石请从 `gems/` 里移除或改成别的 ID；
- `Slot`（限定栏位）是**技能定义**用的字段，宝石配置里不读取。
  :::

## 编辑奖励动作

`Rewards` 可以在编辑器里逐条编辑，写的是**短格式**：

```text
Attribute name=health, operation=0, var=v+2, limit=10
```

自带的模板（点一下就填好）：

| 模板     | 内容                                                               |
| -------- | ------------------------------------------------------------------ |
| 空动作   | `Empty`                                                            |
| 属性加成 | `Attribute name=health, operation=0, slot=auto, var=v+1, limit=10` |
| 添加说明 | `LoreAdd lore=&7新说明`                                            |
| 修改名称 | `Name name=&f新名称`                                               |
| 无限耐久 | `Unbreakable`                                                      |
| 点券     | `Point amount=0`                                                   |
| 金币     | `Money amount=0`                                                   |
| 经验等级 | `ExpLevel amount=0`                                                |

保存后会变成标准写法（YAML 式或一行式），加载时与手写等效。想写更复杂的参数（嵌套 `Conditional` / `All` 这类）建议直接改文件。

## 保存、校验与回滚

1. 在界面上点保存 → 写入文件；
2. 立刻用**临时注册表**试加载全部配置；
3. 成功 → 应用新内容并提示耗时；
4. 失败（语法错误、重复 ID、引用了不存在的宝石…）→ **自动回滚到保存前**，并告诉你哪里错了。

:::danger[不要把玩家正在使用的 ID 删掉]
删除一个仍被装备使用的宝石 ID，那件装备上的这颗宝石就再也拆不掉也返还不了。
:::

## 界面本身也能改

编辑器的按钮与文字在 `gui/editor.yml` 与语言文件里，不喜欢默认排版可以直接改。

## 调试

```text
/sgem debug Editor,Registry
```
