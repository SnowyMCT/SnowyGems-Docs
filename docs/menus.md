---
title: 界面与菜单
description: gui/*.yml 的字符网格：槽位类型、按钮、分页、批量镶嵌、方块标记
slug: /menus
sidebar_position: 12
---

# 界面与菜单

所有可点击的界面都写在 `plugins/SnowyGems/gui/*.yml` 文件里。

## 一个菜单的结构

```yaml
# gui/gui.yml
宝石镶嵌台:
  Permission: snowygems.embed          # 打开这个菜单需要的权限(见 权限节点)
  Title: 'lang:gui-bench-title'        # 标题; 写 lang:键名，随语言变化
  Slots:                               # 每行必须 9 个字符, 一行 = 一排格子
    - TETBTATTT
    - TITGTCTXT
    - TTTTTTTTT
  Items:                               # 每个字符对应一种格子
    T:
      Type: TIP
      Material: BLACK_STAINED_GLASS_PANE
      Display: ' '
    I:
      Type: EQUIP_SLOT
    G:
      Type: GEM_SLOT
      Amount: 1
    C:
      Type: CONFIRM_EMBED
      Material: ANVIL
      Tips: ['lang:gui-bench-confirm-tips']
    X:
      Type: CLOSE
      Material: BARRIER
```

- 菜单节点名 = `/sgem open <菜单名>` 里输入的菜单名 = 宝石 `Gui:` 引用的名字；
- 每行**必须** 9 个字符，行数决定界面大小（1~6 行）；
- `Permission` 删掉 = 不限制（只受 `snowygems.open` 管）。

### 格子的通用字段

| 字段       | 说明                                       |
| ---------- | ------------------------------------------ |
| `Type`     | 见后面的类型表，默认 `TIP`                 |
| `Material` | 图标材质；`AUTO` 表示由插件决定            |
| `Display`  | 显示名；支持 `lang:键名` 与 `{gem}` 占位符 |
| `Tips`     | 多行说明；同样支持 `lang:键名`             |
| `Glow`     | 附魔光效                                   |
| `Texture`  | 玩家头颅纹理                               |
| `Amount`   | 这种格子最多能放几个                       |
| `Require`  | 这个槽位接受什么（见下）                   |
| `Gem`      | `USE_GEM` 按钮要执行哪颗宝石的 `Rewards`   |
| `Gui`      | `PAGE_JUMP` 按钮要跳到哪个菜单             |

### `lang:键名` 与 `{gem}`

界面文字可以写在该文件中，也可以写 `lang:键名` 让它随 `lang/*.yml` 的语言变化。示例默认文件全部使用 `lang:`。

| Type                      | 作用                                              | 关键字段                    |
| ------------------------- | ------------------------------------------------- | --------------------------- |
| `TIP` / `FILLER`          | 纯装饰，玩家放不进东西                            | `Material` `Display` `Tips` |
| `EQUIP_SLOT`              | 装备槽，玩家可自由放一件物品（`Amount` 固定为 1） | `Require`                   |
| `GEM_SLOT`                | 宝石槽，只能放宝石                                | `Require` `Amount`          |
| `CONFIRM_EMBED`           | 点它执行镶嵌（有多个 `GEM_SLOT` 时**批量镶嵌**）  | `Material` `Tips`           |
| `GEM_LIST`                | 拆卸台的宝石列表（自动列出装备上的宝石，可翻页）  | `Material` `Display`        |
| `PAGE_PREV` / `PAGE_NEXT` | 翻页                                              | —                           |
| `PAGE_JUMP`               | 跳到另一个菜单                                    | `Gui`                       |
| `CLOSE`                   | 关闭界面                                          | —                           |
| `USE_GEM`                 | 点它执行指定宝石的 `Rewards`（示例：符文分解券）  | `Gem`                       |
| `RUNE_FORGE`              | 打开 `/sgem rune` 的锻造界面                      | —                           |

## 槽位的 `Require`

`EQUIP_SLOT` 的 `Require` 用与宝石完全相同的写法（`WEAPON`、`ARMOR`、`_SWORD`、`COPPER_*`…），见 [宝石配置](/docs/gems#require-写法)。

`GEM_SLOT` 的 `Require` 是**宝石**的范围，更灵活：

| 写法                     | 含义                                               |
| ------------------------ | -------------------------------------------------- |
| `红` / `红色符文` 等文本 | 宝石的 ID / 名称 / 显示名 / 说明里包含这段文字即可 |
| `GEM:<宝石ID>`           | 精确匹配某个宝石 ID                                |
| `CATEGORY:<分类名>`      | 匹配某个分类（= `gems/` 文件名）                   |
| `GEM:ALL` / `ALL`        | 任意宝石                                           |
| 不写                     | 任意宝石                                           |

`EQUIP_SLOT` 也可以写 `GEM:...`，那时它接受的是**宝石物品**（符文分解台就是这么让工具槽收符文的）。

## 批量镶嵌

一个菜单里放多个 `GEM_SLOT` 时，点一次 `CONFIRM_EMBED` 会**逐颗**处理：每个非空宝石槽最多消耗 1 颗，概率失败也会消耗；一次的结果会汇总成一条提示（成功 N 颗 / 失败 N 颗）。预览与执行共用同一套校验规则。

## 已有的四个菜单

| 菜单       | 文件           | 权限                  | 用途                                            |
| ---------- | -------------- | --------------------- | ----------------------------------------------- |
| 宝石镶嵌台 | `gui/gui.yml`  | `snowygems.embed`     | 通用镶嵌：1 个装备槽 + 1 个宝石槽 + 预览 + 确认 |
| 符文镶嵌台 | `gui/gui.yml`  | `snowygems.rune`      | 蓝 / 绿 / 红 / 技能 4 个专属符文槽              |
| 符文分解台 | `gui/rune.yml` | `snowygems.rune`      | 用 `符文分解券` 分解符文                        |
| 宝石拆卸台 | `gui/dis.yml`  | `snowygems.dismantle` | `GEM_LIST` 列表 + 翻页                          |

:::info[升级时不会覆盖你的界面文件]
`gui/*.yml` 也是「缺失才释放」。想要新版本的示例排版，需要备份旧文件并手动把想要的菜单复制进自己的文件夹里。
:::

## 把方块变成镶嵌台

```text
/sgem mark embedder      ← 标记成宝石镶嵌台（默认类型）
/sgem mark rune-forge    ← 标记成符文锻造台
```

- 用准星对准一个方块执行；之后**右键此方块**就会打开对应菜单（使用 `sgem.open` 权限控制，所以需要 `snowygems.open` + 菜单权限）；
- 可以被标记的方块种类由 `config.yml` 的 `tagged-blocks` 白名单控制（默认 13 种）；
- 重复标记会提示「该方块已被标记，正在更新记录」。

## 设置界面文字

菜单里的文字都在 `lang/*.yml` 的「界面」几节里（例如 `gui-bench-title`、`dismantle-gui-title`）。改完 `/sgem reload` 立即生效，不用更改 `gui/` 文件。
