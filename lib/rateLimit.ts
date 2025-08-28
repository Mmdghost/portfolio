type Bucket = { tokens: number; last: number };
const buckets = new Map<string, Bucket>();

/**
 * Very simple in-memory token bucket (per IP). Good enough for demo/dev.
 * In production, prefer Upstash/Redis for distributed rate-limiting.
 */
export function rateLimit(ip: string, max = 5, windowMs = 60_000) {
  const now = Date.now();
  const b = buckets.get(ip) ?? { tokens: max, last: now };
  const elapsed = now - b.last;
  const refill = Math.floor(elapsed / windowMs) * max;
  b.tokens = Math.min(max, b.tokens + (refill > 0 ? refill : 0));
  b.last = now;
  if (b.tokens <= 0) {
    buckets.set(ip, b);
    return false;
  }
  b.tokens -= 1;
  buckets.set(ip, b);
  return true;
}
