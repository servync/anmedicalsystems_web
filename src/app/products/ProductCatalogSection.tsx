"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ProductCatalogCard } from "./ProductCatalogCard";
import type { CatalogCardItem } from "./product-catalog-data";

export type CatalogSeriesConfig<T extends string> = {
  id: T;
  tabLabel: string;
  items: CatalogCardItem[];
};

type ProductCatalogSectionProps<T extends string> = {
  title: string;
  subtitle: string;
  sectionClassName?: string;
  series: CatalogSeriesConfig<T>[];
  activeId: T;
  onSelect: (id: T) => void;
};

const SCROLL_END_EPS = 4;

export function ProductCatalogSection<T extends string>({
  title,
  subtitle,
  sectionClassName = "",
  series,
  activeId,
  onSelect,
}: ProductCatalogSectionProps<T>) {
  const active = series.find((s) => s.id === activeId) ?? series[0];
  const items = active?.items ?? [];
  const showNav = items.length > 3;

  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > SCROLL_END_EPS);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - SCROLL_END_EPS);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    updateScrollState();
  }, [active?.id, items.length, updateScrollState]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      ro.disconnect();
    };
  }, [updateScrollState, items.length, showNav]);

  const scrollByDirection = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const gap = 24;
    const step = first ? first.offsetWidth + gap : el.clientWidth * 0.85;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className={`py-16 ${sectionClassName}`.trim()}>
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-4xl font-extrabold text-primary font-headline tracking-tight mb-2">{title}</h2>
            <p className="text-on-surface-variant max-w-xl">{subtitle}</p>
          </div>
          <div className="inline-flex p-1.5 bg-surface-container rounded-xl self-start md:self-center">
            {series.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`px-6 py-2 rounded-lg text-sm transition-colors cursor-pointer ${activeId === s.id ? "bg-white text-primary shadow-sm font-bold" : "font-medium text-on-surface-variant hover:text-primary"}`}
                onClick={() => onSelect(s.id)}
              >
                {s.tabLabel}
              </button>
            ))}
          </div>
        </div>
        <div className="relative">
          {showNav && (
            <>
              <button
                type="button"
                aria-label="Scroll products left"
                disabled={!canScrollLeft}
                className="absolute left-0 top-1/2 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant/20 bg-white text-primary shadow-md transition-opacity disabled:pointer-events-none disabled:opacity-35 md:-translate-x-1 md:left-0 hover:bg-surface-container-high cursor-pointer"
                onClick={() => scrollByDirection(-1)}
              >
                <span className="material-symbols-outlined text-2xl leading-none">chevron_left</span>
              </button>
              <button
                type="button"
                aria-label="Scroll products right"
                disabled={!canScrollRight}
                className="absolute right-0 top-1/2 z-20 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant/20 bg-white text-primary shadow-md transition-opacity disabled:pointer-events-none disabled:opacity-35 md:translate-x-1 md:right-0 hover:bg-surface-container-high cursor-pointer"
                onClick={() => scrollByDirection(1)}
              >
                <span className="material-symbols-outlined text-2xl leading-none">chevron_right</span>
              </button>
            </>
          )}
          <div
            ref={scrollRef}
            className={`flex flex-nowrap gap-6 overflow-x-auto hide-scrollbar pb-6 snap-x snap-mandatory transition-opacity duration-300 ${showNav ? "px-12 md:px-14" : ""}`}
          >
            {items.map((item, idx) => (
              <ProductCatalogCard key={`${active?.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
