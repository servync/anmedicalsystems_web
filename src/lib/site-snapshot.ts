import "server-only";
import { cache } from "react";
import { BUILT_IN_ANSURE } from "@/components/refurbished/AnSure";
import { SITE_SNAPSHOT_TAG } from "./revalidate";
import { DEFAULT_SITE_DETAILS, siteDetailsFrom, type SiteDetails } from "./site-details";
import { parseLatestPointer, parseSnapshot, snapshotImageUrl, type SiteSnapshot } from "./snapshot-schema";

const REVALIDATE_SECONDS = 3600;

/** PUBLIC_SITE_BASE_URL without trailing slash, or undefined when unset/not http(s). */
export function siteBaseUrl(): string | undefined {
  const raw = process.env.PUBLIC_SITE_BASE_URL?.trim();
  if (!raw) return undefined;
  try {
    const { protocol } = new URL(raw);
    return protocol === "https:" || protocol === "http:" ? raw.replace(/\/+$/, "") : undefined;
  } catch {
    return undefined;
  }
}

async function fetchJson(url: string): Promise<unknown> {
  const res = await fetch(url, { next: { tags: [SITE_SNAPSHOT_TAG], revalidate: REVALIDATE_SECONDS } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

/**
 * Latest published snapshot, or null when PUBLIC_SITE_BASE_URL is unset; callers then render the
 * built-in content. When storage fails (unreachable, invalid JSON):
 * - during `next build` and in dev: null, so builds always succeed with the built-in content;
 * - at production runtime: throws, so Next keeps serving the last good ISR page instead of
 *   flipping to built-in content on a storage blip (design: "pages keep the last good version").
 */
export const getSiteSnapshot = cache(async (): Promise<SiteSnapshot | null> => {
  const base = siteBaseUrl();
  if (!base) return null;
  try {
    const latest = parseLatestPointer(await fetchJson(`${base}/latest.json`));
    if (!latest) throw new Error("invalid latest.json");
    const snapshot = parseSnapshot(await fetchJson(`${base}/${latest.snapshot}`));
    if (!snapshot) throw new Error(`invalid ${latest.snapshot}`);
    return snapshot;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") {
      throw new Error(`[site-snapshot] storage unavailable, keeping last good page: ${message}`);
    }
    console.error("[site-snapshot] using built-in content:", message);
    return null;
  }
});

/**
 * True when the latest snapshot can be fetched (uncached) and parsed, or when no storage is configured.
 * The revalidate route checks this first, so a storage outage never expires the last good pages.
 */
export async function snapshotStorageReady(): Promise<boolean> {
  const base = siteBaseUrl();
  if (!base) return true;
  try {
    const get = async (url: string) => {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      return res.json();
    };
    const latest = parseLatestPointer(await get(`${base}/latest.json`));
    return latest !== null && parseSnapshot(await get(`${base}/${latest.snapshot}`)) !== null;
  } catch (err) {
    console.error("[site-snapshot] revalidation skipped, storage not ready:", err instanceof Error ? err.message : String(err));
    return false;
  }
}

/**
 * Site details for the root layout's footer and the 404 page. Never throws.
 *
 * Why this differs from getSiteSnapshot: the footer lives in the root layout, and an error there is not caught
 * by any error.js; only global-error.js, which replaces the whole document
 * (node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/error.md, "Global Error"). So a
 * failure here would turn a page with no cached copy (the 404 page, a first render) into a server error.
 * Returning the built-in details keeps those pages up.
 *
 * Keeping the last good page during an ISR regeneration still works: per
 * node_modules/next/dist/docs/01-app/02-guides/incremental-static-regeneration.md ("Handling uncaught
 * exceptions"), an error thrown while revalidating keeps the last successfully generated page. Every route
 * whose content comes from the snapshot calls getSiteSnapshot() itself (React cache() shares the same
 * failed promise within the request), so the page throws and Next keeps its last good copy, footer included.
 */
export async function getSiteDetails(): Promise<SiteDetails> {
  try {
    return siteDetailsFrom(await getSiteSnapshot());
  } catch (err) {
    console.error("[site-snapshot] using built-in site details:", err instanceof Error ? err.message : String(err));
    return DEFAULT_SITE_DETAILS;
  }
}

/** Absolute URL for a snapshot image path (`img/<hash>.webp`). */
export function siteImageUrl(path: string | null | undefined): string | null {
  return snapshotImageUrl(siteBaseUrl(), path);
}

/** Published AN Sure logo and seal, each falling back to the built-in file (also when the snapshot is unavailable). */
export async function getAnSureArt(): Promise<{ logo: string; seal: string }> {
  let page: SiteSnapshot["pages"]["refurbished"] = null;
  try {
    page = (await getSiteSnapshot())?.pages.refurbished ?? null;
  } catch (err) {
    console.error("[site-snapshot] using built-in AN Sure artwork:", err instanceof Error ? err.message : String(err));
  }
  return {
    logo: siteImageUrl(page?.logo) ?? BUILT_IN_ANSURE.logo,
    seal: siteImageUrl(page?.seal) ?? BUILT_IN_ANSURE.seal,
  };
}
