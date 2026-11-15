import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * AN Sure: the brand for A.N. Medical Systems' verified refurbished units. The artwork is published from
 * Servync (Website → Refurbished → AN Sure branding, see `anSureArt`); these built-in files are the fallback.
 */
export const BUILT_IN_ANSURE = { logo: "/images/ansure/ansure-logo.svg", seal: "/images/ansure/ansure-seal.svg" };

export function AnSureLogo({ src = BUILT_IN_ANSURE.logo, className, priority }: { src?: string; className?: string; priority?: boolean }) {
  return (
    <Image
      src={src}
      alt="AN Sure, verified refurbished"
      width={460}
      height={140}
      priority={priority}
      unoptimized
      className={cn("h-10 w-auto", className)}
    />
  );
}

export function AnSureSeal({ src = BUILT_IN_ANSURE.seal, className }: { src?: string; className?: string }) {
  return (
    <Image
      src={src}
      alt="AN Sure quality seal: verified refurbished"
      width={200}
      height={200}
      unoptimized
      className={cn("h-20 w-20 object-contain", className)}
    />
  );
}

/** Small navy tag on cards and the unit page. */
export function AnSureTag({ suffix, className }: { suffix?: string; className?: string }) {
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
      AN Sure{suffix && <span className="font-semibold normal-case tracking-normal text-white/80"> · {suffix}</span>}
    </span>
  );
}
