import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

// 首页的数据都写在这个数组里 —— 想加一张卡片, 加一条即可。
type Feature = {
  icon: string;
  title: string;
  body: string;
  to: string;
  cta: string;
};

const features: Feature[] = [
  {
    icon: '💎',
    title: '一份配置跨版本通用',
    body: '启动时读服务端注册表，新版本新增的属性、附魔、药水效果立刻可用。配置里写了本版本没有的，只跳过那一条。',
    to: '/docs/compat',
    cta: '多版本兼容',
  },
  {
    icon: '🛠️',
    title: '拆卸是完整系统',
    body: '费用与成功率写成表达式，按优先级叠加规则；真正撤销属性修饰符与附魔，费用不够直接拒绝，不会动你的装备。',
    to: '/docs/dismantle',
    cta: '拆卸规则',
  },
  {
    icon: '⚡',
    title: '服主自己就能写技能',
    body: '技能绑在装备 lore 上：触发标记、条件、概率、延迟、形态切换，24 个技能函数用 /sgem skills 随时查。',
    to: '/docs/skills',
    cta: '技能引擎',
  },
  {
    icon: '🧪',
    title: '22 个权限节点',
    body: '每个子命令独立节点，两个伞节点打包玩家 / 管理员权限，配合菜单级细粒度权限，默认配置下不用动权限插件。',
    to: '/docs/permissions',
    cta: '权限节点',
  },
  {
    icon: '🔍',
    title: '排错不靠猜',
    body: 'compat all 区分「版本不支持」与「你写错了」；22 个 debug tag 按范围过滤；操作记录与持久日志都在。',
    to: '/docs/faq',
    cta: '排错与 FAQ',
  },
  {
    icon: '✏️',
    title: '游戏内编辑器',
    body: '/sgem editor 直接在箱子里改宝石与符文配方，保存即校验，写错自动回滚，全程不用开文件。',
    to: '/docs/editor',
    cta: '游戏内编辑器',
  },
];

// 首页顶部那排数字。改这里就能改首页的“家底”。
const stats = [
  {value: '195', label: '示例宝石'},
  {value: '19', label: '奖励函数'},
  {value: '24', label: '技能函数'},
  {value: '4', label: '内置语言'},
];

function Hero() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className={styles.heroInner}>
        <span className={styles.eyebrow}>Paper / Spigot · 1.21.4+ · Java 21</span>
        <Heading as="h1" className={styles.heroTitle}>
          {siteConfig.title}
          <span className={styles.heroTitleAccent}> 文档</span>
        </Heading>
        <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
        <p className={styles.heroLead}>
          属性、附魔、常驻 BUFF、主动技能 —— 一套宝石系统全部覆盖。
          配置全中文注释，示例宝石直接抄。
        </p>
        <div className={styles.heroActions}>
          <Link className="button button--primary button--lg" to="/docs/intro">
            开始阅读
          </Link>
          <Link className={styles.ghostButton} to="/docs/quickstart">
            快速上手 →
          </Link>
        </div>
        <dl className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <dt className={styles.statValue}>{s.value}</dt>
              <dd className={styles.statLabel}>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

function Features() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <h2>为什么值得一试</h2>
        <p>六个最常被问到的点，每一张卡片都能点进对应章节。</p>
      </div>
      <div className={styles.grid}>
        {features.map((f) => (
          <Link key={f.title} className={styles.card} to={f.to}>
            <span className={styles.cardIcon} aria-hidden="true">
              {f.icon}
            </span>
            <h3 className={styles.cardTitle}>{f.title}</h3>
            <p className={styles.cardBody}>{f.body}</p>
            <span className={styles.cardCta}>{f.cta} →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function QuickStart() {
  return (
    <section className={styles.quickStart}>
      <div className={styles.quickTextBox}>
        <h2>三十秒走一遍</h2>
        <p>装好插件后，五条命令就能看到第一颗宝石生效。</p>
        <Link className={styles.ghostButton} to="/docs/quickstart">
          完整快速上手 →
        </Link>
      </div>
      <pre className={styles.quickCode}>
        <code>{`/sgem compat
/sgem give 你的名字 生命宝石
/sgem open 宝石镶嵌台
/sgem inspect
/sgem open 宝石拆卸台`}</code>
      </pre>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="SnowyGems 文档"
      description="SnowyGems —— Minecraft 宝石插件文档：宝石配置、技能引擎、常驻 BUFF、符文锻造、拆卸系统与权限。">
      <Hero />
      <main>
        <Features />
        <QuickStart />
      </main>
    </Layout>
  );
}
