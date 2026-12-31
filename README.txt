SnowyGems 文档站（Docusaurus 3）
=================================

这是一个「零后端」的静态文档站：写 Markdown → 构建成 HTML → 丢到任何静态托管上就能看。
目前只有简体中文；语言切换按钮已经做好（右上角地球图标），其它语言是占位。

目录里都是什么
--------------

docs/                      文档正文（一篇一个 .md，就是你要改的东西）
  intro.md                 认识 SnowyGems
  install.md               安装与升级
  quickstart.md            快速上手
  commands.md              指令一览
  permissions.md           权限节点
  gems.md                  宝石配置
  rewards.md               奖励函数
  skills.md                技能引擎
  buffs.md                 常驻 BUFF
  runes.md                 符文与锻造
  dismantle.md             拆卸系统
  menus.md                 界面与菜单
  editor.md                游戏内编辑器
  economy.md               经济与点券
  compat.md                兼容与排错
  language.md              语言与文案
  faq.md                   排错与 FAQ

sidebars.ts                左侧目录：分四组，决定文档的阅读顺序
docusaurus.config.ts       站点名、导航栏、页脚、部署地址、语言列表
src/css/custom.css         全站样式，开头「设计令牌」一节就是配色，换色只改那儿
src/pages/index.tsx        首页（大横幅 + 数字条 + 卡片 + 速查条）
src/pages/index.module.css 首页专用样式
src/i18n/languages.ts      语言切换菜单的数据（哪种语言、是否已上线）
src/theme/NavbarItem/LangSwitch/   语言切换按钮组件
src/theme/NavbarItem/ComponentTypes.tsx  把上面的组件注册成导航栏项
static/img/                logo.svg / favicon.svg / social-card.svg
build/                     构建产物（npm run build 生成，别手改）

常用命令
--------

  npm run start     本地预览（改文件会热更新），默认 http://localhost:3000/SnowyGems-Docs/
  npm run build     生成静态文件到 build/
  npm run serve     预览 build/ 里的成品

新增一篇文档
------------

1. 在 docs/ 下新建 xxx.md，开头写：

   ---
   title: 标题
   description: 一句话说明（会进搜索结果和页面 description）
   slug: /xxx
   sidebar_position: 18
   ---

2. 打开 sidebars.ts，在对应分类的 items 里加上 'xxx'。
3. 如果别的页面要链接它，写 [文字](/docs/xxx)。

补新语言（比如英文）
--------------------

现在只有简体中文，步骤：

1. docusaurus.config.ts 里 i18n.locales 改成 ['zh-Hans', 'en']。
2. 生成翻译骨架：

     npm run write-translations -- --locale en

   这会在 i18n/en/ 下生成 docusaurus-plugin-content-docs/current/*.json（每篇文档的
   front matter：标题、slug、description）以及主题文案的 json。
3. 把 docs/ 里的 .md 复制到 i18n/en/docusaurus-plugin-content-docs/current/ 下，逐篇翻译
   （文件名要和原来一致），把上一步生成的 json 里的标题也翻掉。
4. 打开 src/i18n/languages.ts，把对应条目的 available 改成 true。
   （菜单里置灰的「翻译中」就是靠这个字段控制的。）
5. npm run build 检查一遍，然后本地 npm run serve 点右上角地球切一下看效果。

部署（GitHub Pages 示例）
-------------------------

docusaurus.config.ts 里的 url 与 baseUrl 现在是：

  url:      https://Monostar-14.github.io
  baseUrl:  /SnowyGems-Docs/        ← 仓库名叫 SnowyGems-Docs 的项目页面

如果以后换成域名或用户主页（xxx.github.io 根路径），把 baseUrl 改成 '/' 即可。

  npm run build
  # 把 build/ 里的全部文件推到 gh-pages 分支，或在仓库 Settings→Pages 里指向 build 产物

小提示
------

- 插件本身的源码/配置在 E:\Codes\SnowPlugins（版本、默认内容有变动时记得回来同步文档）。
（195 颗示例宝石、22 个权限节点、24 个技能函数、300+ 个语言节点等）
  来自 0.2.0 的源码实测，改了插件后要一起更新。
