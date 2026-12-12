/**
 * Shape + hand-written validation of the public site snapshot published by Servync.
 * Contract: docs/superpowers/plans/2026-11-10-website-publishing-impl.md (Didi_Project).
 * Pure functions only, so they can be unit tested; fetching lives in site-snapshot.ts.
 */

export type ProductLine = "Ultrasound" | "DigitalRadiography";

export type CoverageType = "Warranty" | "AMC" | "CMC";
const COVERAGE_TYPES: readonly string[] = ["Warranty", "AMC", "CMC"] satisfies CoverageType[];
const MAX_PROBES = 20;

export const SERIES_BY_LINE = {
  Ultrasound: ["v", "hs", "rs", "hera", "cv"],
  DigitalRadiography: ["room", "mobile", "retrofit"],
} as const satisfies Record<ProductLine, readonly string[]>;

export type LatestPointer = { version: string; snapshot: string };

export type SnapshotCatalogItem = {
  id: number;
  name: string;
  description: string;
  image: string | null;
  link: string | null;
  line: ProductLine;
  series: string;
  sortOrder: number;
};

export type SnapshotVacancy = {
  id: number;
  category: string;
  title: string;
  location: string;
  employmentType: string;
  experience: string;
  responsibilities: string[];
  sortOrder: number;
};

export type SnapshotRefurbished = {
  id: number;
  slug: string;
  title: string;
  brand: string | null;
  model: string | null;
  year: number | null;
  probeCount: number | null;
  usage: string | null;
  line: ProductLine;
  description: string | null;
  includedItems: string | null;
  refurbishedBy: string | null;
  /** After-sale cover the unit is sold with. */
  coverage: { type: CoverageType; months: number } | null;
  price: number | null;
  images: string[];
  alternativeIds: number[];
  /** Named probes; [] in snapshots published before probes existed (probeCount still applies then). */
  probes: SnapshotProbe[];
};

export type SnapshotProbe = { name: string; image: string | null };

/** A recently sold unit, kept so links already shared show "Sold" instead of "not found". */
export type SnapshotSoldUnit = {
  slug: string;
  title: string;
  line: ProductLine;
  image: string | null;
};

export type SnapshotHomePage = {
  headline: string;
  description: string;
  heroImage: string | null;
  /** `value` is already resolved by Servync when a fact is set; `fact` is informational. */
  stats: { value: string; label: string }[];
  vision: string | null;
  mission: string | null;
  strength: string | null;
  gallery: { image: string; caption: string | null }[];
};

export type SnapshotCareersPage = {
  headline: string;
  description: string;
  heroImage: string | null;
};

/** About page text and pictures. Any part left empty falls back to the built-in About content. */
export type SnapshotAboutPage = {
  headline: string | null;
  description: string | null;
  heroImage: string | null;
  founders: { name: string; role: string | null; bio: string | null; image: string | null }[];
  achievements: { title: string; text: string | null; image: string | null }[];
  presenceHeadline: string | null;
  presenceDescription: string | null;
  ctaHeadline: string | null;
  ctaDescription: string | null;
};

/** Refurbished branding; any part may be null, and a null part is simply not shown. */
export type SnapshotRefurbishedPage = { logo: string | null; seal: string | null; name: string | null };

export type SocialNetwork = "facebook" | "instagram" | "linkedin" | "youtube" | "x";

/** Site details (contacts and key numbers). All-or-nothing: an incomplete record parses to null. */
export type SnapshotSite = {
  phones: { label: string | null; number: string }[];
  whatsapp: string | null;
  emails: { label: string | null; address: string }[];
  /** The first office is the head office and always has an address. */
  offices: { city: string; region: string | null; address: string | null; mapUrl: string | null }[];
  hours: string | null;
  social: Record<SocialNetwork, string | null>;
  facts: {
    foundedYear: number;
    installations: string;
    team: string;
    partnerRank: string | null;
    /** Years in business, computed by Servync at publish, e.g. "12+". */
    years: string;
    /** Computed by Servync at publish: number of offices. */
    offices: number;
  };
};

export type SiteSnapshot = {
  version: string;
  generatedAt?: string;
  catalog: SnapshotCatalogItem[];
  vacancies: SnapshotVacancy[];
  refurbished: SnapshotRefurbished[];
  sold: SnapshotSoldUnit[];
  pages: {
    home: SnapshotHomePage | null;
    careers: SnapshotCareersPage | null;
    about: SnapshotAboutPage | null;
    refurbished: SnapshotRefurbishedPage | null;
  };
  site: SnapshotSite | null;
};

const MAX_STATS = 6;
const MAX_GALLERY = 30;
const MAX_FOUNDERS = 6;
const MAX_ACHIEVEMENTS = 8;
const MAX_PHONES = 4;
const MAX_EMAILS = 4;
const MAX_OFFICES = 12;
const PHONE = /^\+[1-9][0-9]{7,14}$/;
const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const COUNT_FACT = /^[0-9][0-9,]{0,9}\+?$/;

/** Hosts each link may point to (the host itself or any subdomain), per the publishing contract. */
const LINK_HOSTS: Record<SocialNetwork | "map" | "catalog", readonly string[]> = {
  facebook: ["facebook.com"],
  instagram: ["instagram.com"],
  linkedin: ["linkedin.com"],
  youtube: ["youtube.com", "youtu.be"],
  x: ["x.com", "twitter.com"],
  map: ["google.com", "goo.gl", "maps.app.goo.gl"],
  // Same allowlist Servync enforces for this site (WebsitePublishing:Sites[anms]:AllowedLinkHosts).
  catalog: ["samsunghealthcare.com"],
};
const IMAGE_PATH = /^img\/[A-Za-z0-9_-]{1,128}\.webp$/;
const SNAPSHOT_PATH = /^snapshots\/[A-Za-z0-9_-]{1,64}\.json$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type Obj = Record<string, unknown>;

const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);

/** Trimmed non-empty string, else null. */
function text(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t ? t : null;
}

function int(v: unknown): number | null {
  return typeof v === "number" && Number.isInteger(v) ? v : null;
}

function imagePath(v: unknown): string | null {
  return typeof v === "string" && IMAGE_PATH.test(v) ? v : null;
}

/** https link on one of the allowed hosts (or a subdomain), with no user-info; else null. */
function allowedLink(v: unknown, hosts: readonly string[]): string | null {
  if (typeof v !== "string") return null;
  try {
    const url = new URL(v.trim());
    if (url.protocol !== "https:" || url.username || url.password) return null;
    const host = url.hostname.toLowerCase();
    return hosts.some((h) => host === h || host.endsWith(`.${h}`)) ? url.toString() : null;
  } catch {
    return null;
  }
}

function phone(v: unknown): string | null {
  return typeof v === "string" && PHONE.test(v) ? v : null;
}

function email(v: unknown): string | null {
  return typeof v === "string" && v.length <= 254 && EMAIL.test(v) ? v : null;
}

function line(v: unknown): ProductLine | null {
  return v === "Ultrasound" || v === "DigitalRadiography" ? v : null;
}

function list<T>(v: unknown, parse: (item: unknown) => T | null): T[] {
  if (!Array.isArray(v)) return [];
  return v.map(parse).filter((x): x is T => x !== null);
}

function uniqueBy<T>(items: T[], key: (item: T) => string | number): T[] {
  const seen = new Set<string | number>();
  return items.filter((item) => {
    const k = key(item);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

const bySortOrder = (a: { sortOrder: number }, b: { sortOrder: number }) => a.sortOrder - b.sortOrder;

export function parseLatestPointer(raw: unknown): LatestPointer | null {
  if (!isObj(raw)) return null;
  const version = text(raw.version);
  const snapshot = typeof raw.snapshot === "string" && SNAPSHOT_PATH.test(raw.snapshot) ? raw.snapshot : null;
  return version && snapshot ? { version, snapshot } : null;
}

function parseCatalogItem(raw: unknown): SnapshotCatalogItem | null {
  if (!isObj(raw)) return null;
  const id = int(raw.id);
  const name = text(raw.name);
  const l = line(raw.line);
  const series = typeof raw.series === "string" ? raw.series : null;
  if (id === null || !name || !l || !series || !(SERIES_BY_LINE[l] as readonly string[]).includes(series)) return null;
  return {
    id,
    name,
    description: text(raw.description) ?? "",
    image: imagePath(raw.image),
    link: allowedLink(raw.link, LINK_HOSTS.catalog),
    line: l,
    series,
    sortOrder: int(raw.sortOrder) ?? 0,
  };
}

function parseVacancy(raw: unknown): SnapshotVacancy | null {
  if (!isObj(raw)) return null;
  const id = int(raw.id);
  const title = text(raw.title);
  if (id === null || !title) return null;
  return {
    id,
    title,
    category: text(raw.category) ?? "",
    location: text(raw.location) ?? "",
    employmentType: text(raw.employmentType) ?? "",
    experience: text(raw.experience) ?? "",
    responsibilities: list(raw.responsibilities, text),
    sortOrder: int(raw.sortOrder) ?? 0,
  };
}

function parseCoverage(raw: unknown): SnapshotRefurbished["coverage"] {
  if (!isObj(raw)) return null;
  const type = typeof raw.type === "string" && COVERAGE_TYPES.includes(raw.type) ? (raw.type as CoverageType) : null;
  const months = int(raw.months);
  return type && months !== null && months >= 1 ? { type, months } : null;
}

function parseRefurbished(raw: unknown, catalogIds: Set<number>): SnapshotRefurbished | null {
  if (!isObj(raw)) return null;
  const id = int(raw.id);
  const slug = typeof raw.slug === "string" && SLUG.test(raw.slug) ? raw.slug : null;
  const title = text(raw.title);
  const l = line(raw.line);
  const images = list(raw.images, imagePath);
  if (id === null || !slug || !title || !l || images.length === 0) return null;
  const year = int(raw.year);
  const probes = int(raw.probeCount);
  const price = typeof raw.price === "number" && Number.isFinite(raw.price) && raw.price > 0 ? raw.price : null;
  return {
    id,
    slug,
    title,
    brand: text(raw.brand),
    model: text(raw.model),
    year: year !== null && year >= 1900 && year <= 2100 ? year : null,
    probeCount: probes !== null && probes >= 0 && probes <= MAX_PROBES ? probes : null,
    usage: text(raw.usage),
    line: l,
    description: text(raw.description),
    includedItems: text(raw.includedItems),
    refurbishedBy: text(raw.refurbishedBy),
    coverage: parseCoverage(raw.coverage),
    price,
    images,
    alternativeIds: uniqueBy(
      list(raw.alternativeIds, (v) => {
        const n = int(v);
        return n !== null && catalogIds.has(n) ? n : null;
      }),
      (n) => n,
    ),
    probes: list(raw.probes, parseProbe).slice(0, MAX_PROBES),
  };
}

function parseProbe(raw: unknown): SnapshotProbe | null {
  if (!isObj(raw)) return null;
  const name = text(raw.name);
  return name ? { name, image: imagePath(raw.image) } : null;
}

function parseSold(raw: unknown): SnapshotSoldUnit | null {
  if (!isObj(raw)) return null;
  const slug = typeof raw.slug === "string" && SLUG.test(raw.slug) ? raw.slug : null;
  const title = text(raw.title);
  const l = line(raw.line);
  return slug && title && l ? { slug, title, line: l, image: imagePath(raw.image) } : null;
}

function parseHome(raw: unknown): SnapshotHomePage | null {
  if (!isObj(raw)) return null;
  const headline = text(raw.headline);
  const description = text(raw.description);
  if (!headline || !description) return null;
  return {
    headline,
    description,
    heroImage: imagePath(raw.heroImage),
    stats: list(raw.stats, (s) => {
      if (!isObj(s)) return null;
      const value = text(s.value);
      const label = text(s.label);
      return value && label ? { value, label } : null;
    }).slice(0, MAX_STATS),
    vision: text(raw.vision),
    mission: text(raw.mission),
    strength: text(raw.strength),
    gallery: list(raw.gallery, (g) => {
      if (!isObj(g)) return null;
      const image = imagePath(g.image);
      return image ? { image, caption: text(g.caption) } : null;
    }).slice(0, MAX_GALLERY),
  };
}

function parseCareers(raw: unknown): SnapshotCareersPage | null {
  if (!isObj(raw)) return null;
  const headline = text(raw.headline);
  const description = text(raw.description);
  if (!headline || !description) return null;
  return { headline, description, heroImage: imagePath(raw.heroImage) };
}

function parseAbout(raw: unknown): SnapshotAboutPage | null {
  if (!isObj(raw)) return null;
  return {
    headline: text(raw.headline),
    description: text(raw.description),
    heroImage: imagePath(raw.heroImage),
    founders: list(raw.founders, (f) => {
      if (!isObj(f)) return null;
      const name = text(f.name);
      return name ? { name, role: text(f.role), bio: text(f.bio), image: imagePath(f.image) } : null;
    }).slice(0, MAX_FOUNDERS),
    achievements: list(raw.achievements, (a) => {
      if (!isObj(a)) return null;
      const title = text(a.title);
      return title ? { title, text: text(a.text), image: imagePath(a.image) } : null;
    }).slice(0, MAX_ACHIEVEMENTS),
    presenceHeadline: text(raw.presenceHeadline),
    presenceDescription: text(raw.presenceDescription),
    ctaHeadline: text(raw.ctaHeadline),
    ctaDescription: text(raw.ctaDescription),
  };
}

function parseFacts(raw: unknown): SnapshotSite["facts"] | null {
  if (!isObj(raw)) return null;
  const foundedYear = int(raw.foundedYear);
  const installations = text(raw.installations);
  const team = text(raw.team);
  const years = text(raw.years);
  const offices = int(raw.offices);
  if (foundedYear === null || foundedYear < 1900 || foundedYear > 2100) return null;
  if (!installations || !COUNT_FACT.test(installations) || !team || !COUNT_FACT.test(team)) return null;
  if (!years || offices === null || offices < 1) return null;
  const rank = text(raw.partnerRank);
  return { foundedYear, installations, team, partnerRank: rank && rank.length <= 8 ? rank : null, years, offices };
}

/**
 * All-or-nothing: no valid phone, no valid email, a head office without an address, or unusable facts
 * makes the whole record null, so the site shows its built-in details instead of a half-empty footer.
 * Invalid optional values (labels, links, WhatsApp) become null; a published record is otherwise authoritative.
 */
function parseSite(raw: unknown): SnapshotSite | null {
  if (!isObj(raw)) return null;
  const phones = list(raw.phones, (p) => {
    if (!isObj(p)) return null;
    const number = phone(p.number);
    return number ? { label: text(p.label), number } : null;
  }).slice(0, MAX_PHONES);
  const emails = list(raw.emails, (e) => {
    if (!isObj(e)) return null;
    const address = email(e.address);
    return address ? { label: text(e.label), address } : null;
  }).slice(0, MAX_EMAILS);
  const offices = list(raw.offices, (o) => {
    if (!isObj(o)) return null;
    const city = text(o.city);
    return city
      ? { city, region: text(o.region), address: text(o.address), mapUrl: allowedLink(o.mapUrl, LINK_HOSTS.map) }
      : null;
  }).slice(0, MAX_OFFICES);
  const facts = parseFacts(raw.facts);
  if (phones.length === 0 || emails.length === 0 || !offices[0]?.address || !facts) return null;
  const social = isObj(raw.social) ? raw.social : {};
  return {
    phones,
    whatsapp: phone(raw.whatsapp),
    emails,
    offices,
    hours: text(raw.hours),
    social: {
      facebook: allowedLink(social.facebook, LINK_HOSTS.facebook),
      instagram: allowedLink(social.instagram, LINK_HOSTS.instagram),
      linkedin: allowedLink(social.linkedin, LINK_HOSTS.linkedin),
      youtube: allowedLink(social.youtube, LINK_HOSTS.youtube),
      x: allowedLink(social.x, LINK_HOSTS.x),
    },
    facts,
  };
}

/** Validates a snapshot; invalid items are dropped. Returns null only when the document itself is unusable. */
export function parseSnapshot(raw: unknown): SiteSnapshot | null {
  if (!isObj(raw)) return null;
  const version = text(raw.version);
  if (!version) return null;

  const catalog = uniqueBy(list(raw.catalog, parseCatalogItem), (c) => c.id).sort(bySortOrder);
  const catalogIds = new Set(catalog.map((c) => c.id));
  const pages = isObj(raw.pages) ? raw.pages : {};
  const refurbished = uniqueBy(
    list(raw.refurbished, (r) => parseRefurbished(r, catalogIds)),
    (r) => r.slug,
  );
  const available = new Set(refurbished.map((r) => r.slug));

  return {
    version,
    generatedAt: text(raw.generatedAt) ?? undefined,
    catalog,
    vacancies: uniqueBy(list(raw.vacancies, parseVacancy), (v) => v.id).sort(bySortOrder),
    refurbished,
    // An available unit always wins over a stale "sold" entry with the same slug.
    sold: uniqueBy(list(raw.sold, parseSold), (s) => s.slug).filter((s) => !available.has(s.slug)),
    pages: {
      home: parseHome(pages.home),
      careers: parseCareers(pages.careers),
      about: parseAbout(pages.about),
      refurbished: isObj(pages.refurbished)
        ? {
            logo: imagePath(pages.refurbished.logo),
            seal: imagePath(pages.refurbished.seal),
            name: text(pages.refurbished.name)?.slice(0, 40) ?? null,
          }
        : null,
    },
    site: parseSite(raw.site),
  };
}

const TENANT_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * This website's own folder in public storage: `${storageUrl}/sites/${tenantId}`, the folder Servync publishes
 * the tenant's snapshot and images to. The tenant id comes from this deployment's env only (the site reads, never
 * writes), and must be a GUID, so no value can point the site at another path. Undefined when either part is
 * unset or invalid; callers then render the built-in content.
 */
export function tenantSiteBaseUrl(storageUrl: string | undefined, tenantId: string | undefined): string | undefined {
  const raw = storageUrl?.trim();
  const id = tenantId?.trim();
  if (!raw || !id || !TENANT_ID.test(id)) return undefined;
  try {
    const url = new URL(raw);
    if ((url.protocol !== "https:" && url.protocol !== "http:") || url.username || url.password || url.search) return undefined;
  } catch {
    return undefined;
  }
  return `${raw.replace(/\/+$/, "")}/sites/${id.toLowerCase()}`;
}

/**
 * Same-origin URL for a snapshot image path (`img/<hash>.webp`): `/site-img/<hash>.webp`, served by
 * app/site-img/[file]/route.ts, which fetches it from storage on the server. The storage host and tenant id never
 * reach the browser. Null when storage is not configured (`baseUrl` unset) or the path is not a valid image path.
 */
export function snapshotImageUrl(baseUrl: string | undefined, path: string | null | undefined): string | null {
  if (!baseUrl || !path || !IMAGE_PATH.test(path)) return null;
  return `/site-img/${path.slice("img/".length)}`;
}

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** ₹ with Indian digit grouping, whole rupees: 1250000 → "₹12,50,000". */
export function formatInr(amount: number): string {
  return `₹${inr.format(Math.round(amount))}`;
}
