import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// 左侧目录是手写的(而不是从文件夹自动生成), 因为文档的阅读顺序
// 和文件名顺序并不一致。新增一篇文档时, 在这里的对应分类里加一行它的 id。
const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: '开始使用',
      collapsed: false,
      items: ['intro', 'install', 'quickstart'],
    },
    {
      type: 'category',
      label: '使用与权限',
      collapsed: false,
      items: ['commands', 'permissions'],
    },
    {
      type: 'category',
      label: '进阶配置',
      collapsed: false,
      items: [
        'gems',
        'rewards',
        'skills',
        'buffs',
        'runes',
        'dismantle',
        'menus',
        'editor',
        'economy',
      ],
    },
    {
      type: 'category',
      label: '排错与更新日志',
      collapsed: false,
      items: ['compat', 'language', 'faq', 'changelog'],
    },
  ],
};

export default sidebars;
