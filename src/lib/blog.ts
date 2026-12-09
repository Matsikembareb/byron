// Blog helpers shared by the homepage, /blog, post pages and the RSS feed.
import { getCollection, type CollectionEntry } from 'astro:content';
import { isLogo, type LogoName } from './logos.ts';

export type BlogPost = CollectionEntry<'blog'>;

export const CATEGORY_META: Record<BlogPost['data']['category'], { label: string; glyph: string; logo?: LogoName }> = {
  python: { label: 'Python', glyph: '{ }', logo: 'python' },
  'build-log': { label: 'Build log', glyph: '</>' },
  career: { label: 'Career', glyph: '→' },
  community: { label: 'Community', glyph: '“ ”' },
};

/** Logos for a coverless card: up to 3 from the post's tags, else its category's language logo. */
export function postLogos(post: BlogPost): LogoName[] {
  const fromTags = [...new Set(post.data.tags.map((t) => t.toLowerCase()))].filter(isLogo);
  if (fromTags.length) return fromTags.slice(0, 3);
  const fallback = CATEGORY_META[post.data.category].logo;
  return fallback ? [fallback] : [];
}

/** Published posts, newest first. Drafts never reach a page, the feed or the sitemap. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0));
}

/** Drafts still to come: scheduled ones (a draft with a date) soonest first, then the queue in order. */
export async function getUpcoming(limit = 2): Promise<BlogPost[]> {
  const drafts = await getCollection('blog', ({ data }) => data.draft);
  const when = (p: BlogPost) => p.data.date?.getTime() ?? Infinity;
  return drafts.sort((a, b) => when(a) - when(b) || (a.data.queue ?? 99) - (b.data.queue ?? 99)).slice(0, limit);
}

/** Minutes to read: frontmatter wins, else ~200 words a minute. */
export function readingMinutes(post: BlogPost): number {
  if (post.data.readingTime) return post.data.readingTime;
  const words = post.body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(d?: Date): string {
  return d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
}

/** "9 NOV 2026 · PYTHON · 4 MIN" style label. */
export function postLabel(post: BlogPost, withDate = true): string {
  const parts = [CATEGORY_META[post.data.category].label, `${readingMinutes(post)} min`];
  if (withDate && post.data.date) parts.unshift(formatDate(post.data.date));
  return parts.join(' · ');
}
