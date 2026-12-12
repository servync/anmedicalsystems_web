import Image from "next/image";
import Link from "next/link";
import { PageSection, SectionContainer, sectionY } from "@/components/layout/PageSection";
import { cn } from "@/lib/cn";
import { unitKind, type RefurbishedCardData } from "@/lib/site-content";
import type { SiteDetails } from "@/lib/site-details";
import type { SnapshotSoldUnit } from "@/lib/snapshot-schema";
import { BrandTag } from "./RefurbishedBrand";
import { RefurbishedCard } from "./RefurbishedCard";

/** What a shared link to a sold unit shows: the unit marked Sold, plus units available now. */
export function SoldUnit({ unit, imageUrl, similar, phone, brandName }: {
  unit: SnapshotSoldUnit;
  brandName: string | null;
  imageUrl: string | null;
  similar: RefurbishedCardData[];
  /** Main phone from Site details. */
  phone: SiteDetails["phones"][number];
}) {
  return (
    <>
      <PageSection className="bg-surface">
        <SectionContainer className="pt-6 pb-12 md:pt-10 md:pb-16">
          <Link
            href="/refurbished"
            className="mb-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-secondary hover:underline md:mb-6"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden>
              arrow_back
            </span>
            All Refurbished Equipment
          </Link>

          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center md:gap-10">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#f0f2f5] md:rounded-2xl">
              {imageUrl && (
                <Image
                  src={imageUrl}
                  alt=""
                  fill
                  className="object-contain p-4 opacity-60 grayscale mix-blend-darken md:p-8"
                  sizes="(max-width: 767px) 90vw, 45vw"
                />
              )}
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-lg border-4 border-[#b3261e] bg-white/90 px-6 py-2 font-headline text-3xl font-extrabold tracking-widest text-[#b3261e] md:text-5xl">
                SOLD
              </span>
            </div>

            <div className="min-w-0">
              <BrandTag name={brandName} suffix="Sold" />
              <h1 className="mt-3 mb-1 font-headline text-2xl font-extrabold leading-tight text-primary break-words md:text-4xl">
                {unit.title}
              </h1>
              <p className="mb-4 text-sm font-semibold text-on-surface">{unitKind(unit.line)}</p>
              <p className="mb-2 font-headline text-xl font-bold text-primary">This unit has been sold.</p>
              <p className="mb-6 text-on-surface-variant">
                We refurbish units regularly. Tell us what you need and we will let you know when a similar unit is
                ready.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 py-3 font-bold text-on-primary transition-colors hover:bg-primary-container"
                >
                  Ask for a Similar Unit
                </Link>
                <a
                  href={phone.href}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-primary/30 px-6 py-3 font-bold text-primary transition-colors hover:bg-surface-container-low"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden>
                    call
                  </span>
                  Call {phone.display}
                </a>
              </div>
            </div>
          </div>
        </SectionContainer>
      </PageSection>

      {similar.length > 0 && (
        <PageSection className={cn("bg-surface-container-low", sectionY.compact)}>
          <SectionContainer>
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-headline text-2xl font-extrabold text-primary md:text-3xl">Available Now</h2>
              <Link href="/refurbished" className="min-h-11 text-sm font-bold text-secondary hover:underline sm:min-h-0">
                See all refurbished units
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {similar.map((card) => (
                <RefurbishedCard key={card.slug} unit={card} brandName={brandName} />
              ))}
            </div>
          </SectionContainer>
        </PageSection>
      )}
    </>
  );
}
