import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageSection, SectionContainer, sectionY } from "@/components/layout/PageSection";
import { BrandLogo, brandText } from "@/components/refurbished/RefurbishedBrand";
import { RefurbishedCard } from "@/components/refurbished/RefurbishedCard";
import { RefurbishedFilter } from "@/components/refurbished/RefurbishedFilter";
import { COMPANY_NAME } from "@/constants";
import { cn } from "@/lib/cn";
import { refurbishedCardData } from "@/lib/site-content";
import { siteDetailsFrom } from "@/lib/site-details";
import { getRefurbishedBrand, getSiteSnapshot, siteBaseUrl } from "@/lib/site-snapshot";

export async function generateMetadata(): Promise<Metadata> {
  const { name } = await getRefurbishedBrand();
  return {
    title: `${brandText(name, "Refurbished Medical Equipment")} | ${COMPANY_NAME}`,
    description: `Verified refurbished ultrasound and X-ray systems from ${COMPANY_NAME}, with warranty, AMC or CMC.`,
  };
}

export default async function RefurbishedPage() {
  const snapshot = await getSiteSnapshot();
  const baseUrl = siteBaseUrl();
  const units = snapshot ? snapshot.refurbished.map((u) => refurbishedCardData(snapshot, u, baseUrl)) : [];
  const phone = siteDetailsFrom(snapshot).phones[0];
  const brand = await getRefurbishedBrand();

  return (
    <>
      <PageSection className="relative overflow-hidden bg-[#0b2545]">
        <Image
          src="/images/home-probe.jpg"
          alt=""
          fill
          preload
          className="hidden object-cover object-right opacity-60 md:block"
          sizes="100vw"
        />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#0b2545] via-[#0b2545]/90 to-transparent md:block" aria-hidden />
        <SectionContainer className={cn("relative", sectionY.hero)}>
          <div className="min-w-0 max-w-2xl">
            {(brand.logo || brand.name) && (
              <span className="mb-6 inline-flex rounded-xl bg-white px-3 py-2 shadow-sm">
                <BrandLogo brand={brand} priority className="h-10 md:h-12" />
              </span>
            )}
            <h1 className="mb-4 font-headline text-3xl font-extrabold leading-[1.1] text-white md:text-5xl">
              Refurbished Medical Equipment
            </h1>
            <p className="mb-5 text-sm font-semibold text-[#7fe0d8] md:text-base">
              Professionally refurbished <span aria-hidden>|</span> Quality assured <span aria-hidden>|</span> Cost effective
            </p>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              Every {brandText(brand.name, "unit", "refurbished unit")} is checked and refurbished by {COMPANY_NAME}. Each listing shows the real unit and its
              warranty, AMC or CMC, and our specialists answer your enquiry directly.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#available"
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-secondary-container px-6 py-3 text-base font-bold text-on-secondary-container transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                View Available Units
              </a>
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/40 px-6 py-3 text-base font-bold text-white transition-all hover:-translate-y-1 hover:bg-white/10"
              >
                See New Equipment
              </Link>
            </div>
          </div>
        </SectionContainer>
      </PageSection>

      <PageSection className={cn("bg-surface-container-low", sectionY.default)}>
        <SectionContainer>
          <div id="available" className="scroll-mt-24" />
          {units.length > 0 ? (
            <RefurbishedFilter
              items={units.map((u) => ({
                key: u.slug,
                line: u.line,
                brand: u.brand,
                priceValue: u.priceValue,
                card: <RefurbishedCard unit={u} brandName={brand.name} />,
              }))}
            />
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 text-center shadow-sm md:p-12">
              <span className="material-symbols-outlined mb-4 text-4xl text-primary" aria-hidden>
                inventory_2
              </span>
              <h2 className="mb-3 font-headline text-2xl font-extrabold text-primary">No units available right now</h2>
              <p className="mb-6 text-on-surface-variant">
                Our refurbished stock changes often. Tell us what you are looking for and we will let you know when a
                suitable unit is ready.
              </p>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 py-3 font-bold text-on-primary transition-colors hover:bg-primary-container"
              >
                Contact Us
              </Link>
            </div>
          )}
        </SectionContainer>
      </PageSection>

      <PageSection className={cn("bg-primary", sectionY.compact)}>
        <SectionContainer>
          <h2 className="mb-4 font-headline text-2xl font-extrabold text-white md:text-4xl">Prefer new equipment?</h2>
          <p className="mb-8 max-w-2xl text-base text-primary-fixed md:text-lg">
            We are an Official Channel Partner of Samsung. Explore the latest ultrasound and digital radiography, or ask
            our specialists to compare options for you.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-secondary-container px-8 py-3 font-bold text-on-secondary-container transition-colors hover:bg-secondary-fixed"
            >
              Explore New Equipment
            </Link>
            <a
              href={phone.href}
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/40 px-8 py-3 font-bold text-white transition-colors hover:bg-white/10"
            >
              Call {phone.display}
            </a>
          </div>
        </SectionContainer>
      </PageSection>

      <PageSection className="bg-surface">
        <SectionContainer className="py-6">
          <p className="text-xs text-on-surface-variant">
            Refurbished items are not covered by a manufacturer warranty unless stated on the listing.
          </p>
        </SectionContainer>
      </PageSection>
    </>
  );
}
