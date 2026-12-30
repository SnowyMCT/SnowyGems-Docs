/**
 * Prism 代码高亮配色（浅色 / 深色各一套）。
 *
 * 为什么自己写而不是用内置主题：
 *   Docusaurus 自带的 vsLight / oneDark 与我们这套靛蓝 + 青色的页面不搭，
 *   尤其是 YAML 里的键名几乎和正文同色，整块代码看上去是一片黑。
 *   这里把「键名 → 靛蓝、字符串 → 青、数字/布尔 → 橙、注释 → 灰斜体」定死，
 *   配合 custom.css 里的代码块底色，明暗两种模式都保持同一套语义配色。
 *
 * 想换色只改下面的 color 值即可。
 */

export const snowyLight = {
  plain: {color: '#1f2937', backgroundColor: '#f8fafc'},
  styles: [
    {types: ['comment', 'prolog', 'cdata'], style: {color: '#94a3b8', fontStyle: 'italic'}},
    {types: ['punctuation'], style: {color: '#94a3b8'}},
    {types: ['property', 'key', 'atrule', 'attr-name', 'selector'], style: {color: '#4f46e5'}},
    {types: ['string', 'char', 'attr-value', 'regex', 'url'], style: {color: '#0e7490'}},
    {types: ['number', 'boolean', 'constant', 'symbol', 'inserted'], style: {color: '#c2410c'}},
    {types: ['keyword', 'tag', 'builtin', 'important'], style: {color: '#7c3aed'}},
    {types: ['function', 'class-name'], style: {color: '#2563eb'}},
    {types: ['operator', 'entity'], style: {color: '#64748b'}},
    {types: ['deleted'], style: {color: '#dc2626'}},
  ],
};

export const snowyDark = {
  plain: {color: '#dbe4ff', backgroundColor: '#0f1526'},
  styles: [
    {types: ['comment', 'prolog', 'cdata'], style: {color: '#7c8aa8', fontStyle: 'italic'}},
    {types: ['punctuation'], style: {color: '#7c8aa8'}},
    {types: ['property', 'key', 'atrule', 'attr-name', 'selector'], style: {color: '#a5b4fc'}},
    {types: ['string', 'char', 'attr-value', 'regex', 'url'], style: {color: '#5eead4'}},
    {types: ['number', 'boolean', 'constant', 'symbol', 'inserted'], style: {color: '#fdba74'}},
    {types: ['keyword', 'tag', 'builtin', 'important'], style: {color: '#c4b5fd'}},
    {types: ['function', 'class-name'], style: {color: '#7dd3fc'}},
    {types: ['operator', 'entity'], style: {color: '#94a3b8'}},
    {types: ['deleted'], style: {color: '#fca5a5'}},
  ],
};
