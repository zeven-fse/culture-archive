import production from './production.json';

// Enable only after the owner and the existing public articles have been verified.
export const url = import.meta.env.PUBLIC_ZEVEN_URL?.trim() ?? production.url;
export const key = import.meta.env.PUBLIC_ZEVEN_KEY?.trim() ?? production.publishableKey;
if ((production.url || production.publishableKey || url || key) && (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) || !/^sb_publishable_[\w-]+$/.test(key))) {
  throw new Error('请同时配置 Supabase 项目地址和浏览器可用的 publishable key。');
}
export const connected = Boolean(url && key);
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
// Only already public paths belong here. New pages use read/?id=<opaque id>.
export const legacy = [
  'cyberpunk-edgerunners-season-2-notes', 'knowledge-year-in-review-2026',
  'kong-qiang', 'oppenheimer-biography', 'spider-man-brand-new-day',
  'welcome-to-the-dragon-restaurant', 'huangguo-short-drama-and-ai-abundance',
];
export type Entry = {
  slug: string; section: 'reviews' | 'short-posts'; title: string;
  published_at: string; is_public: boolean; revision: string;
};
export type Article = Entry & { markdown: string; images: Record<string, string> };
