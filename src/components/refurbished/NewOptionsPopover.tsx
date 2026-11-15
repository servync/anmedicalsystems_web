"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { CatalogCardItem } from "@/app/products/product-catalog-data";

/** Small "New option(s)" tag on a refurbished card; click/tap opens a compact panel inside the card. */
export function NewOptionsPopover({ alternatives }: { alternatives: CatalogCardItem[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const label = alternatives.length === 1 ? "New option" : `${alternatives.length} new options`;

  return (
    <div ref={rootRef}>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="absolute right-2 top-2 z-10 inline-flex items-center gap-1 rounded-full border border-outline-variant/40 bg-white/95 px-2 py-1 text-[10px] font-semibold text-on-surface-variant shadow-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
      >
        <span className="material-symbols-outlined text-sm leading-none" aria-hidden>
          add_circle
        </span>
        {label}
      </button>
      {open && (
        <div
          id={panelId}
          role="region"
          aria-label="Also available new"
          className="absolute inset-x-2 top-2 z-20 rounded-xl border border-outline-variant/30 bg-white p-3 shadow-lg"
        >
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-bold text-primary">Also available new</p>
            <button
              type="button"
              aria-label="Close new options"
              onClick={() => {
                setOpen(false);
                toggleRef.current?.focus();
              }}
              className="flex h-7 w-7 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-base leading-none" aria-hidden>
                close
              </span>
            </button>
          </div>
          <ul className="space-y-2">
            {alternatives.map((alt) => {
              const body = (
                <>
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-[#f0f2f5]">
                    {alt.img && (
                      <Image src={alt.img} alt="" fill sizes="40px" className="object-contain mix-blend-darken p-0.5" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-bold text-primary">{alt.name}</span>
                    <span className="block text-[11px] leading-snug text-on-surface-variant line-clamp-2">{alt.desc}</span>
                  </span>
                  {alt.href && (
                    <span className="material-symbols-outlined text-base text-primary" aria-hidden>
                      arrow_outward
                    </span>
                  )}
                </>
              );
              return (
                <li key={alt.name}>
                  {alt.href ? (
                    <a
                      href={alt.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg p-1 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-2 p-1">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
