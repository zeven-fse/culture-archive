import { getCollection, type CollectionEntry } from 'astro:content';

export type ArticleEntry = CollectionEntry<'reviews'> | CollectionEntry<'short-posts'>;

export interface ArticleLink {
  title: string;
  href: string;
  publishedAt: string;
}

export function articleSource(entry: ArticleEntry) {
  return entry.filePath ?? `src/content/${entry.collection}/${entry.id}`;
}

export async function getArticles() {
  const [reviews, shortPosts] = await Promise.all([
    getCollection('reviews'),
    getCollection('short-posts'),
  ]);
  const bySlug = new Map<string, ArticleEntry>();

  for (const entry of [...reviews, ...shortPosts]) {
    const filename = entry.id.slice(entry.id.lastIndexOf('/') + 1);
    const slug = entry.data.slug ?? filename.replace(/\.md$/, '');
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new Error(`${articleSource(entry)}：无效的文章 slug ${JSON.stringify(slug)}。请使用小写英文字母、数字和连字符。`);
    }

    const existing = bySlug.get(slug);
    if (existing) {
      throw new Error(`重复的文章 slug ${JSON.stringify(slug)}：${articleSource(existing)} 和 ${articleSource(entry)}。`);
    }
    bySlug.set(slug, entry);
  }

  return [...bySlug].map(([slug, entry]) => ({ slug, entry }));
}

export function toArticleLink({ slug, entry }: { slug: string; entry: ArticleEntry }): ArticleLink {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const { title, publishedAt } = entry.data;
  return { title, publishedAt, href: `${base}/articles/${slug}/` };
}
