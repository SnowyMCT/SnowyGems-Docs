import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import LangSwitch from '@theme/NavbarItem/LangSwitch';

// 这个文件是 Docusaurus 的“危险 swizzle”产物: 它把主题自带的导航栏项类型
// 整张表复制过来, 再追加一条我们自己的 'custom-langSwitch'。
// 对应 docusaurus.config.ts 里 navbar.items 的 {type: 'custom-langSwitch'}。
export default {
  ...ComponentTypes,
  'custom-langSwitch': LangSwitch,
};
