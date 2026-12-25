/**
 * Public data published once a day by pa-engine (`pa publish`) to a public Vercel Blob file.
 * Only public things are in it: open competitions, counts per source, source status. Nothing personal.
 * The site reads it from PA_ENGINE_DATA_URL; no token is needed.
 */

export interface Opportunity {
  title: string;
  url: string;
  organiser: string;
  type: string;
  format: string;
  location: string;
  start: string;
  end: string;
  deadline: string;
  team_size: string;
  eligibility: string;
  prize: string;
  tags: string[];
  source: string;
  first_seen: string;
}

export interface DailyRow {
  day: string;
  module: 'jobs' | 'comps' | string;
  source: string;
  scanned: number;
  kept: number;
  rejected: Record<string, number>;
  ok: boolean;
}

export interface SourceStatus {
  module: string;
  source: string;
  status: 'ok' | 'failing' | 'broken' | string;
  last_run: string;
}

export interface PublicData {
  version: number;
  generated_at: string;
  opportunities: Opportunity[];
  daily: DailyRow[];
  sources: SourceStatus[];
  totals: { jobs_kept: number; comps_kept: number; opportunities_open: number };
}

const env = (key: string): string =>
  process.env[key] || (import.meta.env as Record<string, string | undefined>)[key] || '';

const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const safeUrl = (v: unknown): string => {
  const s = str(v);
  return /^https?:\/\//i.test(s) ? s : '';
};

/** Keep only well-formed fields, so a bad file can't break the page or inject a javascript: link. */
function clean(raw: any): PublicData | null {
  if (!raw || typeof raw !== 'object' || raw.version !== 1) return null;
  const opportunities: Opportunity[] = (Array.isArray(raw.opportunities) ? raw.opportunities : [])
    .map((o: any) => ({
      title: str(o?.title), url: safeUrl(o?.url), organiser: str(o?.organiser), type: str(o?.type) || 'other',
      format: str(o?.format), location: str(o?.location), start: str(o?.start), end: str(o?.end),
      deadline: str(o?.deadline), team_size: str(o?.team_size), eligibility: str(o?.eligibility),
      prize: str(o?.prize), tags: Array.isArray(o?.tags) ? o.tags.filter((t: unknown) => typeof t === 'string') : [],
      source: str(o?.source), first_seen: str(o?.first_seen),
    }))
    .filter((o: Opportunity) => o.title && o.url);
  const daily: DailyRow[] = (Array.isArray(raw.daily) ? raw.daily : [])
    .filter((d: any) => /^\d{4}-\d{2}-\d{2}$/.test(str(d?.day)))
    .map((d: any) => ({
      day: d.day, module: str(d.module), source: str(d.source), scanned: Number(d.scanned) || 0,
      kept: Number(d.kept) || 0, ok: Boolean(d.ok),
      rejected: Object.fromEntries(Object.entries(d.rejected ?? {}).map(([k, v]) => [k, Number(v) || 0])),
    }));
  const sources: SourceStatus[] = (Array.isArray(raw.sources) ? raw.sources : []).map((s: any) => ({
    module: str(s?.module), source: str(s?.source), status: str(s?.status), last_run: str(s?.last_run),
  }));
  const t = raw.totals ?? {};
  return {
    version: 1,
    generated_at: str(raw.generated_at),
    opportunities,
    daily,
    sources,
    totals: { jobs_kept: Number(t.jobs_kept) || 0, comps_kept: Number(t.comps_kept) || 0, opportunities_open: opportunities.length },
  };
}

/** The latest published data, or null if it isn't set up yet or can't be read right now. */
export async function getPublicData(): Promise<PublicData | null> {
  const url = env('PA_ENGINE_DATA_URL');
  if (!url) return null;
  try {
    if (import.meta.env.DEV && !/^https?:/.test(url)) {
      const { readFile } = await import('node:fs/promises');
      return clean(JSON.parse(await readFile(url, 'utf8')));
    }
    const res = await fetch(url, { signal: AbortSignal.timeout(4000), headers: { accept: 'application/json' } });
    if (!res.ok) return null;
    return clean(await res.json());
  } catch {
    return null;
  }
}

// ---------- display helpers ----------

export const TYPE_LABELS: Record<string, string> = {
  ctf: 'CTF',
  hackathon: 'Hackathon',
  'data-science': 'Data science',
  innovation: 'Innovation',
  other: 'Other',
};
export const TAG_LABELS: Record<string, string> = {
  cybersecurity: 'Cybersecurity',
  web_software: 'Web & software',
  ai_data: 'AI & data',
};
export const SOURCE_LABELS: Record<string, string> = {
  vacancymail: 'VacancyMail', ihararejobs: 'iHarare Jobs', jobszimbabwe: 'Jobs Zimbabwe', remotive: 'Remotive',
  ctftime: 'CTFtime', devpost: 'Devpost', mlh: 'MLH', zindi: 'Zindi', kaggle: 'Kaggle', imaginecup: 'Imagine Cup',
  techzim: 'Techzim', econet: 'Econet', potraz: 'POTRAZ', hit: 'HIT', website: 'Website publish',
};
export const REASON_LABELS: Record<string, string> = {
  'no-keyword-match': 'Not an IT role',
  'not-a-competition': 'News, not a competition',
  location: 'Not in Zimbabwe or online',
  excluded: 'Excluded role (e.g. security guard)',
  closed: 'Already closed',
  'remote-not-open': 'Remote, but not open to Zimbabwe',
  restricted: 'Not open to students here',
  fee: 'Has an entry fee',
};
export const label = (map: Record<string, string>, key: string) =>
  map[key] ?? key.replace(/[_-]+/g, ' ').replace(/^./, (c) => c.toUpperCase());

/** "2026-12-30" → "Wed 30 Dec 2026" (dates only, no time-zone shifts). */
export function niceDate(iso: string, withYear = true): string {
  if (!/^\d{4}-\d{2}-\d{2}/.test(iso)) return '';
  const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', ...(withYear ? { year: 'numeric' } : {}), timeZone: 'UTC',
  }).format(d);
}

/** Today's date in Harare as YYYY-MM-DD. */
export const hararetoday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Harare' }).format(new Date());

export function daysUntil(iso: string, today = hararetoday()): number | null {
  if (!/^\d{4}-\d{2}-\d{2}/.test(iso)) return null;
  return Math.round((Date.parse(iso.slice(0, 10)) - Date.parse(today)) / 86_400_000);
}

/** Sum rows by a key. */
export function sumBy<T>(rows: T[], key: (r: T) => string, value: (r: T) => number): Map<string, number> {
  const out = new Map<string, number>();
  for (const r of rows) out.set(key(r), (out.get(key(r)) ?? 0) + value(r));
  return out;
}
