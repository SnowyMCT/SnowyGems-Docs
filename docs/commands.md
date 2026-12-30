---
title: 指令一览
description: /sgem 的全部子命令、参数、权限节点与回执文案
slug: /commands
sidebar_position: 4
---

# 指令一览

主命令 `/sgem`，入口权限 `snowygems.command`（默认所有人可用）。每个子命令都有独立的权限节点，完整层级见 [权限节点](/docs/permissions)。

直接输入 `/sgem` 会给出命令帮助。

## 玩家指令（`snowygems.user`，默认所有人可用）

| 指令                | 作用                                                                      | 权限节点                                 |
| ------------------- | ------------------------------------------------------------------------- | ---------------------------------------- |
| `/sgem open <菜单>` | 打开工作台菜单：`宝石镶嵌台` / `符文镶嵌台` / `符文分解台` / `宝石拆卸台` | `snowygems.open` + 该菜单的 `Permission` |
| `/sgem inspect`     | 查看手持装备上镶了哪些宝石（只读）                                        | `snowygems.inspect`                      |
| `/sgem use`         | 使用手持的兑换券 / 饮品类宝石                                             | `snowygems.use`                          |
| `/sgem catalog`     | 打开宝石图鉴（只读）                                                      | `snowygems.catalog`                      |
| `/sgem rune`        | 打开符文锻造界面（配方预览 / 合成）                                       | `snowygems.rune`                         |

菜单名和 `gui/*.yml` 里的名字一一对应。

### `snowygems.use` 是「玩家是否可用宝石」的总开关

它覆盖全部使用通道：

| 使用通道                                            | 需要的权限                                                              |
| --------------------------------------------------- | ----------------------------------------------------------------------- |
| `/sgem use`                                         | `snowygems.use`                                                         |
| 手持宝石右键使用（兑换券、礼包等）                  | `snowygems.use`                                                         |
| `PlayerGem.yml` 里的宝石                            | `snowygems.use`                                                         |
| 菜单里的 `USE_GEM` 按钮（默认只有「符文分解台」有） | `snowygems.use` + 该菜单的 `Permission`                                 |
| 把宝石镶嵌到装备                                    | `snowygems.embed` + `snowygems.open`，**不受** `snowygems.use` 影响     |
| 把已镶嵌的宝石拆下来                                | `snowygems.dismantle` + `snowygems.open`，**不受** `snowygems.use` 影响 |

缺 `snowygems.use` 权限时统一提示「你没有使用宝石的权限」，**不扣物品、不执行奖励**。

## 管理指令（`snowygems.admin`，默认 OP）

| 指令                                | 作用                                                                                    | 权限节点             |
| ----------------------------------- | --------------------------------------------------------------------------------------- | -------------------- |
| `/sgem view`                        | 分类浏览全部宝石并领取                                                                  | `snowygems.view`     |
| `/sgem give <玩家> <宝石ID> [数量]` | 发放宝石                                                                                | `snowygems.give`     |
| `/sgem history <玩家>`              | 查看某玩家最近 5 条操作记录                                                             | `snowygems.history`  |
| `/sgem editor`                      | 游戏内编辑器：改宝石 / 符文配方                                                         | `snowygems.edit`     |
| `/sgem repair`                      | 补登记：把手持装备上「生效了但没记进已镶嵌列表」的宝石补回来                            | `snowygems.repair`   |
| `/sgem mark [embedder\|rune-forge]` | 把准星所指方块标记成宝石镶嵌台 / 符文锻造台（可在 `config.yml` 里面填写支持的方块种类） | `snowygems.mark`     |
| `/sgem reload`                      | 重载全部配置                                                                            | `snowygems.reload`   |
| `/sgem migrate`                     | 转换旧文件 / 旧配置（将来可能删除）                                                     | `snowygems.migrate`  |
| `/sgem compat [all]`                | 版本能力报告 + 配置自检                                                                 | `snowygems.compat`   |
| `/sgem skills [关键字]`             | 列出全部技能函数与用法                                                                  | `snowygems.skills`   |
| `/sgem triggers`                    | 列出全部触发标记                                                                        | `snowygems.triggers` |
| `/sgem debug [tag,...]`             | 开关调试日志（`all` / `off` / 逗号分隔的 tag）                                          | `snowygems.debug`    |

:::danger[`/sgem view` 不要给玩家]
该命令是管理指令，执行此命令后可以无条件领取任何宝石。
:::

## 命令返回

命令返回的文案都在 `lang/zh_CN.yml` 的 `command-*` 一节，可以自行更改。默认值举例：

| 指令                           | 默认回执                                                              |
| ------------------------------ | --------------------------------------------------------------------- |
| `/sgem reload`                 | `配置已重新加载 (12ms)`                                               |
| `/sgem give 小明 生命宝石 3`   | `已给予 小明 ×3 个 生命宝石`                                          |
| `/sgem give 小明 不存在`       | `未知的宝石配置: 不存在`                                              |
| `/sgem give 离线玩家 生命宝石` | `玩家不在线: 离线玩家`                                                |
| `/sgem repair`（无手持）       | `请先手持要修复的装备`                                                |
| `/sgem repair`（已完整）       | `这件装备的宝石登记已经完整，无需补登记`                              |
| `/sgem repair`（补了 2 条）    | `已为手持装备补登记 2 条宝石记录: 生命宝石, 速度宝石`                 |
| `/sgem debug`                  | `调试已开启，范围: 全部 (输出在服务器控制台；本次运行期间重载仍有效)` |
| `/sgem debug off`              | `调试已关闭`                                                          |
| `/sgem mark 写错类型`          | `未知的标记类型: 写错类型 (可用: embedder / rune-forge)`              |
| `/sgem mark embedder`          | `已设置镶嵌台 石头（10, 64, 10）` + `右键此方块即可打开宝石镶嵌台`    |

`/sgem history` 的输出形如：

```text
操作记录 | 小明 最近 2 条
05:12:31 镶嵌 钻石胸甲 — 成功
05:12:07 使用 点券兑换券-500 — 成功
仅显示本次启动后的近期操作，最新记录在前。
```

- 记录动作： `使用 / 镶嵌 / 工作台 / 合成 / 拆卸`

- 查询结果： `成功 / 失败，已消耗 / 未执行，未消耗 / 取消，费用已退 / 退款失败，请核查 / 已拆卸，宝石损坏 / 已拆卸，宝石返还`

日志会记录在 `plugins/SnowyGems/logs/operations-*.log` 目录下。

## 卸载或停用

- 只想关掉某个菜单：把 `gui/*.yml` 里那个菜单的 `Permission` 改成没人拥有的权限节点或者将该文件移出插件文件夹即可。

- 只想让某个玩家不能拆宝石：给负权限 `-snowygems.dismantle`。

- 完全卸载：移除 jar 后，`plugins/SnowyGems/` 里的数据目录可以保留，玩家装备上的 NBT 记录不会丢。

  :::danger[不要删除菜单中的 `Permission` 字段]
  删除该字段等于**不受权限控制**，也可能引发未知的问题。
  :::
