import { checkContactRateLimit, createRateLimiter } from "../lib/rate-limit";

describe("rate limiter", () => {
  const originalUrl = process.env.UPSTASH_REDIS_REST_URL;
  const originalToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const originalFetch = global.fetch;

  afterEach(() => {
    process.env.UPSTASH_REDIS_REST_URL = originalUrl;
    process.env.UPSTASH_REDIS_REST_TOKEN = originalToken;
    global.fetch = originalFetch;
  });

  test("enforces per-window limits in memory and resets after window", () => {
    const limiter = createRateLimiter(2, 1000);
    expect(limiter("ip-a", 100)).toEqual({ allowed: true, remaining: 1, resetAt: 1100 });
    expect(limiter("ip-a", 200)).toEqual({ allowed: true, remaining: 0, resetAt: 1100 });
    expect(limiter("ip-a", 300)).toEqual({ allowed: false, remaining: 0, resetAt: 1100 });
    expect(limiter("ip-a", 1200)).toEqual({ allowed: true, remaining: 1, resetAt: 2200 });
  });

  test("uses Upstash Redis REST pipeline when configured", async () => {
    process.env.UPSTASH_REDIS_REST_URL = "https://example.upstash.io";
    process.env.UPSTASH_REDIS_REST_TOKEN = "token-123";
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ result: 6 }, { result: 1 }, { result: 45_000 }],
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    const result = await checkContactRateLimit("203.0.113.1", 1000, 5, 60_000);

    expect(fetchMock).toHaveBeenCalledWith(
      "https://example.upstash.io/pipeline",
      expect.objectContaining({ method: "POST" }),
    );
    expect(result).toEqual({ allowed: false, remaining: 0, resetAt: 46_000 });
  });

  test("falls back to in-memory limiter if Upstash request fails", async () => {
    process.env.UPSTASH_REDIS_REST_URL = "https://example.upstash.io";
    process.env.UPSTASH_REDIS_REST_TOKEN = "token-123";
    global.fetch = jest.fn().mockRejectedValue(new Error("timeout")) as unknown as typeof fetch;

    const result = await checkContactRateLimit("fallback-key", 1000, 5, 60_000);
    expect(result.allowed).toBe(true);
    expect(result.remaining).toBe(4);
  });
});
