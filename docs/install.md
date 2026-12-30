---
title: 安装与升级
description: 装进服务器、首次启动会释放哪些文件、升级时怎么不丢配置
slug: /install
sidebar_position: 2
---

# 安装与升级

## 安装

1. 把 `SnowyGems-x.y.z.jar` 放进 `plugins/`。
2. 启动服务器，插件会释放默认配置到 `plugins/SnowyGems/`。
3. 跑一次 `/sgem compat` —— 先确认自己这个版本**有什么、没有什么**。
4. `/sgem give <你的 ID> 生命宝石` 拿一颗，配一件盔甲，走一遍 `/sgem open 宝石镶嵌台` 确认工作正常。
5. 照抄 `gems/` 里最接近你需求的示例更改。

:::tip[第 3 步别跳过]
`/sgem compat all` 会把「服务端不支持」和「配置写错了」分成两类列出来。
:::

## 装好之后的目录结构

```
plugins/SnowyGems/
├── config.yml              全局设置（语言、调试、兼容、更新检测…）
├── gems/                   宝石定义；文件名 = /sgem view 里的分类名
│   ├── ArtisanGem.yml          9 颗匠心宝石
│   ├── AttributeGem.yml        属性类
│   ├── EnchantGem.yml          附魔类
│   ├── ExpeditionRune.yml      远征符文（16 种）+ 符砂 + 符文匣
│   ├── FunctionGem.yml         功能性（修复 / 改名 / 无限耐久…）
│   ├── ModernGem.yml           新版本特性（锤、矛、铜装备…）
│   ├── PlayerGem.yml           右键直接生效的券 / 药水
│   ├── PotionGem.yml           药水 BUFF 宝石
│   ├── RuneGem.yml             红 / 蓝 / 绿 / 技能符文 I
│   └── RuneUpgrade.yml         上述符文的 II 级
├── skills/                 技能定义（主动技能与常驻 BUFF 都在这里）
│   ├── DefaultSkills.yml
│   ├── DefaultBuffs.yml
│   ├── ExampleSkills.yml
│   ├── ExpeditionSkills.yml
│   └── ModernBuffs.yml
├── gui/                    菜单布局（字符网格）
│   ├── gui.yml                 宝石镶嵌台 / 符文镶嵌台
│   ├── rune.yml                符文分解台
│   ├── dis.yml                 宝石拆卸台
│   └── editor.yml              编辑器界面
├── dismantle/              拆卸定价规则
│   ├── default.yml             默认方案 + 示例规则
│   └── potions.yml             药水宝石的点券价
├── runes/                  符文锻造配方
│   ├── forge.yml               基础符文配方
│   └── packs/expedition.yml    远征符文 32 条合成 / 升级 / 回收
├── lang/                   玩家可见文案
│   ├── zh_CN.yml  zh_TW.yml  en_US.yml  ko_KR.yml
├── logs/                   operations-*.log 持久操作日志
└── data/                   内置点券账户（points.yml）
```

**默认文件只在缺失时释放，不会覆盖你已经改过的文件。** 升级后新增的默认文件会自动补上；新增的语言节点会自动补进现有 `lang/*.yml`，但不覆盖你已经改过的行。

## 升级

1. **备份**插件目录与世界 / 玩家物品数据，先在测试服验证。
2. 正常停服（不要只 `/sgem reload` —— 换 jar 需要重启）。
3. 替换 `plugins/` 里的 jar，**保留整个 `SnowyGems/` 数据目录**。
4. 启动后看控制台有没有 `配置加载失败` 之类的报错，再跑一次 `/sgem compat all`。
5. 用旧装备 / 旧技能 / 旧符文配方回归一遍。

:::warning 不要删数据目录来“更新默认配置”
删掉 `plugins/SnowyGems/` 会连你自己的宝石 ID 一起删掉 —— 已经发到玩家手上的物品会变成「未知宝石」。想停用某个默认包见 [符文与锻造](/docs/runes)，想停用某条规则用 `Enabled: false`。
:::

## 首次启动时插件会做什么

- 释放缺失的默认文件（`gems/` `skills/` `gui/` `dismantle/` `runes/` `lang/`）；
- 读取服务端注册表，建立属性 / 附魔 / 药水 / 物品的快照；
- 打印一行版本能力简报（可用 `Compat.ReportOnStartup: false` 关掉）；
- 注册 22 个权限节点（两个伞节点 + 20 个功能节点，见 [权限节点](/docs/permissions)）；
- 服务器 `Done` 之后静默联网检测一次更新与公告（可用 `UpdateChecker.Enabled: false` 关掉）。

## 旧配置迁移

从更早版本（`0.0.5` 版本之前）升级过来时，用 `/sgem migrate`：

- 它会把旧文件格式转成当前格式，并把原文件备份（命令回执里给出备份的绝对路径）；
- 旧版写在宝石里的拆卸字段（`RemoveTip`、带 `onRemove` 标记的奖励）现在会被忽略，价格与成功率要移到 `dismantle/` 目录 —— 加载时控制台会给一条 warning 提示你这么做。

## 全局设置速览

`config.yml` 里最常动的几项（完整注释在文件里）：

| 键                         | 默认             | 作用                                                       |
| -------------------------- | ---------------- | ---------------------------------------------------------- |
| `Debug` / `DebugTags`      | `false` / `[]`   | 控制台调试输出与 tag 白名单，见 [兼容与排错](/docs/compat) |
| `Lang`                     | `zh_CN`          | 设置插件使用的语言文件，见 [语言与文案](/docs/language)    |
| `Points.Provider`          | `Internal`       | 点券后端：`Internal` 或 `PlayerPoints`                     |
| `DismantleProtection.Lore` | `['&c不可拆卸']` | 装备说明里含这行文字时，整件装备的宝石都不可拆卸           |
| `tagged-blocks`            | 13 种方块        | 允许被 `/sgem mark` 标记成镶嵌台 / 锻造台的方块            |
| `Compat.OnMissingFeature`  | `skip`           | 配置使用到本版本不支持的东西时：`skip` / `warn` / `strict` |
| `Compat.Modules.*`         | 全 `auto`        | 7 个版本功能模块的开关                                     |
| `UpdateChecker.*`          | 全开             | 更新检测与公告，见 [兼容与排错](/docs/compat)              |
