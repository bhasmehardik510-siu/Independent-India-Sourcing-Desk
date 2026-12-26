const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
export const MAX_TRACKED_IPS = 10_000;

const requestLogByIp = new Map<string, number[]>();

export interface RateLimitDecision {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

function pruneExpiredEntries(cutoff: number): void {
  for (const [key, timestamps] of requestLogByIp.entries()) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      requestLogByIp.delete(key);
    } else if (active.length !== timestamps.length) {
      requestLogByIp.set(key, active);
    }
  }
}

export function checkRateLimit(
  ip: string,
  now: number = Date.now()
): RateLimitDecision {
  const normalizedIp = ip.trim() || "unknown";
  const cutoff = now - WINDOW_MS;

  if (requestLogByIp.size >= MAX_TRACKED_IPS) {
    pruneExpiredEntries(cutoff);
    if (!requestLogByIp.has(normalizedIp) && requestLogByIp.size >= MAX_TRACKED_IPS) {
      const oldestKey = requestLogByIp.keys().next().value;
      if (oldestKey !== undefined) {
        requestLogByIp.delete(oldestKey);
      }
    }
  }

  const existing = requestLogByIp.get(normalizedIp) ?? [];
  const activeTimestamps = existing.filter((ts) => ts > cutoff);

  if (activeTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLogByIp.set(normalizedIp, activeTimestamps);
    const oldest = activeTimestamps[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + WINDOW_MS - now) / 1000)
    );
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  const updated = [...activeTimestamps, now];
  requestLogByIp.set(normalizedIp, updated);

  return {
    allowed: true,
    remaining: MAX_REQUESTS_PER_WINDOW - updated.length,
    retryAfterSeconds: 0,
  };
}

export function resetRateLimitStore(): void {
  requestLogByIp.clear();
}

export function getRateLimitStoreSize(): number {
  return requestLogByIp.size;
}
