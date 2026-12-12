import Image from "next/image";
import Link from "next/link";
import type { RefurbishedCardData } from "@/lib/site-content";
import { BrandTag } from "./RefurbishedBrand";
import { NewOptionsPopover } from "./NewOptionsPopover";
import { ShareUnit } from "./ShareUnit";

export function RefurbishedCard({ unit, brandName }: { unit: RefurbishedCardData; brandName: string | null }) {
  const href = `/refurbished/${unit.slug}`;
  return (
    <article className="flex h-full min-w-0 flex-col rounded-xl border border-outline-variant/10 bg-white p-3 shadow-sm transition-shadow hover:shadow-md md:rounded-2xl md:p-4">
      <div className="relative mb-3 aspect-[4/3] rounded-lg bg-[#f0f2f5] md:mb-4 md:rounded-xl">
        <Link href={href} tabIndex={-1} aria-hidden className="absolute inset-0 block overflow-hidden rounded-lg md:rounded-xl">
          {unit.imageUrl && (
            <Image
              src={unit.imageUrl}
              alt=""
              fill
              className="object-contain p-2 mix-blend-darken md:p-4"
              sizes="(max-width: 767px) 90vw, (max-width: 1279px) 45vw, 22vw"
            />
          )}
        </Link>
        <BrandTag name={brandName} className="absolute left-2 top-2" />
        {unit.alternatives.length > 0 && <NewOptionsPopover alternatives={unit.alternatives} />}
      </div>
      <h3 className="text-base font-bold leading-snug text-primary break-words md:text-lg">
        <Link href={href} className="hover:underline focus-visible:outline-2 focus-visible:outline-primary">
          {unit.title}
        </Link>
      </h3>
      <p className="mb-2 text-xs text-on-surface-variant md:text-sm">{unit.kind}</p>
      {unit.summary && <p className="text-xs text-on-surface-variant md:text-sm">{unit.summary}</p>}
      <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-on-surface md:text-sm">
        <span className="material-symbols-outlined text-base text-secondary" aria-hidden>
          verified_user
        </span>
        {unit.coverage}
      </p>
      <p className="mt-3 mb-3 font-headline text-base font-extrabold text-primary md:text-lg">{unit.price}</p>
      <div className="mt-auto flex gap-2">
        <Link
          href={`${href}#enquire`}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-on-primary transition-colors hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label={`Enquire about ${unit.title}`}
        >
          Enquire Now
        </Link>
        <ShareUnit title={unit.title} slug={unit.slug} brandName={brandName} variant="icon" />
      </div>
    </article>
  );
}
