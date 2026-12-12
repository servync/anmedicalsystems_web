import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * The brand the refurbished range is sold under, published from Servync (Website → Refurbished → Refurbished
 * branding, see `getRefurbishedBrand`). Every part is optional: a missing picture is not shown, a missing name
 * falls back to plain "Refurbished" wording.
 */
export type RefurbishedBrand = { logo: string | null; seal: string | null; name: string | null };

/** "<name> Refurbished" (or "<name> <rest>"), or just the fallback when no name is set. */
export function brandText(name: string | null, rest = "Refurbished", fallback = rest) {
  return name ? `${name} ${rest}` : fallback;
}

/** Logo picture, else the name as text, else nothing. */
export function BrandLogo({ brand, className, priority }: { brand: RefurbishedBrand; className?: string; priority?: boolean }) {
  if (brand.logo) {
    return (
      <Image
        src={brand.logo}
        alt={brandText(brand.name, "refurbished", "Refurbished")}
        width={460}
        height={140}
        priority={priority}
        className={cn("h-10 w-auto", className)}
      />
    );
  }
  if (!brand.name) return null;
  return (
    <span className={cn("inline-flex items-center font-headline text-2xl font-extrabold text-primary md:text-3xl", className)}>
      {brand.name}
    </span>
  );
}

export function BrandSeal({ src, className }: { src: string | null; className?: string }) {
  if (!src) return null;
  return (
    <Image src={src} alt="Quality seal" width={200} height={200} className={cn("h-20 w-20 object-contain", className)} />
  );
}

/** Small navy tag on cards and the unit page: the brand name, or "Refurbished" when none is set. */
export function BrandTag({ name, suffix, className }: { name: string | null; suffix?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded bg-[#0b2545] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white",
        className,
      )}
    >
      <span className="material-symbols-outlined text-[13px] leading-none text-[#4fd1c5]" aria-hidden>
        verified_user
      </span>
      {name ?? "Refurbished"}
      {suffix && <span className="font-semibold normal-case tracking-normal text-white/80"> · {suffix}</span>}
    </span>
  );
}
