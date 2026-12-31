type Bucket = { count: number; resetAt: number };

export type RateLimitResult = { allowed: boolean; remaining: number; resetAt: number };

const CONTACT_LIMIT = 5;
const CONTACT_WINDOW_MS = 60_000;

export function createRateLimiter(limit: number, windowMs: number) {
  const buckets = new Map<string, Bucket>();

  return (key: string, now = Date.now()): RateLimitResult => {
    for (const [bucketKey, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(bucketKey);
    }

    const current = buckets.get(key);
    if (!current || current.resetAt <= now) {
      const bucket = { count: 1, resetAt: now + windowMs };
      buckets.set(key, bucket);
      return { allowed: true, remaining: limit - 1, resetAt: bucket.resetAt };
    }

    if (current.count >= limit) {
      return { allowed: false, remaining: 0, resetAt: current.resetAt };
    }

    current.count += 1;
    return { allowed: true, remaining: limit - current.count, resetAt: current.resetAt };
  };
}

export const contactRateLimiter = createRateLimiter(CONTACT_LIMIT, CONTACT_WINDOW_MS);

/**
 * Checks contact rate limits using Upstash Redis REST when configured so limits
 * are shared across serverless/container instances. Falls back to the bounded
 * per-process limiter when Upstash environment variables are absent or unreachable.
 */
export async function checkContactRateLimit(
  key: string,
  now = Date.now(),
  limit = CONTACT_LIMIT,
  windowMs = CONTACT_WINDOW_MS,
): Promise<RateLimitResult> {
  const restUrl = process.env.UPSTASH_REDIS_REST_URL;
  const restToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!restUrl || !restToken) {
    return contactRateLimiter(key, now);
  }

  try {
    const namespacedKey = `ratelimit:contact:${key}`;
    const response = await fetch(`${restUrl.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${restToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", namespacedKey],
        ["PEXPIRE", namespacedKey, String(windowMs), "NX"],
        ["PTTL", namespacedKey],
      ]),
      signal: AbortSignal.timeout(2500),
    });

    if (!response.ok) {
      return contactRateLimiter(key, now);
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data) || data.length < 3) {
      return contactRateLimiter(key, now);
    }

    const count = Number((data[0] as { result?: unknown })?.result);
    const pttl = Number((data[2] as { result?: unknown })?.result);
    if (!Number.isFinite(count) || count < 1) {
      return contactRateLimiter(key, now);
    }

    const resetAt = now + (Number.isFinite(pttl) && pttl > 0 ? pttl : windowMs);
    if (count > limit) {
      return { allowed: false, remaining: 0, resetAt };
    }

    return { allowed: true, remaining: Math.max(0, limit - count), resetAt };
  } catch {
    return contactRateLimiter(key, now);
  }
}
