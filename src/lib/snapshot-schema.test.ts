import { describe, expect, it } from "vitest";
import { formatInr, parseLatestPointer, parseSnapshot, snapshotImageUrl, tenantSiteBaseUrl } from "./snapshot-schema";

const IMG_A = `img/${"a".repeat(64)}.webp`;
const IMG_B = `img/${"b".repeat(64)}.webp`;

const catalogItem = (overrides: Record<string, unknown> = {}) => ({
  id: 1,
  name: "V8",
  description: "General imaging",
  image: IMG_A,
  link: "https://samsunghealthcare.com/en/x",
  line: "Ultrasound",
  series: "v",
  sortOrder: 0,
  ...overrides,
});

const vacancy = (overrides: Record<string, unknown> = {}) => ({
  id: 1,
  category: "Sales",
  title: "Sales Executive",
  location: "Lucknow",
  employmentType: "Full-Time",
  experience: "1-3 years",
  responsibilities: ["Sell", "Visit clinics"],
  sortOrder: 0,
  ...overrides,
});

const unit = (overrides: Record<string, unknown> = {}) => ({
  id: 1,
  slug: "ultrasound-system-2019-1",
  title: "Ultrasound System",
  brand: "Samsung",
  model: "HS40",
  year: 2019,
  probeCount: 2,
  usage: null,
  line: "Ultrasound",
  description: null,
  includedItems: "Convex probe",
  refurbishedBy: "A.N. Medical Systems",
  coverage: { type: "Warranty", months: 6 },
  price: 1250000,
  images: [IMG_A],
  alternativeIds: [1],
  ...overrides,
});

const snapshot = (overrides: Record<string, unknown> = {}) => ({
  version: "20261110T101500123Z",
  generatedAt: "2026-11-10T10:15:00.123Z",
  catalog: [catalogItem()],
  vacancies: [vacancy()],
  refurbished: [unit()],
  pages: { home: null, careers: null },
  site: null,
  ...overrides,
});

describe("parseLatestPointer", () => {
  it("accepts the contract shape", () => {
    expect(
      parseLatestPointer({ version: "20261110T101500123Z", snapshot: "snapshots/20261110T101500123Z.json" }),
    ).toEqual({ version: "20261110T101500123Z", snapshot: "snapshots/20261110T101500123Z.json" });
  });

  it.each([
    null,
    "x",
    {},
    { version: "v1" },
    { version: "v1", snapshot: "https://evil.example/s.json" },
    { version: "v1", snapshot: "snapshots/../secret.json" },
    { version: "v1", snapshot: "/snapshots/v1.json" },
    { version: "v1", snapshot: "snapshots/v1.txt" },
  ])("rejects %j", (raw) => {
    expect(parseLatestPointer(raw)).toBeNull();
  });
});

describe("parseSnapshot", () => {
  it("returns null for non-objects or a missing version", () => {
    expect(parseSnapshot(null)).toBeNull();
    expect(parseSnapshot([])).toBeNull();
    expect(parseSnapshot({ catalog: [] })).toBeNull();
  });

  it("parses a valid snapshot", () => {
    const s = parseSnapshot(snapshot());
    expect(s?.version).toBe("20261110T101500123Z");
    expect(s?.catalog).toHaveLength(1);
    expect(s?.vacancies[0].responsibilities).toEqual(["Sell", "Visit clinics"]);
    expect(s?.refurbished[0]).toMatchObject({ slug: "ultrasound-system-2019-1", price: 1250000, images: [IMG_A] });
    expect(s?.pages).toEqual({ home: null, careers: null, about: null, refurbished: null });
  });

  it("parses the refurbished branding and drops an invalid picture", () => {
    const s = parseSnapshot(snapshot({ pages: { refurbished: { logo: IMG_A, seal: "../evil.svg", name: " Acme Renew " } } }));
    expect(s?.pages.refurbished).toEqual({ logo: IMG_A, seal: null, name: "Acme Renew" });
  });

  it("reads branding published before the name existed", () => {
    const s = parseSnapshot(snapshot({ pages: { refurbished: { logo: null, seal: null } } }));
    expect(s?.pages.refurbished).toEqual({ logo: null, seal: null, name: null });
  });

  it("treats missing collections as empty", () => {
    const s = parseSnapshot({ version: "v1" });
    expect(s).toEqual({
      version: "v1",
      catalog: [],
      vacancies: [],
      refurbished: [],
      sold: [],
      pages: { home: null, careers: null, about: null, refurbished: null },
      site: null,
    });
  });

  it("drops invalid catalogue items and keeps valid ones", () => {
    const s = parseSnapshot(
      snapshot({
        catalog: [
          catalogItem({ id: 1 }),
          catalogItem({ id: 2, name: "" }),
          catalogItem({ id: 3, line: "CT" }),
          catalogItem({ id: 4, line: "DigitalRadiography", series: "v" }),
          catalogItem({ id: 5, line: "DigitalRadiography", series: "room" }),
          catalogItem({ id: 1, name: "duplicate id" }),
          "junk",
        ],
      }),
    );
    expect(s?.catalog.map((c) => c.id)).toEqual([1, 5]);
  });

  it("nulls unsafe catalogue images and links instead of dropping the item", () => {
    const s = parseSnapshot(
      snapshot({
        catalog: [
          catalogItem({ id: 1, image: "../etc/passwd", link: "javascript:alert(1)" }),
          catalogItem({ id: 2, image: null, link: "http://samsunghealthcare.com/x" }),
          catalogItem({ id: 3, image: null, link: "https://evil.example.com/x" }),
          catalogItem({ id: 4, image: null, link: "https://user@samsunghealthcare.com/x" }),
          catalogItem({ id: 5, image: null, link: "https://samsunghealthcare.com.evil.com/x" }),
          catalogItem({ id: 6, image: null, link: "https://www.samsunghealthcare.com/x" }),
        ],
      }),
    );
    expect(s?.catalog.map((c) => [c.image, c.link])).toEqual([
      [null, null],
      [null, null],
      [null, null],
      [null, null],
      [null, null],
      [null, "https://www.samsunghealthcare.com/x"],
    ]);
  });

  it("orders catalogue items by sortOrder", () => {
    const s = parseSnapshot(
      snapshot({ catalog: [catalogItem({ id: 1, sortOrder: 2 }), catalogItem({ id: 2, sortOrder: 0 })] }),
    );
    expect(s?.catalog.map((c) => c.id)).toEqual([2, 1]);
  });

  it("drops invalid vacancies and non-string responsibilities", () => {
    const s = parseSnapshot(
      snapshot({
        vacancies: [vacancy({ id: 1, responsibilities: ["ok", 3, ""] }), vacancy({ id: 2, title: 7 })],
      }),
    );
    expect(s?.vacancies).toHaveLength(1);
    expect(s?.vacancies[0].responsibilities).toEqual(["ok"]);
  });

  it("drops refurbished units with a bad slug, no valid image or a duplicate slug", () => {
    const s = parseSnapshot(
      snapshot({
        refurbished: [
          unit({ id: 1 }),
          unit({ id: 2, slug: "Bad Slug" }),
          unit({ id: 3, slug: "no-images", images: ["https://x/y.webp"] }),
          unit({ id: 4 }),
          unit({ id: 5, slug: "x-ray-5", line: "DigitalRadiography", images: [IMG_B, "bad", IMG_A] }),
        ],
      }),
    );
    expect(s?.refurbished.map((u) => u.id)).toEqual([1, 5]);
    expect(s?.refurbished[1].images).toEqual([IMG_B, IMG_A]);
  });

  it("normalises optional refurbished fields", () => {
    const s = parseSnapshot(
      snapshot({
        refurbished: [unit({ price: -5, coverage: { type: "Extended", months: 6 }, year: "2019", probeCount: 50, description: 5, alternativeIds: [1, 99, "1"] })],
      }),
    );
    expect(s?.refurbished[0]).toMatchObject({
      price: null,
      coverage: null,
      year: null,
      probeCount: null,
      description: null,
      alternativeIds: [1],
    });
  });

  it("keeps Warranty, AMC and CMC cover with a tenure of at least one month", () => {
    const cover = (coverage: unknown) =>
      parseSnapshot(snapshot({ refurbished: [unit({ coverage })] }))?.refurbished[0].coverage;
    expect(cover({ type: "AMC", months: 12 })).toEqual({ type: "AMC", months: 12 });
    expect(cover({ type: "CMC", months: 18 })).toEqual({ type: "CMC", months: 18 });
    expect(cover({ type: "Warranty", months: 0 })).toBeNull();
    expect(cover(null)).toBeNull();
  });

  it("parses home and careers pages, dropping invalid stats and gallery entries", () => {
    const s = parseSnapshot(
      snapshot({
        pages: {
          home: {
            headline: "Headline",
            description: "Desc",
            heroImage: IMG_A,
            stats: [{ value: "11+", label: "Years" }, { value: "", label: "x" }, ...Array(10).fill({ value: "1", label: "y" })],
            vision: "V",
            mission: "M",
            strength: "S",
            gallery: [{ image: IMG_B, caption: null }, { image: "nope.png", caption: "x" }],
          },
          careers: { headline: "Join", description: "Grow", heroImage: "bad" },
        },
      }),
    );
    expect(s?.pages.home?.stats).toHaveLength(6);
    expect(s?.pages.home?.stats[0]).toEqual({ value: "11+", label: "Years" });
    expect(s?.pages.home?.gallery).toEqual([{ image: IMG_B, caption: null }]);
    expect(s?.pages.careers).toEqual({ headline: "Join", description: "Grow", heroImage: null });
  });

  it("keeps recently sold units so shared links can say Sold", () => {
    const s = parseSnapshot(
      snapshot({
        sold: [
          { slug: "old-unit-2018-9", title: "Old Unit", line: "Ultrasound", image: IMG_B },
          { slug: "no-photo-10", title: "No Photo", line: "DigitalRadiography", image: "bad.png" },
          { slug: "Bad Slug", title: "x", line: "Ultrasound", image: null },
          { slug: "untitled-11", title: " ", line: "Ultrasound", image: null },
          { slug: "ultrasound-system-2019-1", title: "Relisted", line: "Ultrasound", image: null },
          { slug: "old-unit-2018-9", title: "Duplicate", line: "Ultrasound", image: null },
        ],
      }),
    );
    expect(s?.sold).toEqual([
      { slug: "old-unit-2018-9", title: "Old Unit", line: "Ultrasound", image: IMG_B },
      { slug: "no-photo-10", title: "No Photo", line: "DigitalRadiography", image: null },
    ]);
  });

  it("treats a snapshot without a sold list as no sold units", () => {
    expect(parseSnapshot(snapshot())?.sold).toEqual([]);
  });

  it("returns a null page when required page text is missing", () => {
    const s = parseSnapshot(snapshot({ pages: { home: { description: "no headline" }, careers: "x" } }));
    expect(s?.pages).toEqual({ home: null, careers: null, about: null, refurbished: null });
  });
});

describe("snapshotImageUrl", () => {
  it("joins the base URL and a valid image path", () => {
    expect(snapshotImageUrl("https://cdn.example.com/site/", IMG_A)).toBe(`https://cdn.example.com/site/${IMG_A}`);
    expect(snapshotImageUrl("http://localhost:5000/site", IMG_A)).toBe(`http://localhost:5000/site/${IMG_A}`);
    // Per-company site folder (sites/<SiteKey>) used by Servync's multi-company publishing.
    expect(snapshotImageUrl("https://cdn.example.com/sites/anms", IMG_A)).toBe(`https://cdn.example.com/sites/anms/${IMG_A}`);
  });

  it("never lets an image path climb out of the tenant folder", () => {
    const site = `https://cdn.example.com/sites/${TENANT_A}`;
    expect(snapshotImageUrl(site, `img/../../${TENANT_B}/img/${"a".repeat(64)}.webp`)).toBeNull();
    expect(snapshotImageUrl(site, `../${TENANT_B}/latest.json`)).toBeNull();
  });

  it("returns null for an invalid path or base", () => {
    expect(snapshotImageUrl("https://cdn.example.com", "img/../x.webp")).toBeNull();
    expect(snapshotImageUrl("https://cdn.example.com", null)).toBeNull();
    expect(snapshotImageUrl("", IMG_A)).toBeNull();
    expect(snapshotImageUrl(undefined, IMG_A)).toBeNull();
  });
});

const TENANT_A = "86f0b6da-a8ae-48b8-86b4-b31888584296";
const TENANT_B = "d065e24d-82da-45ec-8991-d05591a236a5";

describe("tenantSiteBaseUrl", () => {
  it("is the tenant's own folder in public storage", () => {
    expect(tenantSiteBaseUrl("http://localhost:5000/site", TENANT_A)).toBe(`http://localhost:5000/site/sites/${TENANT_A}`);
    expect(tenantSiteBaseUrl("https://acct.blob.core.windows.net/public/", ` ${TENANT_A.toUpperCase()} `)).toBe(
      `https://acct.blob.core.windows.net/public/sites/${TENANT_A}`, // trimmed + lowercased, as Servync writes it
    );
  });

  it("gives two tenants different folders", () => {
    expect(tenantSiteBaseUrl("https://cdn.example.com", TENANT_A)).not.toBe(tenantSiteBaseUrl("https://cdn.example.com", TENANT_B));
  });

  it.each([
    ["not a guid", "anms"],
    ["path traversal", `../${TENANT_B}`],
    ["two segments", `${TENANT_A}/../${TENANT_B}`],
    ["guid plus suffix", `${TENANT_A}x`],
    ["empty", ""],
    ["missing", undefined],
  ])("refuses a tenant id that is %s", (_, id) => {
    expect(tenantSiteBaseUrl("https://cdn.example.com", id)).toBeUndefined();
  });

  it.each([
    ["missing", undefined],
    ["not a url", "cdn.example.com"],
    ["javascript", "javascript:alert(1)"],
    ["with credentials", "https://user:pw@cdn.example.com"],
    ["with a query", "https://cdn.example.com/?sv=token"],
  ])("refuses a storage url that is %s", (_, url) => {
    expect(tenantSiteBaseUrl(url, TENANT_A)).toBeUndefined();
  });
});

describe("formatInr", () => {
  it("uses Indian digit grouping with a rupee sign", () => {
    expect(formatInr(1250000)).toBe("₹12,50,000");
    expect(formatInr(999)).toBe("₹999");
    expect(formatInr(10000000)).toBe("₹1,00,00,000");
  });

  it("rounds to whole rupees", () => {
    expect(formatInr(1500.6)).toBe("₹1,501");
  });
});
