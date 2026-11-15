import { revalidateTag } from "next/cache";
import { handleRevalidate } from "@/lib/revalidate";

// Loaded per request: site-snapshot is "server-only", which would stop the route module loading in unit tests.
const snapshotStorageReady = async () => (await import("@/lib/site-snapshot")).snapshotStorageReady();

// Only POST is exported: Next.js answers 405 for every other method.
// { expire: 0 } = the next visitor gets the new snapshot (a sold unit must not linger on one page while gone from
// another). Expiring leaves no stale copy to fall back on, so the new snapshot is read first: if storage is down,
// nothing is expired (503) and every page keeps its last good copy.
export function POST(request: Request) {
  return handleRevalidate(
    request,
    process.env.REVALIDATE_SECRET,
    (tag) => revalidateTag(tag, { expire: 0 }),
    snapshotStorageReady,
  );
}
