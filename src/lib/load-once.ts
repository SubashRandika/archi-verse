/**
 * A promise that records its outcome the way React's `use()` reads it, so something that has
 * already loaded is returned synchronously instead of suspending again.
 */
type TrackedPromise = Promise<unknown> & {
  status?: "pending" | "fulfilled" | "rejected";
  value?: unknown;
  reason?: unknown;
};

const cache = new Map<unknown, TrackedPromise>();

/**
 * Loads something once per session and caches it under its key.
 *
 * A failed load stays cached, so React's `use()` throws it to the error boundary
 * (`app/error.tsx`) instead of suspending on a fresh attempt every render, which would retry
 * forever behind a blank page. The boundary's "Try again" calls `forgetFailedLoads()` first.
 */
export function loadOnce<T>(key: unknown, load: () => Promise<T>): Promise<T> {
  const cached = cache.get(key);
  if (cached) return cached as Promise<T>;

  const promise: TrackedPromise = load();
  promise.status = "pending";
  promise.then(
    (value) => {
      promise.status = "fulfilled";
      promise.value = value;
    },
    (reason: unknown) => {
      promise.status = "rejected";
      promise.reason = reason;
    },
  );
  cache.set(key, promise);
  return promise as Promise<T>;
}

/** Drops failed loads, so the next render loads those things again. */
export function forgetFailedLoads(): void {
  for (const [key, promise] of cache) {
    if (promise.status === "rejected") cache.delete(key);
  }
}
