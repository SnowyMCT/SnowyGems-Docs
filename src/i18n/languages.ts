/**
 * 语言清单 —— 顶部导航栏那个地球按钮就是照这份数据画出来的。
 *
 * 三个字段:
 *   code       语言代码, 必须和 docusaurus.config.ts 里 i18n.locales 一致
 *   label      菜单里显示的名字(用该语言自己的写法, 例如 English / 日本語)
 *   available  false = 还只有占位, 点下去只会提示“翻译中”;
 *              true  = 已上线, 点下去跳到该语言版本的首页
 *
 * 以后要补英文, 步骤见项目根目录的 README.txt:
 *   1. 把 code 加进 docusaurus.config.ts 的 i18n.locales
 *   2. 在 i18n/<code>/ 下放翻译好的文档(或者用 npm run write-translations 生成框架)
 *   3. 把这里对应条目的 available 改成 true
 */
export type LanguageEntry = {
  code: string;
  label: string;
  available: boolean;
};

export const languages: LanguageEntry[] = [
  {code: 'zh-Hans', label: '简体中文', available: true},
  {code: 'zh-Hant', label: '繁體中文', available: false},
  {code: 'en', label: 'English', available: false},
  {code: 'ja', label: '日本語', available: false},
];

/** 默认语言(也是目前唯一写了的语言), 未上线的语言不能切到它 */
export const defaultLocale = 'zh-Hans';
