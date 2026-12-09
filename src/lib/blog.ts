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

/** Today in Harare as YYYY-MM-DD. */
export function todayInHarare(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Harare' }).format(now);
}

/** A frontmatter date as YYYY-MM-DD (dates are read as midnight UTC). */
export const dayOf = (date: Date): string => date.toISOString().slice(0, 10);

/**
 * Live = not a draft, and its date has come (Harare time). A future date schedules a post: it stays
 * hidden until the first build on or after that day, which /api/cron/publish starts each morning.
 */
export function isLive(post: BlogPost, today = todayInHarare()): boolean {
  return !post.data.draft && !!post.data.date && dayOf(post.data.date) <= today;
}

/** Live posts, newest first. Drafts and scheduled posts never reach a page, the feed or the sitemap. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const today = todayInHarare();
  const posts = await getCollection('blog', (p) => isLive(p, today));
  return posts.sort((a, b) => (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0));
}

/** Posts still to come: scheduled ones soonest first, then unwritten drafts in queue order. */
export async function getUpcoming(limit = 2): Promise<BlogPost[]> {
  const today = todayInHarare();
  const waiting = await getCollection('blog', (p) => !isLive(p, today));
  const when = (p: BlogPost) => (p.data.draft ? Infinity : p.data.date!.getTime());
  return waiting.sort((a, b) => when(a) - when(b) || (a.data.queue ?? 99) - (b.data.queue ?? 99)).slice(0, limit);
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
