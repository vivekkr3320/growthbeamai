import { RATE_LIMIT_REQUESTS, RATE_LIMIT_WINDOW_MS } from "@/lib/constants";

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

type Options = {
  limit?: number;
  windowMs?: number;
};

export function rateLimit(
  key: string,
  options: Options = {}
): { success: boolean; remaining: number } {
  const limit = options.limit ?? RATE_LIMIT_REQUESTS;
  const windowMs = options.windowMs ?? RATE_LIMIT_WINDOW_MS;

  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, {
      count: 1,
      resetAt: now + windowMs,
    });
    return { success: true, remaining: limit - 1 };
  }

  if (bucket.count >= limit) {
    return { success: false, remaining: 0 };
  }

  bucket.count += 1;
  return { success: true, remaining: limit - bucket.count };
}

export function getClientIp(req: Request) {
  const xf = req.headers.get("x-forwarded-for");
  if (xf) return xf.split(",")[0]!.trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}
