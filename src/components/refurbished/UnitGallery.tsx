"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

const THUMB_SIZES = "80px";

/**
 * Main photo + thumbnails for a refurbished unit. `overlay` renders inside the main photo frame
 * (the new-options card).
 */
export function UnitGallery({ images, title, overlay }: { images: string[]; title: string; overlay?: ReactNode }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];
  const alt = images.length > 1 ? `${title}, photo ${active + 1} of ${images.length}` : title;

  return (
    <div className="rounded-xl border border-outline-variant/10 bg-white p-3 shadow-sm md:rounded-2xl md:p-4">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#f0f2f5] md:rounded-xl">
        {/* Keyed by src: each photo gets a fresh image element and its own retry state. */}
        {current && <MainPhoto key={current} src={current} alt={alt} />}
        {overlay}
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Photos">
          {images.map((src, i) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                aria-current={i === active}
                className={`relative block h-14 w-16 overflow-hidden rounded-md bg-[#f0f2f5] border-2 transition-colors md:h-16 md:w-20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  i === active ? "border-primary" : "border-transparent hover:border-outline-variant"
                }`}
              >
                <Image src={src} alt="" fill sizes={THUMB_SIZES} className="object-contain mix-blend-darken p-1" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * attempt 0: full size. 1: one automatic retry. 2: the thumbnail-size picture (already loaded for the
 * thumbnail strip) with a Retry button. 3: that also failed; only the message and Retry show.
 */
function MainPhoto({ src, alt }: { src: string; alt: string }) {
  const [attempt, setAttempt] = useState(0);
  const [round, setRound] = useState(0);
  const failed = attempt >= 2;

  const retry = () => {
    setRound((r) => r + 1);
    setAttempt(0);
  };

  return (
    <>
      {failed ? (
        attempt === 2 && (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={THUMB_SIZES}
            onError={() => setAttempt(3)}
            className="object-contain p-2 mix-blend-darken md:p-6"
          />
        )
      ) : (
        <Image
          // A new key remounts the element, so the retry is a fresh request.
          key={`${round}-${attempt}`}
          src={src}
          alt={alt}
          fill
          loading="eager"
          fetchPriority="high"
          onError={() => setAttempt((a) => a + 1)}
          className="object-contain p-2 mix-blend-darken md:p-6"
          sizes="(max-width: 1023px) 100vw, 60vw"
        />
      )}
      {failed && (
        // Top left, clear of the new-options card (phone: bottom edge; desktop: top right) and its pill.
        <div className="absolute left-2 top-2 flex max-w-[calc(100%-3.5rem)] flex-wrap items-center gap-x-2 rounded-lg bg-white/95 py-1 pl-3 pr-1 text-xs text-on-surface-variant shadow-sm md:max-w-[calc(100%-18rem)]">
          <span role="status">
            {attempt === 2 ? "This photo is shown at low quality." : "This photo could not be loaded."}
          </span>
          <button
            type="button"
            onClick={retry}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-md px-3 font-bold text-primary hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-base" aria-hidden>
              refresh
            </span>
            Retry
          </button>
        </div>
      )}
    </>
  );
}
