"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { COMPANY_NAME } from "@/constants";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/refurbished", label: "Refurbished" },
  { href: "/services", label: "Services" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

/** `refurbishedLogo`: published refurbished brand logo URL, shown beside the company name on refurbished pages. */
export default function Header({ refurbishedLogo }: { refurbishedLogo: string | null }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isRefurbished = refurbishedLogo !== null && (pathname === "/refurbished" || pathname.startsWith("/refurbished/"));

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const isActive = (path: string) =>
    pathname === path || (path !== "/" && pathname.startsWith(`${path}/`))
      ? "text-primary font-bold underline underline-offset-8 decoration-2"
      : "text-on-surface-variant hover:text-primary";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-header border-b border-outline-variant/30">
      <div className="flex justify-between items-center max-w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-24 h-20 gap-3">
        <div className={isRefurbished ? "flex min-w-0 flex-1 items-center gap-3 lg:flex-none" : "min-w-0 flex-1 lg:flex-none"}>
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 min-w-0 transition-opacity hover:opacity-80"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src="/logo.png"
              alt=""
              width={200}
              height={50}
              className="h-8 sm:h-10 w-auto shrink-0 object-contain mix-blend-multiply"
              priority
              sizes="200px"
            />
            <span className="font-bold tracking-tighter text-primary truncate text-sm sm:text-base md:text-2xl">
              {COMPANY_NAME}
            </span>
          </Link>
          {isRefurbished && refurbishedLogo && (
            <Link
              href="/refurbished"
              className="hidden sm:flex lg:hidden xl:flex shrink-0 items-center border-l border-outline-variant/50 pl-3 transition-opacity hover:opacity-80"
            >
              <Image
                src={refurbishedLogo}
                alt="Refurbished"
                width={460}
                height={140}
                className="h-9 w-auto"
              />
            </Link>
          )}
        </div>

        <nav
          className="hidden lg:flex items-center gap-5 xl:gap-8 font-label text-sm font-medium"
          aria-label="Main"
        >
          {NAV_ITEMS.map(({ href, label }) => (
            <Link
              key={href}
              className={`${isActive(href)} transition-colors`}
              href={href}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/contact"
            className="hidden lg:inline-flex bg-primary text-on-primary px-6 py-2.5 rounded-lg font-label text-sm font-semibold hover:opacity-95 hover:shadow-md hover:-translate-y-0.5 transition-all shadow-sm"
          >
            Get a Quote
          </Link>
          <button
            type="button"
            className="lg:hidden flex h-11 w-11 items-center justify-center rounded-lg border border-outline-variant/50 text-on-surface hover:bg-surface-container transition-colors"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="material-symbols-outlined text-2xl leading-none">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <>
          <button
            type="button"
            className="fixed inset-0 top-20 z-40 bg-on-surface/25 lg:hidden"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id="mobile-nav"
            className="absolute left-0 right-0 top-full z-50 lg:hidden glass-header border-b border-outline-variant/30 shadow-lg"
            aria-label="Mobile"
          >
            <div className="flex flex-col px-4 py-3 font-label text-base font-medium max-h-[min(70vh,calc(100dvh-5rem))] overflow-y-auto">
              {NAV_ITEMS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`${isActive(href)} py-3 border-b border-outline-variant/20 last:border-b-0 transition-colors`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-3 mb-1 text-center bg-primary text-on-primary px-4 py-3 rounded-lg font-semibold hover:opacity-95 transition-opacity"
                onClick={() => setMenuOpen(false)}
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </>
      ) : null}
    </header>
  );
}
