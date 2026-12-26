import { Router, type Request, type Response } from 'express';

const router = Router();

interface CfSubmission {
  creationTimeSeconds: number;
}

interface ActivityDay {
  date: string;
  count: number;
}

interface CachedActivity {
  fetchedAt: number;
  days: ActivityDay[];
}

const CACHE_TTL_MS = 15 * 60 * 1000;
let cache: CachedActivity | null = null;

function buildLast90Days(submissions: CfSubmission[]): ActivityDay[] {
  const counts = new Map<string, number>();
  for (const sub of submissions) {
    const date = new Date(sub.creationTimeSeconds * 1000).toISOString().slice(0, 10);
    counts.set(date, (counts.get(date) ?? 0) + 1);
  }

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  const days: ActivityDay[] = [];
  for (let i = 83; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setUTCDate(d.getUTCDate() - i);
    const key = d.toISOString().slice(0, 10);
    days.push({ date: key, count: counts.get(key) ?? 0 });
  }
  return days;
}

router.get('/', async (_req: Request, res: Response) => {
  if (cache && Date.now() - cache.fetchedAt < CACHE_TTL_MS) {
    res.status(200).json({ ok: true, days: cache.days, cached: true });
    return;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(
      'https://codeforces.com/api/user.status?handle=Preksha_Patel&from=1&count=400',
      { signal: controller.signal },
    );

    if (!response.ok) {
      throw new Error(`Codeforces returned HTTP ${response.status}`);
    }

    const payload = (await response.json()) as { status?: string; result?: CfSubmission[] };
    if (payload.status !== 'OK' || !Array.isArray(payload.result) || payload.result.length === 0) {
      res.status(200).json({ ok: false, days: [] });
      return;
    }

    const days = buildLast90Days(payload.result);
    const hasActivity = days.some((d) => d.count > 0);
    if (!hasActivity) {
      res.status(200).json({ ok: false, days: [] });
      return;
    }

    cache = { fetchedAt: Date.now(), days };
    res.status(200).json({ ok: true, days, cached: false });
  } catch (err) {
    console.warn('[codeforces] Public API fetch failed:', (err as Error).message);
    res.status(200).json({ ok: false, days: [] });
  } finally {
    clearTimeout(timeout);
  }
});

export default router;
