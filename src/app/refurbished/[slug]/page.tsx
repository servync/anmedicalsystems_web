import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageSection, SectionContainer, sectionY } from "@/components/layout/PageSection";
import { BrandSeal, BrandTag, brandText } from "@/components/refurbished/RefurbishedBrand";
import { ShareUnit } from "@/components/refurbished/ShareUnit";
import { SoldUnit } from "@/components/refurbished/SoldUnit";
import { UnitEnquiryForm } from "@/components/refurbished/UnitEnquiryForm";
import { UnitGallery } from "@/components/refurbished/UnitGallery";
import { NewOptionsCard } from "@/components/refurbished/NewOptionsCard";
import { ProbesIncluded } from "@/components/refurbished/ProbesIncluded";
import { ProductCatalogCard } from "@/app/products/ProductCatalogCard";
import { COMPANY_NAME } from "@/constants";
import { cn } from "@/lib/cn";
import {
  coverageText,
  priceText,
  refurbishedAlternatives,
  similarRefurbished,
  unitKind,
  unitProbeCount,
  unitSummary,
} from "@/lib/site-content";
import { siteDetailsFrom } from "@/lib/site-details";
import { getRefurbishedBrand, getSiteSnapshot, siteBaseUrl, siteImageUrl } from "@/lib/site-snapshot";

const STRIP_ID = "prefer-new";

type Props = { params: Promise<{ slug: string }> };

async function findUnit(slug: string) {
  const snapshot = await getSiteSnapshot();
  const unit = snapshot?.refurbished.find((u) => u.slug === slug);
  return snapshot && unit ? { snapshot, unit } : null;
}

async function findSold(slug: string) {
  const snapshot = await getSiteSnapshot();
  const sold = snapshot?.sold.find((u) => u.slug === slug);
  return snapshot && sold ? { snapshot, sold } : null;
}

export async function generateStaticParams() {
  const snapshot = await getSiteSnapshot();
  return (snapshot?.refurbished ?? []).map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [found, { name }] = await Promise.all([findUnit(slug), getRefurbishedBrand()]);
  if (!found) {
    const gone = await findSold(slug);
    if (!gone) return { title: `Refurbished Equipment | ${COMPANY_NAME}`, robots: { index: false } };
    const title = `${gone.sold.title} (Sold) | ${COMPANY_NAME}`;
    const description = `This ${brandText(name, "refurbished", "refurbished")} unit has been sold. See units available now from ${COMPANY_NAME}.`;
    const image = siteImageUrl(gone.sold.image);
    return { title, description, robots: { index: false }, openGraph: { title, description, images: image ? [image] : undefined } };
  }
  const { unit } = found;
  const title = `${unit.title} (${brandText(name)}) | ${COMPANY_NAME}`;
  const description = [unitKind(unit.line), unitSummary(unit), coverageText(unit.coverage), priceText(unit.price)]
    .filter(Boolean)
    .join(" · ");
  const image = siteImageUrl(unit.images[0]);
  // Rich preview when the unit is shared on WhatsApp.
  return { title, description, openGraph: { title, description, images: image ? [image] : undefined } };
}

export default async function RefurbishedUnitPage({ params }: Props) {
  const { slug } = await params;
  const [found, brand] = await Promise.all([findUnit(slug), getRefurbishedBrand()]);
  if (!found) {
    const gone = await findSold(slug);
    if (!gone) notFound();
    return (
      <SoldUnit
        unit={gone.sold}
        imageUrl={siteImageUrl(gone.sold.image)}
        similar={similarRefurbished(gone.snapshot, gone.sold.line, siteBaseUrl())}
        phone={siteDetailsFrom(gone.snapshot).phones[0]}
        brandName={brand.name}
      />
    );
  }
  const { snapshot, unit } = found;
  const phone = siteDetailsFrom(snapshot).phones[0];

  const images = unit.images.map((p) => siteImageUrl(p)).filter((src): src is string => src !== null);
  const probes = unit.probes.map((p) => ({ name: p.name, src: siteImageUrl(p.image) }));
  const probeCount = unitProbeCount(unit);
  const alternatives = refurbishedAlternatives(snapshot, unit, siteBaseUrl());
  const newOptions = alternatives.map((a) => ({ name: a.name, description: a.desc || null, src: a.img, link: a.href }));
  const details = [
    ["Brand", unit.brand],
    ["Model", unit.model],
    ["Year", unit.year?.toString() ?? null],
    ["Probes", probeCount?.toString() ?? null],
    ["Warranty / AMC / CMC", unit.coverage && coverageText(unit.coverage)],
    ["Usage", unit.usage],
    ["Included", unit.includedItems],
    ["Refurbished By", unit.refurbishedBy],
  ].filter((row): row is [string, string] => Boolean(row[1]));
  const summary = unitSummary(unit);

  return (
    <>
      <PageSection className="bg-surface">
        <SectionContainer className="pt-6 pb-12 md:pt-10 md:pb-20">
          <Link
            href="/refurbished"
            className="mb-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-secondary hover:underline md:mb-6"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden>
              arrow_back
            </span>
            All Refurbished Equipment
          </Link>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-8">
            <div className="min-w-0 lg:col-start-1 lg:row-start-1">
              <UnitGallery
                images={images}
                title={unit.title}
                overlay={newOptions.length > 0 ? <NewOptionsCard options={newOptions} stripId={STRIP_ID} /> : undefined}
              />
              <ProbesIncluded probes={probes} />
            </div>

            <aside className="min-w-0 space-y-6 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <div className="rounded-xl border border-outline-variant/10 bg-white p-5 shadow-sm md:rounded-2xl md:p-6">
                <BrandTag name={brand.name} suffix="Available" />
                <h1 className="mt-3 mb-1 font-headline text-2xl font-extrabold leading-tight text-primary md:text-3xl">
                  {unit.title}
                </h1>
                <p className="text-sm font-semibold text-on-surface">{unitKind(unit.line)}</p>
                {summary && <p className="text-sm text-on-surface-variant">{summary}</p>}
                <p className="mt-4 font-headline text-2xl font-extrabold text-primary md:text-3xl">{priceText(unit.price)}</p>
                {unit.price !== null && (
                  <p className="mt-1 text-xs text-on-surface-variant">Plus applicable tax. Installation quoted separately.</p>
                )}
                <div className="mt-6">
                  <UnitEnquiryForm unitTitle={unit.title} unitSlug={unit.slug} />
                </div>
                <a
                  href={phone.href}
                  className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-primary/30 px-4 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden>
                    call
                  </span>
                  Call {phone.display}
                </a>
                <ShareUnit title={unit.title} slug={unit.slug} brandName={brand.name} variant="full" className="mt-3" />
              </div>

              <div className="rounded-xl bg-surface-container p-5 md:rounded-2xl md:p-6">
                <div className="mb-3 flex items-center gap-3">
                  <BrandSeal src={brand.seal} className="h-16 w-16 shrink-0" />
                  <h2 className="text-sm font-bold text-primary">Buying With Confidence: {brandText(brand.name, "Verified Refurbished", "Verified Refurbished")}</h2>
                </div>
                <ul className="space-y-3 text-sm text-on-surface-variant">
                  <li className="flex gap-2">
                    <span className="material-symbols-outlined text-lg text-primary" aria-hidden>
                      verified
                    </span>
                    <span>
                      <strong className="text-on-surface">Cover:</strong>{" "}
                      {unit.coverage
                        ? `${coverageText(unit.coverage)} from ${unit.refurbishedBy ?? COMPANY_NAME}.`
                        : "Ask our team about warranty, AMC or CMC for this unit."}
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="material-symbols-outlined text-lg text-primary" aria-hidden>
                      visibility
                    </span>
                    <span>
                      <strong className="text-on-surface">Inspection:</strong> Visit us or ask for a demonstration.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="material-symbols-outlined text-lg text-primary" aria-hidden>
                      build
                    </span>
                    <span>
                      <strong className="text-on-surface">Service:</strong> Installation and AMC available.
                    </span>
                  </li>
                </ul>
              </div>
            </aside>

            <div className="min-w-0 space-y-8 lg:col-start-1">
              {details.length > 0 && (
                <section>
                  <h2 className="mb-3 font-headline text-xl font-bold text-primary">Unit Details</h2>
                  <dl className="divide-y divide-outline-variant/20 rounded-xl border border-outline-variant/10 bg-white px-4 shadow-sm md:px-6">
                    {details.map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-4 py-3 text-sm">
                        <dt className="text-on-surface-variant">{label}</dt>
                        <dd className="text-right font-semibold text-on-surface break-words">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
              {unit.description && (
                <section>
                  <h2 className="mb-3 font-headline text-xl font-bold text-primary">About This Unit</h2>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-on-surface-variant md:text-base">
                    {unit.description}
                  </p>
                </section>
              )}
            </div>
          </div>
        </SectionContainer>
      </PageSection>

      {alternatives.length > 0 && (
        <PageSection className={cn("bg-surface-container-low", sectionY.compact)}>
          <SectionContainer>
            <div id={STRIP_ID} className="scroll-mt-24">
              <h2 className="mb-2 font-headline text-2xl font-extrabold tracking-tight text-primary md:text-4xl">
                Prefer It New?
              </h2>
              <p className="mb-8 text-sm text-on-surface-variant md:text-base">New alternatives chosen by our team for this unit.</p>
            </div>
            <div className="flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto pb-4 md:gap-6">
              {alternatives.map((item) => (
                <ProductCatalogCard key={item.name} item={item} />
              ))}
            </div>
          </SectionContainer>
        </PageSection>
      )}

      <div
        data-sticky-bar
        className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-outline-variant/30 bg-white/95 px-4 py-3 backdrop-blur md:hidden"
      >
        <a
          href={phone.href}
          aria-label={`Call ${phone.display}`}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-outline-variant/60 text-primary"
        >
          <span className="material-symbols-outlined" aria-hidden>
            call
          </span>
        </a>
        <a
          href="#enquire"
          className="flex h-12 flex-1 items-center justify-center rounded-lg bg-primary font-bold text-on-primary"
        >
          Enquire About This Unit
        </a>
      </div>
    </>
  );
}
