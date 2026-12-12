"use client";

import { useEffect, useRef, useState } from "react";
import { COMPANY_NAME } from "@/constants";
import { cn } from "@/lib/cn";
import { brandText } from "./RefurbishedBrand";

type Props = { title: string; slug: string; brandName: string | null; variant: "icon" | "full"; className?: string };

const WHATSAPP_PATH =
  "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.03c-.25.69-1.44 1.33-2 1.38-.51.05-.99.24-3.33-.69-2.81-1.11-4.6-3.98-4.74-4.17-.14-.18-1.12-1.49-1.12-2.85 0-1.35.71-2.02.96-2.29.25-.28.55-.35.73-.35l.53.01c.17.01.4-.06.62.48.25.6.85 2.06.92 2.21.07.15.12.32.02.51-.1.19-.15.31-.3.48l-.44.52c-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.65-.07.18-.2.75-.87.95-1.17.2-.3.39-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.71-.18 1.4Z";

/** Copies `text`; falls back to a hidden textarea where the Clipboard API is missing (plain-http previews). */
async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    el.remove();
    return ok;
  }
}

const ITEM =
  "flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-md px-3 text-left text-sm font-semibold text-on-surface hover:bg-surface-container-low focus-visible:bg-surface-container-low focus-visible:outline-none";

/** Share button opening a small menu: WhatsApp (opens directly) or Copy link (copies on click). */
export function ShareUnit({ title, slug, brandName, variant, className }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const url = () => `${window.location.origin}/refurbished/${slug}`;

  const whatsapp = () => {
    const text = `${title}: ${brandText(brandName, "verified refurbished", "Verified refurbished")}, from ${COMPANY_NAME}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url()}`)}`, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  const copy = async () => {
    setOpen(false);
    if (await copyText(url())) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div ref={rootRef} className={cn("relative", variant === "full" && "w-full", className)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={variant === "icon" ? `Share ${title}` : undefined}
        title="Share"
        className={cn(
          "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 border border-primary/30 text-primary transition-colors hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
          variant === "icon" ? "min-w-11 shrink-0 rounded-lg" : "w-full rounded-md px-4 py-2.5 text-sm font-bold",
        )}
      >
        <span className="material-symbols-outlined text-xl" aria-hidden>
          {copied ? "check" : "share"}
        </span>
        {variant === "full" && (copied ? "Link copied" : "Share")}
      </button>
      {copied && variant === "icon" && (
        <span
          role="status"
          className="absolute bottom-full right-0 mb-2 whitespace-nowrap rounded-md bg-[#0b2545] px-2 py-1 text-xs font-semibold text-white"
        >
          Link copied
        </span>
      )}
      {open && (
        <div
          role="menu"
          aria-label="Share"
          className={cn(
            "absolute z-30 rounded-lg border border-outline-variant/30 bg-white p-1 shadow-lg",
            variant === "icon" ? "bottom-full right-0 mb-2 w-48" : "left-0 right-0 top-full mt-2",
          )}
        >
          <button type="button" role="menuitem" onClick={whatsapp} className={ITEM}>
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#25d366]" aria-hidden fill="currentColor">
              <path d={WHATSAPP_PATH} />
            </svg>
            WhatsApp
          </button>
          <button type="button" role="menuitem" onClick={() => void copy()} className={ITEM}>
            <span className="material-symbols-outlined text-xl text-primary" aria-hidden>
              link
            </span>
            Copy link
          </button>
        </div>
      )}
    </div>
  );
}
