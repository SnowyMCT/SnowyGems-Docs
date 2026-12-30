import {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useLocation} from '@docusaurus/router';
import {languages} from '@site/src/i18n/languages';

/**
 * 顶部导航栏的语言切换按钮。
 *
 * 行为:
 *   - 已上线(available: true)的语言: 点击跳转到该语言版本的同一页
 *   - 还没翻译完的语言: 置灰, 点击只在按钮下面冒一行小字“翻译中”
 *   - 点击空白处或按 Esc 关闭菜单(由两个 useEffect 里的全局监听完成)
 *
 * 之所以不直接用 Docusaurus 自带的 localeDropdown: 自带组件会把没翻译的
 * 语言也列出来并跳过去, 结果打开的页面还是中文, 很容易让人以为切换坏了。
 */
export default function LangSwitch() {
  const {siteConfig, i18n} = useDocusaurusContext();
  const {pathname} = useLocation();
  const [open, setOpen] = useState(false);
  const [tip, setTip] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const current =
    languages.find((l) => l.code === i18n.currentLocale) ?? languages[0];

  // 点菜单外面关掉菜单
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  // Esc 关菜单
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // 小提示 2 秒后自动消失
  useEffect(() => {
    if (!tip) return undefined;
    const t = window.setTimeout(() => setTip(null), 2000);
    return () => window.clearTimeout(t);
  }, [tip]);

  /** 拼出某语言下“当前这一页”的地址 */
  function hrefFor(code: string): string {
    const base = siteConfig.baseUrl;
    let rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
    const first = rest.split('/')[0];
    if (i18n.currentLocale !== i18n.defaultLocale && first === i18n.currentLocale) {
      rest = rest.slice(first.length + 1);
    }
    return code === i18n.defaultLocale ? `${base}${rest}` : `${base}${code}/${rest}`;
  }

  return (
    <div className="langSwitch" ref={boxRef}>
      <button
        type="button"
        className="langSwitch__button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.93 6h-2.95a15.6 15.6 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8ZM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96ZM4.26 14a8.1 8.1 0 0 1 0-4h3.38a16.4 16.4 0 0 0 0 4H4.26Zm.81 2h2.95c.33 1.25.8 2.45 1.38 3.56A7.99 7.99 0 0 1 5.07 16Zm2.95-8H5.07a7.99 7.99 0 0 1 4.33-3.56A15.6 15.6 0 0 0 8.02 8ZM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96ZM14.34 14H9.66a14.5 14.5 0 0 1 0-4h4.68a14.5 14.5 0 0 1 0 4Zm.26 5.56c.58-1.11 1.05-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56ZM16.36 14a16.4 16.4 0 0 0 0-4h3.38a8.1 8.1 0 0 1 0 4h-3.38Z"
          />
        </svg>
        <span>{current.label}</span>
        <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" className="langSwitch__caret">
          <path fill="currentColor" d="M7 10l5 5 5-5H7Z" />
        </svg>
      </button>

      {open && (
        <ul className="langSwitch__menu" role="menu">
          {languages.map((lang) => {
            const active = lang.code === current.code;
            return (
              <li key={lang.code} role="none">
                {lang.available ? (
                  <Link
                    role="menuitem"
                    className={'langSwitch__item' + (active ? ' is-active' : '')}
                    to={hrefFor(lang.code)}
                    onClick={() => setOpen(false)}>
                    <span>{lang.label}</span>
                    {active && <span className="langSwitch__check">✓</span>}
                  </Link>
                ) : (
                  <button
                    type="button"
                    role="menuitem"
                    className="langSwitch__item is-disabled"
                    onClick={() => {
                      setTip(lang.label);
                      setOpen(false);
                    }}>
                    <span>{lang.label}</span>
                    <span className="langSwitch__badge">翻译中</span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {tip && (
        <div className="langSwitch__toast" role="status">
          {tip} 版本的文档正在翻译中，敬请期待
        </div>
      )}
    </div>
  );
}
