"use client";

import { COMPANY_NAME } from "@/constants";
import { cn } from "@/lib/cn";

type Props = { title: string; slug: string; variant: "icon" | "whatsapp"; className?: string };

function share(title: string, slug: string, preferNative: boolean) {
  const url = `${window.location.origin}/refurbished/${slug}`;
  const text = `${title}: AN Sure verified refurbished, from ${COMPANY_NAME}`;
  // Phones get the system share sheet (WhatsApp, status, contacts...); elsewhere WhatsApp opens directly.
  if (preferNative && typeof navigator.share === "function" && window.matchMedia("(pointer: coarse)").matches) {
    navigator.share({ title, text, url }).catch(() => undefined);
    return;
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, "_blank", "noopener,noreferrer");
}

const WHATSAPP_PATH =
  "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.03c-.25.69-1.44 1.33-2 1.38-.51.05-.99.24-3.33-.69-2.81-1.11-4.6-3.98-4.74-4.17-.14-.18-1.12-1.49-1.12-2.85 0-1.35.71-2.02.96-2.29.25-.28.55-.35.73-.35l.53.01c.17.01.4-.06.62.48.25.6.85 2.06.92 2.21.07.15.12.32.02.51-.1.19-.15.31-.3.48l-.44.52c-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.65-.07.18-.2.75-.87.95-1.17.2-.3.39-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.71-.18 1.4Z";

/** Share a unit: "icon" on cards (system share sheet on phones), "whatsapp" on the unit page. */
export function ShareUnit({ title, slug, variant, className }: Props) {
  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={() => share(title, slug, true)}
        aria-label={`Share ${title}`}
        title="Share"
        className={cn(
          "inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-primary/30 text-primary transition-colors hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          className,
        )}
      >
        <span className="material-symbols-outlined text-xl" aria-hidden>
          share
        </span>
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={() => share(title, slug, false)}
      className={cn(
        "inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#25d366] px-4 py-2.5 text-sm font-bold text-[#073b1d] transition-colors hover:bg-[#1ebe5b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden fill="currentColor">
        <path d={WHATSAPP_PATH} />
      </svg>
      Share on WhatsApp
    </button>
  );
}
