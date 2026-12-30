---
title: 兼容与排错
description: 多版本兼容机制、/sgem compat、22 个调试 tag、操作日志与更新检测
slug: /compat
sidebar_position: 15
---

# 兼容与排错

## 多版本兼容是怎么做的

插件**启动时读服务端注册表**，把当前实际存在的属性、附魔、药水效果、物品读成快照。所以：

- 新版本新增的内容**自动可用**，不需要改配置；
- 配置里写了本版本没有的东西，**只跳过那一条**并记日志，其它内容照常工作；
- 数据包自定义的附魔 / 属性同样在注册表里，一样识别；
- 多个版本的子服可以**共用同一份配置**。

### 7 个版本功能模块

`config.yml` 的 `Compat.Modules` 里，每个模块可写：

| 值             | 含义                                           |
| -------------- | ---------------------------------------------- |
| `auto`（默认） | 由服务端注册表决定：有就开，没有就关           |
| `true`         | 强制开启（注册表里没有时相关配置会报「跳过」） |
| `false`        | 强制关闭（即使服务端支持也不启用）             |

| 模块                 | 管什么                                                                                                                                                |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Mace`               | 1.21+ 锤（`MACE`）的分类匹配与专属附魔（密度 / 穿透 / 风爆）                                                                                          |
| `Spear`              | 1.21.11+ 矛（`SPEAR`）的分类匹配与专属附魔「突进」（lunge）                                                                                           |
| `CopperEquipment`    | 1.21.9+ 铜盔甲 / 铜工具纳入 `ARMOR` / `TOOL` 分类                                                                                                     |
| `ModernAttributes`   | 1.20.5+ 新属性：`scale`、`block_interaction_range`、`entity_interaction_range`、`jump_strength`、`gravity`、`max_absorption`、`safe_fall_distance` 等 |
| `MiningAttributes`   | 1.21.2+ `submerged_mining_speed`、`mining_efficiency`、`movement_efficiency`                                                                          |
| `TrialEffects`       | 1.21+ 试炼密室药水效果：`oozing`、`infested`、`weaving`、`wind_charged`、`trial_omen`、`raid_omen`                                                    |
| `WaypointAttributes` | 26.x 新属性：`waypoint_transmit_range`、`waypoint_receive_range`、`camera_distance`                                                                   |

### 配置里写了本版本没有的东西怎么办

`Compat.OnMissingFeature`：

| 值                   | 行为                                                   |
| -------------------- | ------------------------------------------------------ |
| `skip`（默认，推荐） | 跳过这一条，控制台记一条说明                           |
| `warn`               | 同 `skip`，但每次都用醒目警告级别输出（排查配置时用）  |
| `strict`             | 加载配置时就报错，让服主必须改对才能启动（上线前自检） |

## `/sgem compat`

- `/sgem compat` —— 当前版本的能力简报：支持 / 不支持哪些能力、缺失项、技能函数可用数量、已停用模块；
- `/sgem compat all` —— **完整清单 + 配置自检**，会把问题分成两类：

| 自检结果                                            | 含义                                                             |
| --------------------------------------------------- | ---------------------------------------------------------------- |
| `配置自检: 未发现写错的条目`                        | 干净                                                             |
| `配置自检: N 处写错的条目 (任何版本都不会生效)`     | **你写错了**：附魔名 / 属性名 / 技能函数名拼错等，会给出拼写建议 |
| `配置自检: N 处内容当前版本不支持, 已跳过 (属正常)` | **版本不支持**：正常现象，不用改                                 |

装完插件第一件事就是跑一次 `compat all`（见 [安装与升级](/docs/install)）。

## 调试日志

```text
/sgem debug                     ← 开启（全部 tag），再执行一次关闭
/sgem debug off                 ← 关闭
/sgem debug Reward,GemManager   ← 只输出指定 tag
/sgem debug all                 ← 全部 tag
```

调试输出只进**服务器控制台**，不发游戏聊天栏。也可以写在 `config.yml`：`Debug: true` + `DebugTags: [Menu, GemManager]`。

22 个可用 tag：

| tag            | 看什么                                         |
| -------------- | ---------------------------------------------- |
| `Registry`     | 配置文件加载（宝石 / 菜单 / 技能 / 配方）      |
| `Compat`       | 版本兼容层（注册表快照 / 物品分类 / 能力探测） |
| `Command`      | `/sgem` 各子命令                               |
| `Menu`         | 工作台菜单的点击 / 拖拽 / 关闭 / 镶嵌          |
| `Workbench`    | 工作台菜单的打开与图标渲染                     |
| `Embed`        | 宝石镶嵌台的放入 / 校验 / 镶嵌                 |
| `GUI`          | `/sgem view` 与 `/sgem inspect` 面板           |
| `Editor`       | 游戏内编辑器保存与回滚                         |
| `GemUse`       | 右键 / 食用直接使用宝石                        |
| `Protect`      | 宝石防放置保护（拦截放方块 / 塞展示框）        |
| `GemManager`   | 镶嵌 / 拆除 / 给予的核心逻辑                   |
| `ItemFactory`  | 宝石物品构建与 NBT 读写                        |
| `Reward`       | 奖励函数执行                                   |
| `Skill`        | 技能触发判定                                   |
| `SkillExec`    | 技能函数执行                                   |
| `Buff`         | BUFF 定时引擎                                  |
| `Points`       | 点券账户                                       |
| `Money`        | Vault 经济                                     |
| `PlayerPoints` | PlayerPoints 插件对接过程                      |
| `Update`       | 版本更新检测与公告拉取                         |
| `Dismantle`    | 拆卸宝石（扣费 / 损坏判定）                    |
| `Rune`         | 符文锻造                                       |

## 日志与历史

| 位置                    | 内容                                                                                         |
| ----------------------- | -------------------------------------------------------------------------------------------- |
| `logs/operations-*.log` | 持久操作日志：时间、UUID、玩家名、操作类型、结果；5 个文件轮换，每个约 1 MiB；独立于 `Debug` |
| `/sgem history <玩家>`  | 本次启动以来缓存（最近 500 条）中该玩家最近 5 条，最新在前                                   |
| `data/points.yml`       | 内置点券账户                                                                                 |

日志用于排查与人工核对，**不是崩服恢复事务日志**，也不含完整物品备份。

## 配置加载是原子的

- 加载使用**临时注册表**：重复 ID、语法错误、关键引用错误会**拒绝整次加载**并保留旧的宝石 / 菜单 / 技能 / 配方 / 模块状态；
- 首次启动没有可回退的配置，加载失败会报错并停用插件，修正后重启用；
- 语言、调试这类全局设置不在回退范围内。

## 常用修复指令

| 现象                                             | 指令                                   |
| ------------------------------------------------ | -------------------------------------- |
| 装备上「生效了但没登记」的宝石（旧版本 BUFF 类） | `/sgem repair`（手持装备执行）         |
| 旧格式配置 / 旧字段                              | `/sgem migrate`                        |
| 改完配置想立即生效                               | `/sgem reload`（叶权限默认值改动除外） |

## 更新检测与公告

```yaml
UpdateChecker:
  Enabled: true
  Announcement: true
  AdminPermission: snowygems.admin
  NotifyAdminOnJoin: true
  AnnouncementThrottleMinutes: 5
  Timeout: 5
```

- 服务器完全启动后（控制台出现 `Done`）静默联网检测一次版本号与公告；
- 拥有 `AdminPermission` 或 OP 的玩家上线时会单独收到同样的提示，公告按 `AnnouncementThrottleMinutes` 节流（`0` = 不节流）；
- 想完全关掉：`Enabled: false`；
- 联网失败不会影响功能。
