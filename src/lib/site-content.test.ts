import { describe, expect, it } from "vitest";
import {
  careerOpeningsFromSnapshot,
  catalogFromSnapshot,
  priceText,
  coverageText,
  refurbishedAlternatives,
  refurbishedFacets,
  similarRefurbished,
  sortRefurbished,
  unitKind,
  unitSummary,
} from "./site-content";
import { parseSnapshot, type SiteSnapshot } from "./snapshot-schema";
import { digitalRadiographyCatalog } from "@/app/products/product-catalog-data";

const BASE = "https://cdn.example.com/site";
const IMG = `img/${"c".repeat(64)}.webp`;

const item = (id: number, line: string, series: string, sortOrder = 0, extra: Record<string, unknown> = {}) => ({
  id,
  name: `Item ${id}`,
  description: `Desc ${id}`,
  image: IMG,
  link: `https://samsunghealthcare.com/${id}`,
  line,
  series,
  sortOrder,
  ...extra,
});

function snap(raw: Record<string, unknown>): SiteSnapshot {
  const s = parseSnapshot({ version: "v1", ...raw });
  if (!s) throw new Error("fixture invalid");
  return s;
}

describe("catalogFromSnapshot", () => {
  it("returns null when the snapshot has no catalogue", () => {
    expect(catalogFromSnapshot(snap({}), BASE)).toBeNull();
  });

  it("groups by line and series in the fixed tab order with the existing tab labels, skipping empty series", () => {
    const result = catalogFromSnapshot(
      snap({
        catalog: [
          item(1, "Ultrasound", "hs", 1),
          item(2, "Ultrasound", "v"),
          item(3, "Ultrasound", "hs", 0),
          item(4, "DigitalRadiography", "mobile"),
        ],
      }),
      BASE,
    );
    expect(result?.ultrasound.map((s) => [s.id, s.tabLabel, s.items.map((i) => i.name)])).toEqual([
      ["v", "V Series", ["Item 2"]],
      ["hs", "HS Series", ["Item 3", "Item 1"]],
    ]);
    expect(result?.digitalRadiography.map((s) => [s.id, s.tabLabel])).toEqual([["mobile", "Mobile"]]);
  });

  it("maps items to card props with absolute image URLs and nullable link/image", () => {
    const result = catalogFromSnapshot(
      snap({ catalog: [item(1, "Ultrasound", "v"), item(2, "Ultrasound", "v", 1, { image: null, link: null })] }),
      BASE,
    );
    expect(result?.ultrasound[0].items).toEqual([
      { name: "Item 1", desc: "Desc 1", img: `/site-img/${IMG.slice("img/".length)}`, href: "https://samsunghealthcare.com/1" },
      { name: "Item 2", desc: "Desc 2", img: null, href: null },
    ]);
  });
});

describe("catalogFromSnapshot fallback", () => {
  it("keeps the built-in catalogue for a line with nothing published", () => {
    const result = catalogFromSnapshot(snap({ catalog: [item(1, "Ultrasound", "v")] }), BASE);
    expect(result?.ultrasound.map((s) => s.id)).toEqual(["v"]);
    expect(result?.digitalRadiography).toBe(digitalRadiographyCatalog);
  });
});

describe("careerOpeningsFromSnapshot", () => {
  it("maps vacancies to CareerOpening in sort order", () => {
    const s = snap({
      vacancies: [
        { id: 7, category: "Sales", title: "B", location: "L", employmentType: "Full-Time", experience: "E", responsibilities: ["r"], sortOrder: 2 },
        { id: 3, category: "Admin", title: "A", location: "L", employmentType: "Full-Time", experience: "E", responsibilities: [], sortOrder: 1 },
      ],
    });
    expect(careerOpeningsFromSnapshot(s)).toEqual([
      { id: "vacancy-3", category: "Admin", title: "A", location: "L", employmentType: "Full-Time", experience: "E", responsibilities: [] },
      { id: "vacancy-7", category: "Sales", title: "B", location: "L", employmentType: "Full-Time", experience: "E", responsibilities: ["r"] },
    ]);
  });
});

describe("refurbished display text", () => {
  it("summarises year, probes and included items", () => {
    expect(unitSummary({ year: 2019, probes: [], probeCount: 2, includedItems: "Convex and linear probes" })).toBe(
      "2019 · 2 probes · Convex and linear probes",
    );
    expect(unitSummary({ year: null, probes: [], probeCount: 1, includedItems: "Printer" })).toBe("1 probe · Printer");
    expect(unitSummary({ year: 2018, probes: [], probeCount: null, includedItems: null })).toBe("2018");
  });

  it("describes the warranty, AMC or CMC with its tenure", () => {
    expect(coverageText({ type: "Warranty", months: 6 })).toBe("6-month warranty");
    expect(coverageText({ type: "AMC", months: 12 })).toBe("12-month AMC");
    expect(coverageText({ type: "CMC", months: 3 })).toBe("3-month CMC");
    expect(coverageText(null)).toBe("Warranty on request");
  });

  it("names the kind of system", () => {
    expect(unitKind("Ultrasound")).toBe("Refurbished Ultrasound System");
    expect(unitKind("DigitalRadiography")).toBe("Refurbished X-Ray System");
  });

  it("shows the price or 'Price on request'", () => {
    expect(priceText(1250000)).toBe("₹12,50,000");
    expect(priceText(null)).toBe("Price on request");
  });
});

describe("refurbished list filters", () => {
  const units = [
    { line: "Ultrasound" as const, brand: "Samsung", priceValue: 500000 },
    { line: "DigitalRadiography" as const, brand: "Samsung", priceValue: null },
    { line: "Ultrasound" as const, brand: "GE", priceValue: 300000 },
  ];

  it("counts units per category and brand", () => {
    expect(refurbishedFacets(units)).toEqual({
      lines: [
        { key: "Ultrasound", label: "Ultrasound", count: 2 },
        { key: "DigitalRadiography", label: "X-Ray", count: 1 },
      ],
      brands: [
        { key: "GE", label: "GE", count: 1 },
        { key: "Samsung", label: "Samsung", count: 2 },
      ],
    });
  });

  it("sorts newest first by default, or by price with 'price on request' last", () => {
    expect(sortRefurbished(units, "newest")).toEqual(units);
    expect(sortRefurbished(units, "price-asc").map((u) => u.priceValue)).toEqual([300000, 500000, null]);
    expect(sortRefurbished(units, "price-desc").map((u) => u.priceValue)).toEqual([500000, 300000, null]);
  });
});

describe("refurbishedAlternatives", () => {
  it("returns the chosen catalogue items in the order the owner picked them", () => {
    const s = snap({
      catalog: [item(1, "Ultrasound", "v"), item(2, "Ultrasound", "hs"), item(3, "Ultrasound", "rs")],
      refurbished: [
        {
          id: 1, slug: "u-1", title: "Unit", line: "Ultrasound", images: [IMG], alternativeIds: [3, 1],
        },
      ],
    });
    expect(refurbishedAlternatives(s, s.refurbished[0], BASE).map((a) => a.name)).toEqual(["Item 3", "Item 1"]);
  });
});

describe("similarRefurbished", () => {
  const u = (id: number, line: string) => ({
    id, slug: `u-${id}`, title: `Unit ${id}`, line, images: [IMG], alternativeIds: [],
  });

  it("suggests available units of the same type first, then others, up to the limit", () => {
    const s = snap({
      refurbished: [u(1, "DigitalRadiography"), u(2, "Ultrasound"), u(3, "DigitalRadiography"), u(4, "Ultrasound"), u(5, "Ultrasound")],
    });
    expect(similarRefurbished(s, "Ultrasound", BASE).map((c) => c.slug)).toEqual(["u-2", "u-4", "u-5"]);
    expect(similarRefurbished(s, "DigitalRadiography", BASE, 4).map((c) => c.slug)).toEqual(["u-1", "u-3", "u-2", "u-4"]);
  });

  it("is empty when nothing is available", () => {
    expect(similarRefurbished(snap({}), "Ultrasound", BASE)).toEqual([]);
  });
});
