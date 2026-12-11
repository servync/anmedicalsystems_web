import {
  digitalRadiographyCatalog,
  ultrasoundCatalog,
  type CatalogCardItem,
  type DigitalRadiographySeries,
  type UltrasoundSeries,
} from "@/app/products/product-catalog-data";
import { COMPANY_NAME } from "@/constants";
import type { CareerOpening } from "@/data/careersOpenings";
import {
  formatInr,
  snapshotImageUrl,
  type ProductLine,
  type SiteSnapshot,
  type SnapshotCatalogItem,
  type SnapshotRefurbished,
} from "./snapshot-schema";

/** Built-in Vision and Mission, shown on Home and About until Home is published with its own. */
export const DEFAULT_VISION = `To establish ${COMPANY_NAME} as a nationally recognized leader in healthcare technology, known for innovation, trust, and excellence in medical equipment solutions.`;
export const DEFAULT_MISSION =
  "To empower healthcare providers with cutting-edge diagnostic technology while maintaining the highest standards of service, integrity, and customer satisfaction.";

function toCard(item: SnapshotCatalogItem, baseUrl: string | undefined): CatalogCardItem {
  return {
    name: item.name,
    desc: item.description,
    img: snapshotImageUrl(baseUrl, item.image),
    href: item.link,
  };
}

/** Same tab ids, order and labels as the built-in catalogue; series with no published items are left out. */
function group<T extends { id: string; tabLabel: string }>(
  tabs: T[],
  items: SnapshotCatalogItem[],
  baseUrl: string | undefined,
): T[] {
  return tabs
    .map((tab) => ({
      ...tab,
      items: items.filter((i) => i.series === tab.id).map((i) => toCard(i, baseUrl)),
    }))
    .filter((tab) => tab.items.length > 0);
}

/** null when the snapshot has no catalogue, so the page keeps the built-in one. A line with nothing published keeps its built-in catalogue. */
export function catalogFromSnapshot(
  snapshot: SiteSnapshot,
  baseUrl: string | undefined,
): { ultrasound: UltrasoundSeries[]; digitalRadiography: DigitalRadiographySeries[] } | null {
  if (snapshot.catalog.length === 0) return null;
  const byLine = (line: SnapshotCatalogItem["line"]) => snapshot.catalog.filter((c) => c.line === line);
  const ultrasound = group(ultrasoundCatalog, byLine("Ultrasound"), baseUrl);
  const digitalRadiography = group(digitalRadiographyCatalog, byLine("DigitalRadiography"), baseUrl);
  return {
    ultrasound: ultrasound.length ? ultrasound : ultrasoundCatalog,
    digitalRadiography: digitalRadiography.length ? digitalRadiography : digitalRadiographyCatalog,
  };
}

export function careerOpeningsFromSnapshot(snapshot: SiteSnapshot): CareerOpening[] {
  return snapshot.vacancies.map((v) => ({
    id: `vacancy-${v.id}`,
    category: v.category,
    title: v.title,
    location: v.location,
    employmentType: v.employmentType,
    experience: v.experience,
    responsibilities: v.responsibilities,
  }));
}

/** Number of probes: the named list when there is one, else the count typed before probes were named. */
export function unitProbeCount(unit: Pick<SnapshotRefurbished, "probes" | "probeCount">): number | null {
  return unit.probes.length > 0 ? unit.probes.length : unit.probeCount;
}

/** "2019 · 2 probes · Convex and linear probes" */
export function unitSummary(unit: Pick<SnapshotRefurbished, "year" | "probes" | "probeCount" | "includedItems">): string {
  const count = unitProbeCount(unit);
  const probes = count ? `${count} ${count === 1 ? "probe" : "probes"}` : null;
  return [unit.year, probes, unit.includedItems].filter(Boolean).join(" · ");
}

/** "6-month warranty", "12-month AMC", "3-month CMC". */
export function coverageText(coverage: SnapshotRefurbished["coverage"]): string {
  if (!coverage) return "Warranty on request";
  return `${coverage.months}-month ${coverage.type === "Warranty" ? "warranty" : coverage.type}`;
}

const LINE_LABEL: Record<ProductLine, string> = { Ultrasound: "Ultrasound", DigitalRadiography: "X-Ray" };

/** Card subtitle: "Refurbished Ultrasound System". */
export function unitKind(line: ProductLine): string {
  return `Refurbished ${LINE_LABEL[line]} System`;
}

export function priceText(price: number | null): string {
  return price === null ? "Price on request" : formatInr(price);
}

export type RefurbishedCardData = {
  slug: string;
  title: string;
  line: ProductLine;
  kind: string;
  brand: string | null;
  summary: string;
  coverage: string;
  price: string;
  /** For sorting; null = price on request. */
  priceValue: number | null;
  imageUrl: string | null;
  alternatives: CatalogCardItem[];
};

export function refurbishedCardData(
  snapshot: SiteSnapshot,
  unit: SnapshotRefurbished,
  baseUrl: string | undefined,
): RefurbishedCardData {
  return {
    slug: unit.slug,
    title: unit.title,
    line: unit.line,
    kind: unitKind(unit.line),
    brand: unit.brand,
    summary: unitSummary(unit),
    coverage: coverageText(unit.coverage),
    price: priceText(unit.price),
    priceValue: unit.price,
    imageUrl: snapshotImageUrl(baseUrl, unit.images[0]),
    alternatives: refurbishedAlternatives(snapshot, unit, baseUrl),
  };
}

/** Available units to suggest instead of a sold one: same type first, newest first. */
export function similarRefurbished(
  snapshot: SiteSnapshot,
  line: ProductLine,
  baseUrl: string | undefined,
  limit = 3,
): RefurbishedCardData[] {
  const sameLineFirst = [
    ...snapshot.refurbished.filter((u) => u.line === line),
    ...snapshot.refurbished.filter((u) => u.line !== line),
  ];
  return sameLineFirst.slice(0, limit).map((u) => refurbishedCardData(snapshot, u, baseUrl));
}

export type Facet = { key: string; label: string; count: number };

/** Category and brand filter options with how many units each has. */
export function refurbishedFacets(
  units: Pick<RefurbishedCardData, "line" | "brand">[],
): { lines: Facet[]; brands: Facet[] } {
  const count = (keys: string[]) =>
    keys.reduce((m, k) => m.set(k, (m.get(k) ?? 0) + 1), new Map<string, number>());
  const lines = count(units.map((u) => u.line));
  const brands = count(units.map((u) => u.brand).filter((b): b is string => Boolean(b)));
  return {
    lines: (Object.keys(LINE_LABEL) as ProductLine[])
      .filter((l) => lines.has(l))
      .map((l) => ({ key: l, label: LINE_LABEL[l], count: lines.get(l)! })),
    brands: [...brands]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([b, n]) => ({ key: b, label: b, count: n })),
  };
}

export type RefurbishedSort = "newest" | "price-asc" | "price-desc";

/** Newest keeps the snapshot order (newest first); price sorts put "price on request" last. */
export function sortRefurbished<T extends Pick<RefurbishedCardData, "priceValue">>(units: T[], sort: RefurbishedSort): T[] {
  if (sort === "newest") return units;
  const dir = sort === "price-asc" ? 1 : -1;
  return [...units].sort((a, b) => {
    if (a.priceValue === null || b.priceValue === null) return (a.priceValue === null ? 1 : 0) - (b.priceValue === null ? 1 : 0);
    return (a.priceValue - b.priceValue) * dir;
  });
}

/** New-product alternatives chosen for a refurbished unit, in the order they were picked. */
export function refurbishedAlternatives(
  snapshot: SiteSnapshot,
  unit: SnapshotRefurbished,
  baseUrl: string | undefined,
): CatalogCardItem[] {
  const byId = new Map(snapshot.catalog.map((c) => [c.id, c]));
  return unit.alternativeIds.flatMap((id) => {
    const item = byId.get(id);
    return item ? [toCard(item, baseUrl)] : [];
  });
}
