const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const memoryAttempts = new Map<string, number[]>();

export async function checkLoginRateLimit(key: string): Promise<{
  allowed: boolean;
  retryAfterSeconds: number;
}> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      const redisKey = `portfolio:login_rl:${key}`;
      const incrRes = await fetch(
        `${redisUrl}/incr/${encodeURIComponent(redisKey)}`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${redisToken}` },
        }
      );

      if (incrRes.ok) {
        const incrData = (await incrRes.json()) as { result?: number };
        const count = incrData.result ?? 1;

        if (count === 1) {
          await fetch(
            `${redisUrl}/expire/${encodeURIComponent(redisKey)}/${Math.ceil(WINDOW_MS / 1000)}`,
            {
              method: "POST",
              headers: { Authorization: `Bearer ${redisToken}` },
            }
          );
        }

        if (count > MAX_ATTEMPTS) {
          return {
            allowed: false,
            retryAfterSeconds: Math.ceil(WINDOW_MS / 1000),
          };
        }
        return { allowed: true, retryAfterSeconds: 0 };
      }
    } catch {
      // Fall back to in-memory limiter if Upstash is unreachable
    }
  }

  const now = Date.now();
  const timestamps = (memoryAttempts.get(key) ?? []).filter(
    (ts) => now - ts < WINDOW_MS
  );

  if (timestamps.length >= MAX_ATTEMPTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((WINDOW_MS - (now - oldest)) / 1000)
    );
    memoryAttempts.set(key, timestamps);
    return { allowed: false, retryAfterSeconds };
  }

  timestamps.push(now);
  memoryAttempts.set(key, timestamps);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function clearMemoryRateLimitForTests(): void {
  memoryAttempts.clear();
}
