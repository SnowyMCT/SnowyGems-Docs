---
title: 权限节点
description: 22 个权限节点、两个伞节点、菜单细粒度权限，以及 LuckPerms 配方
slug: /permissions
sidebar_position: 5
---

# 权限节点

主命令 `/sgem`，权限节点 `snowygems.command`。每个子命令都有独立节点，另外提供 `snowygems.user` / `snowygems.admin` 两个**伞节点**。

共 **22 个节点**：2 个伞节点 + 20 个功能节点。

> **默认值**：`snowygems.user` 及其 8 个子节点 = **所有人可用**（`TRUE`）；`snowygems.admin` 及其 12 个子节点 = **仅 OP**（`OP`）。

## 节点层级

```text
snowygems.admin   [默认 OP]
├─ 12 个管理节点   [默认 OP]
└─ snowygems.user  [默认 TRUE]
   └─ 8 个玩家节点  [默认 TRUE]
```

- 给 `snowygems.admin` ⇒ 实际拿到全部 20 个功能节点（12 管理 + 8 玩家）。
- 给 `snowygems.user` ⇒ 只拿到 8 个玩家节点，无管理节点。

## 全部节点

| 节点                  | 默认 | 归属   | 控制内容                                                      |
| --------------------- | ---- | ------ | ------------------------------------------------------------- |
| `snowygems.user`      | TRUE | 伞节点 | 打包下面 8 个玩家节点                                         |
| `snowygems.admin`     | OP   | 伞节点 | 打包 12 个管理节点 + `snowygems.user`                         |
| `snowygems.command`   | TRUE | user   | `/sgem` 主命令本身（所有子命令的入口）                        |
| `snowygems.open`      | TRUE | user   | `/sgem open <菜单>`；右键被 `/sgem mark` 标记过的方块也走这条 |
| `snowygems.embed`     | TRUE | user   | 「宝石镶嵌台」菜单：把宝石镶到装备上                          |
| `snowygems.dismantle` | TRUE | user   | 「宝石拆卸台」菜单：把已镶嵌的宝石拆下来                      |
| `snowygems.rune`      | TRUE | user   | `/sgem rune`、「符文镶嵌台」、「符文分解台」                  |
| `snowygems.inspect`   | TRUE | user   | `/sgem inspect`：只读查看装备上镶了什么                       |
| `snowygems.catalog`   | TRUE | user   | `/sgem catalog`：只读图鉴                                     |
| `snowygems.use`       | TRUE | user   | 使用宝石（全部通道，见 [指令一览](/docs/commands)）           |
| `snowygems.view`      | OP   | admin  | `/sgem view`：浏览并领取宝石                                  |
| `snowygems.give`      | OP   | admin  | `/sgem give`                                                  |
| `snowygems.history`   | OP   | admin  | `/sgem history`                                               |
| `snowygems.edit`      | OP   | admin  | `/sgem editor` + 游戏内编辑器全程                             |
| `snowygems.repair`    | OP   | admin  | `/sgem repair`                                                |
| `snowygems.mark`      | OP   | admin  | `/sgem mark`                                                  |
| `snowygems.reload`    | OP   | admin  | `/sgem reload`                                                |
| `snowygems.migrate`   | OP   | admin  | `/sgem migrate`                                               |
| `snowygems.compat`    | OP   | admin  | `/sgem compat`                                                |
| `snowygems.skills`    | OP   | admin  | `/sgem skills`                                                |
| `snowygems.triggers`  | OP   | admin  | `/sgem triggers`                                              |
| `snowygems.debug`     | OP   | admin  | `/sgem debug`                                                 |

## 菜单的细粒度权限

`/sgem open` 只是入口：玩家既要有 `snowygems.open`，也要有该菜单自己的 `Permission`（缺菜单权限时会给出明确提示，不会静默无效）。这两个条件是**并列**的，不构成层级。默认值写在 `gui/*.yml` 里：

| 文件           | 菜单       | `Permission`          |
| -------------- | ---------- | --------------------- |
| `gui/gui.yml`  | 宝石镶嵌台 | `snowygems.embed`     |
| `gui/gui.yml`  | 符文镶嵌台 | `snowygems.rune`      |
| `gui/rune.yml` | 符文分解台 | `snowygems.rune`      |
| `gui/dis.yml`  | 宝石拆卸台 | `snowygems.dismantle` |

> 删掉某个菜单的 `Permission:` 行 = **不限制**（只受 `snowygems.open` 约束），不会报错。

## 常见权限搭配

| 想要的效果                          | 需要的节点                                                                                                                       |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 普通玩家                            | 不用更改                                                                                                                         |
| 只能开礼包 / 喝饮品，不能装也不能拆 | `snowygems.command` + `snowygems.use`                                                                                            |
| 能装能拆，不能用宝石                | `snowygems.command` + `snowygems.open` + `snowygems.embed` + `snowygems.dismantle`（想让其看已镶嵌列表再加 `snowygems.inspect`） |
| 管理员                              | `snowygems.admin`（OP 默认已有）                                                                                                 |
| 有 `snowygems.user` 但禁用宝石      | 追加负权限 `-snowygems.use`                                                                                                      |
| 禁止玩家把宝石拆回来                | 追加负权限 `-snowygems.dismantle`                                                                                                |

第 2 种组合**不能给 `snowygems.user`**，因为伞节点里包含 `snowygems.use`。逐个点授：

```text
/lp group assembler permission set snowygems.command true
/lp group assembler permission set snowygems.open true
/lp group assembler permission set snowygems.embed true
/lp group assembler permission set snowygems.dismantle true
/lp group assembler permission set snowygems.inspect true
```

只想从普通玩家身上拿掉一个能力，用负权限覆盖：

```text
/lp group default permission set snowygems.use false
```

## 注意事项

- 默认 `snowygems.user` 是**冗余**的：8 个玩家节点的 default 本身就是 `TRUE`。伞节点只有在「把叶子节点默认值改成 `FALSE`」或「用负权限逐项清理」时才有意义。
- `snowygems.open` 是菜单的总入口：只有 `snowygems.embed` / `snowygems.dismantle` 而没有 `snowygems.open` 时，不可打开镶嵌台和拆卸台；右键 `/sgem mark` 标记过的方块同样失效。
- 权限只挡**入口**，不挡**已经生效的效果**：装备上**已经镶嵌**的宝石（属性、lore、技能触发器）没有任何权限检查，收回 `snowygems.embed` 不会改变玩家手中已有的装备。
- 菜单权限在打开时刻判定一次；玩家已在界面里时被撤销权限，进行中的那次镶嵌仍可能完成，而拆卸台每点一次都会复查 `snowygems.dismantle`。
- `/sgem reload` 只**重建**两个伞节点，叶子节点仅在「注册表里还不存在」时补注册 —— 改了叶子节点的默认值必须**重启服务器**才生效。
- `config.yml` 的 `UpdateChecker.AdminPermission`（默认 `snowygems.admin`）只决定「管理员上线时要不要私发更新 / 公告提示」，不授予任何功能；OP 本身也会收到。
- 版本 0.1.1 起 `/sgem embed`、`/sgem dismantle` 已删除，统一改为 `/sgem open 宝石镶嵌台` 与 `/sgem open 宝石拆卸台`；权限语义不变，已发出去的权限节点继续有效。

:::tip[伞节点与叶子节点]

**伞节点**是“打包权限”，用一个通配符节点一次性授予一类或全部权限，比如 `snowygems.admin`，本身通常不对应具体命令。

**叶子节点**是“具体权限”，位于权限树最末端，精确控制某一个动作或命令，比如 `snowygems.use`，只控制是否可以使用宝石。

:::
