import { getCollection, type CollectionEntry } from 'astro:content';
import { CATEGORIES, resolveCategory, type CategoryMeta } from '../config/site';

export type BlogPost = CollectionEntry<'blog'>;

/**
 * 公開済みの記事一覧を公開日の新しい順に取得します（draft: true は除外）
 */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
}

export interface CategoryStat extends CategoryMeta {
  count: number;
}

/**
 * 全カテゴリの記事数リストを取得します（マスター登録済みカテゴリ＋記事内の新規カテゴリ）
 */
export function getCategoryStats(posts: BlogPost[]): CategoryStat[] {
  const map = new Map<string, CategoryStat>();

  // まずは設定済みの主要カテゴリを順番に登録
  for (const cat of Object.values(CATEGORIES)) {
    map.set(cat.slug, { ...cat, count: 0 });
  }

  // 記事のカテゴリを集計
  for (const post of posts) {
    const resolved = resolveCategory(post.data.category);
    const existing = map.get(resolved.slug);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(resolved.slug, { ...resolved, count: 1 });
    }
  }

  return Array.from(map.values());
}

export interface TagStat {
  name: string;
  count: number;
}

/**
 * 全タグの記事数リストを多い順に取得します
 */
export function getTagStats(posts: BlogPost[]): TagStat[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ja'));
}

/**
 * 関連記事を取得します（同カテゴリ・共通タグを優先）
 */
export function getRelatedPosts(
  currentPost: BlogPost,
  allPosts: BlogPost[],
  limit = 3
): BlogPost[] {
  const currentCat = resolveCategory(currentPost.data.category).slug;
  const currentTags = new Set(currentPost.data.tags);

  return allPosts
    .filter((post) => post.id !== currentPost.id)
    .map((post) => {
      let score = 0;
      if (resolveCategory(post.data.category).slug === currentCat) {
        score += 3;
      }
      for (const tag of post.data.tags) {
        if (currentTags.has(tag)) score += 1;
      }
      return { post, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf()
    )
    .slice(0, limit)
    .map((item) => item.post);
}
