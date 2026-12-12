import { siteBaseUrl } from "@/lib/site-snapshot";
import { snapshotImageUrl } from "@/lib/snapshot-schema";

/**
 * Published Servync images, proxied so the browser only ever sees this site's own origin: the storage host and the
 * tenant id (PUBLIC_STORAGE_URL / SITE_TENANT_ID) stay on the server. Names are content hashes, so a file never
 * changes and can be cached for a year.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const base = siteBaseUrl();
  // Same validation as every image URL the site renders: img/<[A-Za-z0-9_-]>.webp only, so nothing outside this
  // tenant's img/ folder can be requested.
  if (!base || !snapshotImageUrl(base, `img/${file}`)) return new Response(null, { status: 404 });

  const res = await fetch(`${base}/img/${file}`, { cache: "no-store" });
  if (!res.ok) return new Response(null, { status: res.status === 404 ? 404 : 502 });
  return new Response(res.body, {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
