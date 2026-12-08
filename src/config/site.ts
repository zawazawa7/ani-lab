/**
 * サイト全体の設定ファイル（アニメ・マンガ専門 徹底考察ブログ）
 * ブログ名・運営者情報・GoogleフォームURL・全13作品カテゴリをここで一元管理できます。
 */

export interface CategoryMeta {
  slug: string;
  label: string;
  shortLabel?: string;
  aliases?: string[];
  description: string;
  badgeClass: string;
  icon: string;
  authorCredit?: string;
  aluSeriesUrl?: string;
}

export const SITE = {
  title: 'あにラボ！',
  tagline: '人気アニメ・マンガ全13作品の徹底考察・伏線解説＆お得視聴ガイド',
  description:
    'ワンピース・進撃の巨人・呪術廻戦・葬送のフリーレン・鬼滅の刃・HUNTER×HUNTER・SPY×FAMILY・チェンソーマン・ダンダダン・薬屋のひとりごと・SAKAMOTO DAYS・無職転生・リゼロなど人気作品の伏線考察・キャラの正体・IF考察・強さランキングを徹底解説する専門ブログです。',
  url: 'https://example-affiliate-blog.pages.dev',
  defaultOgImage: '/images/onepiece-hero.svg',
  prNoticeText: '※本記事にはアフィリエイト広告（プロモーション）が含まれます。',
  contactFormUrl: 'https://docs.google.com/forms/d/e/YOUR_GOOGLE_FORM_ID/viewform',
  postsPerPage: 12,
  author: {
    name: 'ざわざわ',
    initial: 'ざ',
    role: 'アニメ・マンガ考察ブロガー',
    bio: '人気アニメ・マンガの伏線回収・キャラ心理・IF考察・強さ議論を愛するブログ管理人「ざわざわ」です。原作コミックスや小説の細かな描写を丁寧に拾い上げながら、作品の魅力とお得な視聴・購読ガイドをわかりやすく発信しています。',
    xUrl: '',
  },
  policyDates: {
    established: '2026年12月2日',
    updated: '2026年12月2日',
  },
} as const;

/**
 * 全13作品のカテゴリマスター設定
 */
export const CATEGORIES: Record<string, CategoryMeta> = {
  'one-piece': {
    slug: 'one-piece',
    label: 'ワンピース',
    shortLabel: 'ワンピース',
    aliases: ['ONE PIECE', 'onepiece', 'ワンピ'],
    description:
      '『ONE PIECE』のシャンクス・ニカ・覇気・空白の100年・最終章の伏線考察とキャラ強さ分析をまとめています。',
    badgeClass: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20',
    icon: '🏴‍☠️',
    authorCredit: '尾田栄一郎 / 集英社',
  },
  'attack-on-titan': {
    slug: 'attack-on-titan',
    label: '進撃の巨人',
    shortLabel: '進撃の巨人',
    aliases: ['進撃', 'aot', 'shingeki'],
    description:
      '『進撃の巨人』の9つの巨人比較、リヴァイやエレンの選択・心理考察、最終回・完結後のパラディ島の謎を深掘りします。',
    badgeClass: 'bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-700/20',
    icon: '⚔️',
    authorCredit: '諫山創 / 講談社',
    aluSeriesUrl: 'https://alu.jp/series/%E9%80%B2%E6%92%83%E3%81%AE%E5%B7%A8%E4%BA%BA',
  },
  'mushoku-tensei': {
    slug: 'mushoku-tensei',
    label: '無職転生',
    shortLabel: '無職転生',
    aliases: ['無職転生 〜異世界行ったら本気だす〜', 'mushoku'],
    description:
      '『無職転生』のヒトガミの正体、ラプラス因子・無詠唱魔術の設定解説、転移迷宮のIF考察や七大列強ランキングを解説しています。',
    badgeClass: 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/20',
    icon: '🔮',
    authorCredit: '理不尽な孫の手 / KADOKAWA',
  },
  rezero: {
    slug: 'rezero',
    label: 'Re:ゼロから始める異世界生活',
    shortLabel: 'リゼロ',
    aliases: ['リゼロ', 'Re:ゼロ', 'Reゼロから始める異世界生活', 're:zero'],
    description:
      '『Re:ゼロから始める異世界生活』のアルデバラン・フリューゲルの正体、ラインハルト攻略法、魔女因子と権能の変化を徹底考察します。',
    badgeClass: 'bg-violet-50 text-violet-700 ring-1 ring-inset ring-violet-600/20',
    icon: '⏳',
    authorCredit: '長月達平 / KADOKAWA',
  },
  'jujutsu-kaisen': {
    slug: 'jujutsu-kaisen',
    label: '呪術廻戦',
    shortLabel: '呪術廻戦',
    aliases: ['呪術', 'jujutsu'],
    description:
      '『呪術廻戦』の五条悟・両面宿儺・羂索の謎、領域展開・術式の仕組み、最強キャラランキングや「もし〜だったら」IF考察を網羅します。',
    badgeClass: 'bg-slate-100 text-slate-800 ring-1 ring-inset ring-slate-600/20',
    icon: '🤞',
    authorCredit: '芥見下々 / 集英社',
    aluSeriesUrl: 'https://alu.jp/series/%E5%91%AA%E8%A1%93%E5%BB%BB%E6%88%A6',
  },
  frieren: {
    slug: 'frieren',
    label: '葬送のフリーレン',
    shortLabel: '葬送のフリーレン',
    aliases: ['フリーレン'],
    description:
      '『葬送のフリーレン』のゼーリエ・魔王・魔族の本質、オレオール（魂の眠る地）の正体、最強魔法使いランキングを丁寧に考察します。',
    badgeClass: 'bg-sky-50 text-sky-800 ring-1 ring-inset ring-sky-600/20',
    icon: '🪄',
    authorCredit: '山田鐘人・アベツカサ / 小学館',
    aluSeriesUrl: 'https://alu.jp/series/%E8%91%AC%E9%80%81%E3%81%AE%E3%83%95%E3%83%AA%E3%83%BC%E3%83%AC%E3%83%B3',
  },
  'kimetsu-no-yaiba': {
    slug: 'kimetsu-no-yaiba',
    label: '鬼滅の刃',
    shortLabel: '鬼滅の刃',
    aliases: ['鬼滅', 'kimetsu'],
    description:
      '『鬼滅の刃』の継国縁壱・鬼舞辻無惨・青い彼岸花の謎、柱や上弦の鬼の強さランキング、名シーンの行動理由やIF考察をまとめました。',
    badgeClass: 'bg-teal-50 text-teal-800 ring-1 ring-inset ring-teal-600/20',
    icon: '🔥',
    authorCredit: '吾峠呼世晴 / 集英社',
    aluSeriesUrl: 'https://alu.jp/series/%E9%AC%BC%E6%BB%85%E3%81%AE%E5%88%83',
  },
  'hunter-x-hunter': {
    slug: 'hunter-x-hunter',
    label: 'HUNTER×HUNTER',
    shortLabel: 'HUNTER×HUNTER',
    aliases: ['ハンターハンター', 'hxh', 'HUNTERXHUNTER'],
    description:
      '『HUNTER×HUNTER』の暗黒大陸・王位継承戦・幻影旅団・ヒソカの正体、念能力の深掘りや最強キャラランキングを徹底考察します。',
    badgeClass: 'bg-lime-50 text-lime-800 ring-1 ring-inset ring-lime-700/20',
    icon: '🃏',
    authorCredit: '冨樫義博 / 集英社',
    aluSeriesUrl: 'https://alu.jp/series/HUNTER%C3%97HUNTER',
  },
  'spy-family': {
    slug: 'spy-family',
    label: 'SPY×FAMILY',
    shortLabel: 'SPY×FAMILY',
    aliases: ['スパイファミリー', 'スパイ・ファミリー', 'spyfamily'],
    description:
      '『SPY×FAMILY』のアーニャの過去（被検体007）・ドノバン・デズモンドの正体、ヨルとロイドの強さ比較、正体バレIF考察をお届けします。',
    badgeClass: 'bg-pink-50 text-pink-800 ring-1 ring-inset ring-pink-600/20',
    icon: '🕵️',
    authorCredit: '遠藤達哉 / 集英社',
    aluSeriesUrl: 'https://alu.jp/series/SPY%C3%97FAMILY',
  },
  'chainsaw-man': {
    slug: 'chainsaw-man',
    label: 'チェンソーマン',
    shortLabel: 'チェンソーマン',
    aliases: ['チェンソー', 'csm'],
    description:
      '『チェンソーマン』のポチタの正体・四騎士（支配・戦争・飢餓・死の悪魔）・根源的恐怖の悪魔の強さランキングと第2部の謎を徹底考察します。',
    badgeClass: 'bg-red-50 text-red-800 ring-1 ring-inset ring-red-600/20',
    icon: '🪚',
    authorCredit: '藤本タツキ / 集英社',
    aluSeriesUrl: 'https://alu.jp/series/%E3%83%81%E3%82%A7%E3%83%B3%E3%82%BD%E3%83%BC%E3%83%9E%E3%83%B3',
  },
  dandadan: {
    slug: 'dandadan',
    label: 'ダンダダン',
    shortLabel: 'ダンダダン',
    aliases: ['dandadan'],
    description:
      '『ダンダダン』の「ダンダダン」の意味・サンジェルマン伯爵の正体、妖怪と宇宙人の強さ比較、ターボババアやオカルンの秘密を考察します。',
    badgeClass: 'bg-orange-50 text-orange-800 ring-1 ring-inset ring-orange-600/20',
    icon: '👽',
    authorCredit: '龍幸伸 / 集英社',
    aluSeriesUrl: 'https://alu.jp/series/%E3%83%80%E3%83%B3%E3%83%80%E3%83%80%E3%83%B3',
  },
  kusuriya: {
    slug: 'kusuriya',
    label: '薬屋のひとりごと',
    shortLabel: '薬屋のひとりごと',
    aliases: ['薬屋'],
    description:
      '『薬屋のひとりごと』の壬氏の正体と出生の秘密、猫猫と羅漢の複雑な親子関係、後宮事件の伏線・子翠（楼蘭）の真意を徹底解説します。',
    badgeClass: 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20',
    icon: '🍵',
    authorCredit: '日向夏・ねこクラゲ・倉田三ノ路 / 主婦の友社・スクウェア・エニックス・小学館',
    aluSeriesUrl: 'https://alu.jp/series/%E8%96%AC%E5%B1%8B%E3%81%AE%E3%81%B2%E3%81%A8%E3%82%8A%E3%81%94%E3%81%A8',
  },
  'sakamoto-days': {
    slug: 'sakamoto-days',
    label: 'SAKAMOTO DAYS',
    shortLabel: 'SAKAMOTO DAYS',
    aliases: ['サカモトデイズ', 'サカデイ'],
    description:
      '『SAKAMOTO DAYS』のORDER・スラー（有月憬）・篁の強さランキング、坂本太郎が引退した真の理由や各キャラの正体・IF考察をまとめます。',
    badgeClass: 'bg-cyan-50 text-cyan-800 ring-1 ring-inset ring-cyan-600/20',
    icon: '🔫',
    authorCredit: '鈴木祐斗 / 集英社',
  },
};

export function resolveCategory(rawCategory: string): CategoryMeta {
  const normalized = rawCategory.trim();
  const lower = normalized.toLowerCase();

  if (CATEGORIES[lower]) {
    return CATEGORIES[lower];
  }

  const matched = Object.values(CATEGORIES).find(
    (cat) =>
      cat.label === normalized ||
      cat.shortLabel === normalized ||
      cat.aliases?.some((alias) => alias.toLowerCase() === lower)
  );
  if (matched) {
    return matched;
  }

  return {
    slug: encodeURIComponent(lower.replace(/\s+/g, '-')),
    label: normalized,
    shortLabel: normalized,
    description: `『${normalized}』の考察・解説・視聴ガイド記事一覧です。`,
    badgeClass: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-600/20',
    icon: '📖',
  };
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
