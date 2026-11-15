"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type NewOption = { name: string; description: string | null; src: string | null; link: string | null };

const CLOSED_KEY = "anms:new-options-closed";
const DELAY_MS = 3000;
const DESKTOP_ROWS = 2;

/* Closed flag for this browser tab, shared by every unit page. Memory backs it up when storage is blocked. */
let closedInMemory = false;
const listeners = new Set<() => void>();

function readClosed(): boolean {
  if (closedInMemory) return true;
  try {
    return window.sessionStorage.getItem(CLOSED_KEY) === "1";
  } catch {
    return false;
  }
}

function markClosed() {
  closedInMemory = true;
  try {
    window.sessionStorage.setItem(CLOSED_KEY, "1");
  } catch {
    // Storage blocked: the in-memory flag keeps it closed until the page is reloaded.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * New Samsung alternatives over the unit's main photo. Appears once, 3 s after load while the tab is
 * visible; closing it leaves a small pill that links to the "Prefer It New?" strip. Not a dialog: it takes
 * no focus, has no backdrop, and Escape closes it only when focus is inside it.
 */
export function NewOptionsCard({ options, stripId }: { options: NewOption[]; stripId: string }) {
  // Server snapshot false: the first client render matches the server HTML, then reads the real flag.
  const closed = useSyncExternalStore(subscribe, readClosed, () => false);
  const [status, setStatus] = useState<"waiting" | "open" | "skipped">("waiting");
  const cardRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLAnchorElement>(null);
  const focusPill = useRef(false);

  useEffect(() => {
    if (closed) return;
    let timer: number | undefined;
    const start = () => {
      if (timer !== undefined || document.visibilityState !== "visible") return;
      timer = window.setTimeout(() => {
        // A visitor already typing an enquiry gets only the pill.
        setStatus(document.activeElement?.closest("#enquire") ? "skipped" : "open");
      }, DELAY_MS);
    };
    start();
    document.addEventListener("visibilitychange", start);
    return () => {
      document.removeEventListener("visibilitychange", start);
      window.clearTimeout(timer);
    };
  }, [closed]);

  useEffect(() => {
    if (closed && focusPill.current) {
      focusPill.current = false;
      pillRef.current?.focus();
    }
  }, [closed]);

  if (options.length === 0) return null;

  const close = () => {
    focusPill.current = Boolean(cardRef.current?.contains(document.activeElement));
    markClosed();
  };

  const count = options.length === 1 ? "1 new option" : `${options.length} new options`;

  if (closed || status === "skipped") {
    return (
      // 44 px hit area around a smaller pill.
      <a ref={pillRef} href={`#${stripId}`} className="group absolute right-0 top-0 z-10 p-1.5 focus-visible:outline-none">
        <span className="inline-flex h-8 items-center gap-1 rounded-full border border-outline-variant/40 bg-white/95 px-3 text-xs font-semibold text-on-surface-variant shadow-sm transition-colors group-hover:text-primary group-focus-visible:outline-2 group-focus-visible:outline-primary">
          <span className="material-symbols-outlined text-base leading-none" aria-hidden>
            add_circle
          </span>
          {count}
        </span>
      </a>
    );
  }

  if (status !== "open") return null;

  const closeButton = (
    <button
      type="button"
      onClick={close}
      aria-label="Close new options"
      className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary"
    >
      <span className="material-symbols-outlined text-xl leading-none" aria-hidden>
        close
      </span>
    </button>
  );

  const [first] = options;
  const phoneSummary = options.length === 1 ? first.name : `${first.name} and ${options.length - 1} more`;

  return (
    <aside
      ref={cardRef}
      aria-label="Also available new"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      className="animate-slide-in-right absolute inset-x-2 bottom-2 z-10 rounded-xl border border-outline-variant/30 border-l-2 border-l-secondary bg-white shadow-lg md:inset-x-auto md:bottom-auto md:right-3 md:top-3 md:w-64"
    >
      {/* Phone: one row on the bottom edge of the photo. */}
      <div className="flex h-16 items-center md:hidden">
        <a
          href={`#${stripId}`}
          className="flex min-w-0 flex-1 items-center gap-2 self-stretch rounded-l-xl pl-2 focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Thumb src={first.src} />
          <span className="min-w-0">
            <span className="block text-xs font-bold text-primary">Also available new</span>
            <span className="block truncate text-[11px] text-on-surface-variant">{phoneSummary}</span>
          </span>
        </a>
        {closeButton}
      </div>

      {/* Desktop: up to two products, then "See all". */}
      <div className="hidden p-2 pl-3 md:block">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-primary">Also available new</p>
          {closeButton}
        </div>
        <ul className="space-y-1">
          {options.slice(0, DESKTOP_ROWS).map((o, i) => {
            const body = (
              <>
                <Thumb src={o.src} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-bold text-primary">{o.name}</span>
                  {o.description && (
                    <span className="block truncate text-[11px] text-on-surface-variant">{o.description}</span>
                  )}
                </span>
                {o.link && (
                  <span className="material-symbols-outlined text-base text-primary" aria-hidden>
                    arrow_outward
                  </span>
                )}
              </>
            );
            return (
              <li key={`${o.name}-${i}`}>
                {o.link ? (
                  <a
                    href={o.link}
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
        {options.length > DESKTOP_ROWS && (
          <a
            href={`#${stripId}`}
            className="mt-1 flex min-h-9 items-center rounded-lg px-1 text-xs font-bold text-secondary hover:underline focus-visible:outline-2 focus-visible:outline-primary"
          >
            See all {options.length} new options
          </a>
        )}
      </div>
    </aside>
  );
}

function Thumb({ src }: { src: string | null }) {
  return (
    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#f0f2f5]">
      {src ? (
        <Image src={src} alt="" fill sizes="40px" className="object-contain mix-blend-darken p-0.5" />
      ) : (
        <span className="material-symbols-outlined text-xl text-outline" aria-hidden>
          medical_services
        </span>
      )}
    </span>
  );
}
