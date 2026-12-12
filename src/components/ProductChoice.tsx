"use client";

import Link from "next/link";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { contactQuoteUrl } from "@/lib/contactApply";

type Product = { name: string; desc: string | null; href: string | null };

/**
 * A new-product link that asks first: "Get a quote" (contact form with the product filled in) or "View product
 * page" (the manufacturer link, when there is one). Without JavaScript, or with a modifier key, the link just
 * opens its target.
 */
export function ProductChoice({ product, className, children }: { product: Product; className?: string; children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const quote = contactQuoteUrl(product.name, product.desc);

  const open = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <a
        href={product.href ?? quote}
        target={product.href ? "_blank" : undefined}
        rel={product.href ? "noopener noreferrer" : undefined}
        onClick={open}
        aria-haspopup="dialog"
        className={className}
      >
        {children}
      </a>
      <dialog
        ref={dialogRef}
        aria-label={product.name}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[min(24rem,calc(100vw-2rem))] rounded-2xl bg-white p-0 text-on-surface shadow-xl backdrop:bg-black/50"
      >
        <div className="p-5">
          <div className="mb-1 flex items-start justify-between gap-3">
            <h2 className="font-headline text-lg font-bold leading-snug text-primary break-words">{product.name}</h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="-m-2 inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden>
                close
              </span>
            </button>
          </div>
          {product.desc && <p className="mb-4 text-sm text-on-surface-variant line-clamp-3">{product.desc}</p>}
          <p className="mb-3 text-sm font-semibold text-on-surface">What would you like to do?</p>
          <div className="flex flex-col gap-2">
            <Link
              href={quote}
              onClick={close}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-bold text-on-primary transition-colors hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden>
                request_quote
              </span>
              Get a quote
            </Link>
            {product.href && (
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-primary/30 px-4 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                View product page
                <span className="material-symbols-outlined text-lg" aria-hidden>
                  arrow_outward
                </span>
              </a>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
