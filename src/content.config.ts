import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    // 記事タイトル（必須・SEO重要）
    title: z.string(),
    // 記事の説明文・検索結果のスニペットに使用（必須・100〜130文字目安）
    description: z.string(),
    // 公開日（必須: 例 2026-12-02）
    pubDate: z.coerce.date(),
    // 最終更新日（任意）
    updatedDate: z.coerce.date().optional(),
    // 作品カテゴリ（例: "ワンピース" / "呪術廻戦" / "葬送のフリーレン" など）
    category: z.string().default('one-piece'),
    // タグ一覧（複数指定可能）
    tags: z.array(z.string()).default([]),
    // SEO対策用の狙いキーワード（任意・JSON-LD keywords に反映）
    keywords: z.array(z.string()).default([]),
    // アイキャッチ画像のパス（public/ 配下 または URL）
    heroImage: z.string().optional(),
    // アイキャッチ画像の代替テキスト
    heroImageAlt: z.string().optional(),
    // よくある質問（指定すると記事末尾にFAQ表示＋FAQPage構造化データを自動出力）
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
    // 景品表示法（ステマ規制）のPR表記を記事冒頭に表示するか（デフォルトON）
    showPrNotice: z.boolean().default(true),
    // 下書きフラグ（trueにするとビルド・公開対象から除外）
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
