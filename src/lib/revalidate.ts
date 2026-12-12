import { createHash, timingSafeEqual } from "node:crypto";

export const SITE_SNAPSHOT_TAG = "site-snapshot";

const sha256 = (value: string) => createHash("sha256").update(value).digest();

/** Timing-safe compare; hashing first gives equal-length buffers, so length mismatches never throw or leak. */
export function secretMatches(expected: string | undefined, provided: string | null): boolean {
  if (!expected || provided === null) return false;
  return timingSafeEqual(sha256(expected), sha256(provided));
}

const error = (message: string, status: number) => Response.json({ error: message }, { status });

/**
 * POST /api/revalidate body `{"tag":"site-snapshot"}`, header `x-revalidate-secret`.
 *
 * `storageReady` is checked last: revalidation expires every cached page at once, so it only happens when the
 * new snapshot can actually be read. Otherwise 503, and pages keep their last good copy until storage is back
 * (the hourly time-based revalidation then picks the snapshot up).
 */
export async function handleRevalidate(
  request: Request,
  secret: string | undefined,
  revalidate: (tag: string) => void,
  storageReady: () => Promise<boolean> = async () => true,
): Promise<Response> {
  if (!secretMatches(secret, request.headers.get("x-revalidate-secret"))) {
    return error("Unauthorized", 401);
  }

  let tag: unknown;
  try {
    tag = ((await request.json()) as { tag?: unknown } | null)?.tag;
  } catch {
    tag = undefined;
  }
  if (tag !== SITE_SNAPSHOT_TAG) return error("Unknown tag", 400);

  if (!(await storageReady())) return error("Snapshot storage unavailable; pages not refreshed", 503);

  revalidate(SITE_SNAPSHOT_TAG);
  return Response.json({ revalidated: true });
}
