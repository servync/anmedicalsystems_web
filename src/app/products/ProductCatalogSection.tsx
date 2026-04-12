"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SectionContainer } from "@/components/layout/PageSection";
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
    const gapRaw = getComputedStyle(el).gap;
    const gap = parseFloat(gapRaw) || 16;
    const step = first ? first.offsetWidth + gap : el.clientWidth * 0.85;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className={`py-10 md:py-16 min-w-0 max-w-full overflow-x-clip ${sectionClassName}`.trim()}>
      <SectionContainer>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 md:gap-6 mb-8 md:mb-12">
          <div className="min-w-0">
            <h2 className="text-2xl md:text-4xl font-extrabold text-primary font-headline tracking-tight mb-2">{title}</h2>
            <p className="text-on-surface-variant max-w-xl text-sm md:text-base">{subtitle}</p>
          </div>
          <div className="inline-flex flex-wrap p-1.5 bg-surface-container rounded-xl self-stretch md:self-center w-full md:w-auto gap-1">
            {series.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`flex-1 min-w-0 md:flex-none md:min-w-0 px-3 py-2 md:px-6 md:py-2 rounded-lg text-xs md:text-sm transition-colors cursor-pointer ${activeId === s.id ? "bg-white text-primary shadow-sm font-bold" : "font-medium text-on-surface-variant hover:text-primary"}`}
                onClick={() => onSelect(s.id)}
              >
                {s.tabLabel}
              </button>
            ))}
          </div>
        </div>
        <div className="relative min-w-0 max-w-full">
          {showNav && (
            <>
              <button
                type="button"
                aria-label="Scroll products left"
                disabled={!canScrollLeft}
                className="hidden md:flex absolute left-0 top-1/2 z-20 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-outline-variant/20 bg-white text-primary shadow-md transition-opacity disabled:pointer-events-none disabled:opacity-35 md:-translate-x-1 md:left-0 hover:bg-surface-container-high cursor-pointer"
                onClick={() => scrollByDirection(-1)}
              >
                <span className="material-symbols-outlined text-2xl leading-none">chevron_left</span>
              </button>
              <button
                type="button"
                aria-label="Scroll products right"
                disabled={!canScrollRight}
                className="hidden md:flex absolute right-0 top-1/2 z-20 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-outline-variant/20 bg-white text-primary shadow-md transition-opacity disabled:pointer-events-none disabled:opacity-35 md:translate-x-1 md:right-0 hover:bg-surface-container-high cursor-pointer"
                onClick={() => scrollByDirection(1)}
              >
                <span className="material-symbols-outlined text-2xl leading-none">chevron_right</span>
              </button>
            </>
          )}
          <div
            ref={scrollRef}
            className={`flex flex-nowrap gap-3 md:gap-6 overflow-x-auto overflow-y-hidden hide-scrollbar pb-4 md:pb-6 snap-x snap-mandatory transition-opacity duration-300 min-w-0 touch-pan-x touch-pan-y ${showNav ? "md:px-14" : ""}`}
          >
            {items.map((item, idx) => (
              <ProductCatalogCard key={`${active?.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
