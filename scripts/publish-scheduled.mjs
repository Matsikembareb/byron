// Publishes scheduled blog posts. A scheduled post is a draft with a date:
//
//   date: 2026-12-15
//   draft: true
//
// On or after that date (Harare time) this script deletes the `draft: true` line, so the
// next build includes the post. Drafts with no date (the "Coming up" queue) are never touched.
// Run daily by .github/workflows/publish-scheduled.yml, which commits, pushes and pings IndexNow.
//
//   node scripts/publish-scheduled.mjs                 publish what is due today
//   PUBLISH_DATE=2026-12-15 node scripts/...           pretend today is that date
//   BLOG_DIR=/some/dir node scripts/...                use another folder (for testing)
import { readdir, readFile, writeFile, appendFile } from 'node:fs/promises';
import path from 'node:path';

const dir = process.env.BLOG_DIR || 'src/content/blog';
const today =
  process.env.PUBLISH_DATE || new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Harare' }).format(new Date());
if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) throw new Error(`Bad date: ${today}`);

const published = [];
for (const file of (await readdir(dir)).filter((f) => f.endsWith('.md')).sort()) {
  const full = path.join(dir, file);
  const text = await readFile(full, 'utf8');
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) continue;
  const date = fm[1].match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
  const isDraft = /^draft:\s*true\s*$/m.test(fm[1]);
  if (!isDraft || !date) continue;
  if (date > today) {
    console.log(`waiting   ${file} (${date})`);
    continue;
  }
  const front = fm[1].replace(/^draft:\s*true\s*\r?\n?/m, '').replace(/\r?\n$/, '');
  await writeFile(full, text.replace(fm[1], front));
  const title = fm[1].match(/^title:\s*(["']?)(.*)\1\s*$/m)?.[2] ?? file;
  published.push({ slug: file.replace(/\.md$/, ''), title });
  console.log(`published ${file} (${date})`);
}

if (!published.length) console.log(`Nothing due on ${today}.`);

// Hand the results to the workflow's later steps.
if (process.env.GITHUB_OUTPUT && published.length) {
  const paths = published.map((p) => `/blog/${p.slug}`).join(' ');
  const message =
    published.length === 1
      ? `Publish scheduled post: ${published[0].title}`
      : `Publish ${published.length} scheduled posts: ${published.map((p) => p.title).join('; ')}`;
  await appendFile(process.env.GITHUB_OUTPUT, `paths=${paths}\nmessage=${message.replace(/\r?\n/g, ' ')}\n`);
}
