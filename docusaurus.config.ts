import type {Config} from '@docusaurus/types';
// 自定义代码高亮配色（见 src/theme/prismSnowy.js 顶部的说明）
import {snowyLight, snowyDark} from './src/theme/prismSnowy';
import type * as Preset from '@docusaurus/preset-classic';

// 这个文件只在构建时(Node 环境)运行, 不能写浏览器侧的 JSX/React 代码。
// 除了下面几行站点信息, 其余配置一般不需要动。

const config: Config = {
  title: 'SnowyGems',
  tagline: '像换装备零件一样，给武器镶宝石',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  // 部署用: 站点根地址与子路径。
  //   url      自定义域名(GitHub Pages + CNAME, 见 static/CNAME)
  //   baseUrl  独立域名挂在根路径, 所以是 '/'
  url: 'https://sgem.monostar14.top',
  baseUrl: '/',

  // GitHub Pages 仓库: github.com/SnowyMCT/SnowyGems-Docs
  organizationName: 'SnowyMCT',
  projectName: 'SnowyGems-Docs',

  onBrokenLinks: 'throw',

  // 语言设置。
  //   默认语言是简体中文; 以后要新增英文, 把 'en' 加进 locales,
  //   再按 README.txt 里的三步走 (写 i18n/en/ 下的文件 + 把该语言在
  //   src/i18n/languages.ts 里标成 available: true)。
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // 页面右下角的“编辑此页”直接跳 GitHub, 改成插件仓库更实用
          editUrl: 'https://github.com/Monostar-14/SnowyGems-Docs/tree/main/',
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.svg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    navbar: {
      title: 'SnowyGems',
      logo: {
        alt: 'SnowyGems',
        src: 'img/logo.svg',
      },
      hideOnScroll: true,
      items: [
        {to: '/docs/intro', label: '文档', position: 'left'},
        {to: '/docs/quickstart', label: '快速上手', position: 'left'},
        {to: '/docs/commands', label: '指令', position: 'left'},
        {to: '/docs/gems', label: '配置', position: 'left'},
        {
          href: 'https://github.com/Monostar-14',
          label: 'GitHub',
          position: 'right',
        },
        {type: 'custom-langSwitch', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '文档',
          items: [
            {label: '认识 SnowyGems', to: '/docs/intro'},
            {label: '安装与升级', to: '/docs/install'},
            {label: '快速上手', to: '/docs/quickstart'},
          ],
        },
        {
          title: '参考',
          items: [
            {label: '指令一览', to: '/docs/commands'},
            {label: '权限节点', to: '/docs/permissions'},
            {label: '奖励函数', to: '/docs/rewards'},
          ],
        },
        {
          title: '进阶',
          items: [
            {label: '技能引擎', to: '/docs/skills'},
            {label: '拆卸系统', to: '/docs/dismantle'},
            {label: '排错与 FAQ', to: '/docs/faq'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} SnowyMC · 文档站由 Docusaurus 构建`,
    },
    prism: {
      theme: snowyLight,
      darkTheme: snowyDark,
      additionalLanguages: ['yaml', 'bash', 'json', 'kotlin'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
