import { marked } from 'marked';
import DOMPurify from 'dompurify';
import GithubSlugger from 'github-slugger';
import type { Article } from '../data/library';

// Restrict images to the exact data stored alongside this article. Do not fetch
// remote images or execute imported HTML when an owner opens a private draft.
export function renderPage(article: HTMLElement, row: Article) {
  const title = document.createElement('h1');
  title.textContent = row.title;
  const fragment = DOMPurify.sanitize(marked.parse(row.markdown, {async:false}), {
    ALLOWED_TAGS: ['a','p','blockquote','pre','code','h2','h3','h4','h5','h6','strong','em',
      'br','hr','del','ul','ol','li','img','table','thead','tbody','tr','th','td','figure','figcaption','sup','sub'],
    ALLOWED_ATTR: ['alt','src','title','href','start'],
    ALLOW_DATA_ATTR: false, RETURN_DOM_FRAGMENT: true,
  });
  if (!fragment) throw new Error("无法解析正文");
  for (const img of fragment.querySelectorAll('img')) {
    const path = img.getAttribute('src') ?? '';
    const data = row.images[path];
    if (!Object.hasOwn(row.images, path) || !/^data:image\/(webp|jpeg|png|gif);base64,[a-zA-Z0-9+/=]+$/.test(data)) {
      throw new Error('缺少配图');
    }
    img.src = data;
  }
  for (const a of fragment.querySelectorAll('a')) {
    a.rel = 'noreferrer noopener';
    if (!['http:', 'https:', 'mailto:'].includes(a.protocol)) a.removeAttribute('href');
  }
  const slugger = new GithubSlugger();
  const nav = document.getElementById('article-contents')!;
  const root = nav.querySelector('ul')!;
  let nested: HTMLUListElement | null = null;
  for (const h of fragment.querySelectorAll('h2,h3')) {
    const label = h.textContent ?? '';
    h.id = slugger.slug(label) || 'heading-' + root.childElementCount;
    const a = document.createElement('a');
    a.href = '#' + encodeURIComponent(h.id);
    a.textContent = label;
    const item = document.createElement('li');
    item.append(a);
    if (h.tagName === 'H2') {
      root.append(item);
      nested = document.createElement('ul');
      item.append(nested);
    } else (nested ?? root).append(item);
  }
  article.replaceChildren(title, fragment);
  nav.dispatchEvent(new Event('headings-ready'));
  if (row.is_public) document.title = row.title + ' | Zeven';
  try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); }
  catch { /* Ignore malformed fragments. */ }
}
