"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  refurbishedFacets,
  sortRefurbished,
  type Facet,
  type RefurbishedCardData,
  type RefurbishedSort,
} from "@/lib/site-content";

type FilterItem = Pick<RefurbishedCardData, "line" | "brand" | "priceValue"> & { key: string; card: ReactNode };

const SORTS: { id: RefurbishedSort; label: string }[] = [
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
];

function toggle(set: Set<string>, key: string): Set<string> {
  const next = new Set(set);
  if (!next.delete(key)) next.add(key);
  return next;
}

function FacetGroup({ title, facets, chosen, onToggle }: {
  title: string;
  facets: Facet[];
  chosen: Set<string>;
  onToggle: (key: string) => void;
}) {
  if (facets.length === 0) return null;
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-bold text-primary">{title}</legend>
      <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
        {facets.map((f) => (
          <label
            key={f.key}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg bg-white px-3 text-sm text-on-surface ring-1 ring-outline-variant/30 lg:min-h-9 lg:bg-transparent lg:px-0 lg:ring-0"
          >
            <input
              type="checkbox"
              checked={chosen.has(f.key)}
              onChange={() => onToggle(f.key)}
              className="h-4 w-4 accent-[#0b2545]"
            />
            {f.label}
            <span className="text-on-surface-variant">({f.count})</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Refurbished listing: category / brand filters with counts, sort, and the matching cards. */
export function RefurbishedFilter({ items }: { items: FilterItem[] }) {
  const [lines, setLines] = useState<Set<string>>(new Set());
  const [brands, setBrands] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<RefurbishedSort>("newest");

  const facets = useMemo(() => refurbishedFacets(items), [items]);
  const visible = sortRefurbished(
    items.filter((i) => (!lines.size || lines.has(i.line)) && (!brands.size || (i.brand !== null && brands.has(i.brand)))),
    sort,
  );
  const filtered = lines.size > 0 || brands.size > 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8">
      <aside className="min-w-0 space-y-5 rounded-xl bg-surface-container p-4 lg:self-start lg:bg-white lg:p-5 lg:shadow-sm" aria-label="Filter units">
        <p className="flex items-center gap-1.5 text-sm font-bold text-primary">
          <span className="material-symbols-outlined text-lg" aria-hidden>
            filter_list
          </span>
          Filter
        </p>
        <FacetGroup title="Category" facets={facets.lines} chosen={lines} onToggle={(k) => setLines((s) => toggle(s, k))} />
        <FacetGroup title="Brand" facets={facets.brands} chosen={brands} onToggle={(k) => setBrands((s) => toggle(s, k))} />
        {filtered && (
          <button
            type="button"
            onClick={() => {
              setLines(new Set());
              setBrands(new Set());
            }}
            className="min-h-11 cursor-pointer text-sm font-bold text-secondary hover:underline lg:min-h-0"
          >
            Clear filters
          </button>
        )}
      </aside>

      <div className="min-w-0">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-headline text-xl font-extrabold text-primary md:text-2xl" aria-live="polite">
            Available Refurbished Units ({visible.length})
          </h2>
          <label className="flex items-center gap-2 text-sm text-on-surface-variant">
            Sort by
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as RefurbishedSort)}
              className="min-h-11 cursor-pointer rounded-lg border border-outline-variant/40 bg-white px-3 text-sm font-semibold text-on-surface"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        {visible.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-3">
            {visible.map((i) => (
              <div key={i.key} className="min-w-0">
                {i.card}
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-white p-6 text-on-surface-variant">No units match these filters right now.</p>
        )}
      </div>
    </div>
  );
}
