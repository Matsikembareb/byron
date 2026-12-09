// GET /api/cron/publish: Vercel Cron calls this every morning (see "crons" in vercel.json).
//
// Scheduled posts (a future `date`, no `draft: true`) stay hidden until a build on or after their
// date. If a post dated in the last week still isn't live, this starts a rebuild through the
// Vercel deploy hook, and the new build includes it. It also tells IndexNow about posts dated
// yesterday, which are live by now.
//
// Needs two Vercel environment variables (Production):
//   CRON_SECRET      any long random string; Vercel sends it with each cron call
//   DEPLOY_HOOK_URL  Project Settings → Git → Deploy Hooks, for branch main
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_URL } from '../../../config.ts';
import { dayOf, todayInHarare } from '../../../lib/blog.ts';

export const prerender = false;

// Same key as scripts/indexnow.mjs; public/<key>.txt proves the site is ours.
const INDEXNOW_KEY = 'c731345184dd5bfd98c05fefa2853dd4';
const DAY = 86_400_000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

export const GET: APIRoute = async ({ request }) => {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return json({ error: 'Unauthorized' }, 401);
  }

  const today = todayInHarare();
  const yesterday = todayInHarare(new Date(Date.now() - DAY));
  const weekAgo = todayInHarare(new Date(Date.now() - 7 * DAY));
  const dated = (await getCollection('blog', ({ data }) => !data.draft && !!data.date)).map((p) => ({
    path: `/blog/${p.slug}`,
    day: dayOf(p.data.date!),
  }));

  // Due = dated in the last week, up to today. Any of those still missing from the site needs a rebuild.
  const due = dated.filter((p) => p.day >= weekAgo && p.day <= today);
  const status = await Promise.all(
    due.map(async (p) => ({ ...p, code: (await fetch(SITE_URL + p.path, { method: 'HEAD', redirect: 'manual' })).status })),
  );
  const missing = status.filter((p) => p.code !== 200).map((p) => p.path);

  let rebuild = 'not needed';
  if (missing.length) {
    const hook = process.env.DEPLOY_HOOK_URL;
    if (!hook) return json({ error: 'DEPLOY_HOOK_URL is not set', missing }, 500);
    const res = await fetch(hook, { method: 'POST' });
    if (!res.ok) return json({ error: `Deploy hook answered ${res.status}`, missing }, 502);
    rebuild = 'started';
  }

  // Yesterday's posts went live with yesterday's rebuild: tell Bing and friends.
  const fresh = status.filter((p) => p.day === yesterday && p.code === 200).map((p) => SITE_URL + p.path);
  let indexnow = 'nothing new';
  if (fresh.length) {
    const urlList = [...fresh, `${SITE_URL}/blog`, SITE_URL];
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(SITE_URL).host, key: INDEXNOW_KEY, keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`, urlList }),
    });
    indexnow = `${res.status} for ${urlList.length} URLs`;
  }

  return json({ today, missing, rebuild, indexnow });
};
