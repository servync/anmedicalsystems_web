import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { SeriesFeatureCard } from '@/components/home/SeriesFeatureCard';
import { PageSection, SectionContainer, sectionY } from '@/components/layout/PageSection';
import { IconFeatureColumn } from '@/components/ui/IconFeatureColumn';
import { IconTextCard } from '@/components/ui/IconTextCard';
import { BrandLogo, brandText } from '@/components/refurbished/RefurbishedBrand';
import { RefurbishedCard } from '@/components/refurbished/RefurbishedCard';
import { cn } from '@/lib/cn';
import { DEFAULT_MISSION, DEFAULT_VISION, refurbishedCardData } from '@/lib/site-content';
import { siteDetailsFrom, type SiteDetails } from '@/lib/site-details';
import { getRefurbishedBrand, getSiteSnapshot, siteBaseUrl, siteImageUrl } from '@/lib/site-snapshot';
import { COMPANY_NAME } from '@/constants';

const Gallery = dynamic(() => import('@/components/Gallery/Gallery'), {
  loading: () => (
    <section className="py-20 min-h-[280px] bg-surface-container-low/40" aria-hidden />
  ),
});

/** Built-in company numbers, filled from Site details (a partner rank left empty drops its card). */
function defaultStats(facts: SiteDetails['facts']) {
  return [
    { value: facts.years, label: 'Years of Excellence' },
    { value: facts.installations, label: 'Healthcare Institutions' },
    { value: facts.team, label: 'Dedicated Professionals' },
    ...(facts.partnerRank ? [{ value: facts.partnerRank, label: 'Samsung Partner' }] : []),
  ];
}

const STATS_GRID_COLS: Record<number, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
  5: 'md:grid-cols-5',
  6: 'md:grid-cols-6',
};

const BUY_LINKS = [
  {
    href: '/products',
    icon: 'add_box',
    title: 'Buy New Equipment',
    text: 'Samsung ultrasound and digital radiography.',
  },
  {
    href: '/refurbished',
    icon: 'autorenew',
    title: 'Buy Refurbished Equipment',
    text: 'Verified refurbished systems, available now.',
  },
];

export default async function Home() {
  const snapshot = await getSiteSnapshot();
  const home = snapshot?.pages.home ?? null;
  const brand = await getRefurbishedBrand();
  const baseUrl = siteBaseUrl();
  const heroImage = siteImageUrl(home?.heroImage);
  const { facts } = siteDetailsFrom(snapshot);
  const stats = home?.stats.length ? home.stats : defaultStats(facts);
  const gallery = home?.gallery.flatMap((g, i) => {
    const src = siteImageUrl(g.image);
    return src ? [{ id: i, src, alt: g.caption ?? `${COMPANY_NAME} Gallery` }] : [];
  });
  const refurbished = snapshot
    ? snapshot.refurbished.slice(0, 3).map((u) => refurbishedCardData(snapshot, u, baseUrl))
    : [];

  return (
    <>
      <PageSection className="grad-l-to-r">
        <SectionContainer className="pt-10 pb-12 md:pt-16 md:pb-20">
          <div className="mb-10 grid items-center gap-8 md:mb-16 md:gap-12 md:grid-cols-2">
            <div className="z-10 min-w-0">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-4 py-2 font-label text-sm font-bold uppercase tracking-wider text-primary md:mb-6">
                {facts.since}
              </div>
              <h1 className="mb-5 font-headline text-3xl font-extrabold leading-[1.1] text-primary md:mb-6 md:text-5xl lg:text-6xl">
                {home?.headline ?? 'Trusted Samsung Medical Equipment Distribution Partner'}
              </h1>
              <p className="mb-6 max-w-xl text-base leading-relaxed text-on-surface-variant md:mb-8 md:text-lg">
                {home?.description ??
                  'We provide cutting-edge Samsung diagnostic solutions and premium medical equipment to healthcare institutions across India, ensuring precision and reliability in every clinical setting.'}
              </p>
              <div className="mb-8 flex flex-wrap gap-3 md:gap-4">
                <Link
                  href="/products"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 py-3 text-base font-bold text-on-primary transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  Explore Products
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 bg-white/50 px-6 py-3 text-base font-bold text-primary backdrop-blur-sm transition-all hover:-translate-y-1 hover:bg-white hover:shadow-md"
                >
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="relative flex aspect-video min-w-0 items-center justify-center md:aspect-square lg:aspect-[4/3]">
              <Image
                src={heroImage ?? '/images/hero-equipment.jpg'}
                alt={heroImage ? `Medical equipment from ${COMPANY_NAME}` : 'Samsung Mobile X-Ray Equipment'}
                fill
                className="object-contain mix-blend-multiply mix-blend-darken"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
                priority
                fetchPriority="high"
                style={{ mixBlendMode: 'multiply' }}
              />
            </div>
          </div>
          <div className="mb-8 grid gap-3 sm:grid-cols-2 md:mb-10 md:gap-4">
            {BUY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex min-h-11 items-center gap-4 rounded-xl border border-outline-variant/30 bg-white/80 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-on-primary">
                  <span className="material-symbols-outlined text-xl" aria-hidden>
                    {link.icon}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-primary">{link.title}</span>
                  <span className="block text-sm text-on-surface-variant">{link.text}</span>
                </span>
              </Link>
            ))}
          </div>
          <div
            className={cn(
              'grid grid-cols-2 gap-3 border-t border-primary/10 pt-6 text-center md:gap-8 md:pt-8',
              STATS_GRID_COLS[stats.length],
            )}
          >
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="font-headline mb-1 text-2xl font-extrabold text-primary md:text-3xl">{stat.value}</div>
                <div className="font-label text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </SectionContainer>
      </PageSection>

      <Gallery items={gallery?.length ? gallery : undefined} />

      <PageSection className={cn('border-b border-slate-50 bg-white', sectionY.compact)}>
        <SectionContainer>
          <div className="grid gap-4 md:grid-cols-3 md:gap-8">
            <IconTextCard
              icon={<span className="material-symbols-outlined text-2xl md:text-[28px]" data-icon="visibility">visibility</span>}
              title="Our Vision"
            >
              {home?.vision ?? DEFAULT_VISION}
            </IconTextCard>
            <IconTextCard
              icon={<span className="material-symbols-outlined text-2xl md:text-[28px]" data-icon="rocket_launch">rocket_launch</span>}
              title="Our Mission"
            >
              {home?.mission ?? DEFAULT_MISSION}
            </IconTextCard>
            <IconTextCard
              icon={<span className="material-symbols-outlined text-2xl md:text-[28px]" data-icon="fitness_center">fitness_center</span>}
              title="Our Strength"
            >
              {home?.strength ?? (
                <>
                  With a dedicated team of over {facts.team} professionals and a client base exceeding {facts.installations} institutions, {COMPANY_NAME} stands on the pillars of trust, service excellence, and consistent growth
                </>
              )}
            </IconTextCard>
          </div>
        </SectionContainer>
      </PageSection>

      <PageSection className={cn('grad-r-to-l', sectionY.spacious)}>
        <SectionContainer variant="wideInner">
          <div className="mb-12 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end md:gap-8">
            <div className="max-w-2xl min-w-0">
              <h2 className="mb-6 font-headline text-3xl font-bold text-primary md:mb-8 md:text-5xl lg:text-6xl">
                Premium Samsung Ultrasound &amp; Diagnostic Equipment
              </h2>
              <p className="text-base text-on-surface-variant md:text-xl">
                Discover the future of diagnostic imaging with Samsung&apos;s industry-leading ultrasound systems.
              </p>
            </div>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
              <Link
                href="/products"
                className="group flex min-h-11 cursor-pointer items-center gap-2 font-bold text-primary transition-opacity hover:opacity-80"
              >
                <span>View all products</span>
                <span
                  className="material-symbols-outlined transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  data-icon="arrow_outward"
                >
                  arrow_outward
                </span>
              </Link>
              <a
                href="https://samsunghealthcare.com/en"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-11 cursor-pointer items-center gap-2 font-bold text-on-surface-variant transition-colors hover:text-primary"
              >
                <span>Samsung Healthcare</span>
                <span className="material-symbols-outlined text-sm" data-icon="open_in_new">
                  open_in_new
                </span>
              </a>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3 md:gap-10">
            <SeriesFeatureCard
              href="/products?series=hs"
              imageSrc="/images/home-hs-series.jpg"
              imageAlt="Samsung HS Series premium ultrasound machine"
              title="HS Series"
              description="Uncompromising image quality and advanced tools for diverse clinical needs."
            />
            <SeriesFeatureCard
              href="/products?series=rs"
              imageSrc="/images/home-rs-series.jpg"
              imageAlt="Samsung RS Series high-end diagnostic ultrasound"
              title="RS Series"
              description="Elite diagnostic performance with sophisticated AI-driven analysis features."
            />
            <SeriesFeatureCard
              href="/products?series=v"
              imageSrc="/images/home-v-series.jpg"
              imageAlt="Samsung V Series compact ultrasound system"
              title="V Series"
              description="Reliable and efficient ultrasound solutions designed for clinical productivity."
            />
          </div>
        </SectionContainer>
      </PageSection>

      {refurbished.length > 0 && (
        <PageSection className={cn('grad-l-to-r', sectionY.default)}>
          <SectionContainer variant="wideInner">
            <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end md:gap-8">
              <div className="max-w-2xl min-w-0">
                <BrandLogo brand={brand} className="mb-4 h-12 md:h-14" />
                <h2 className="mb-4 font-headline text-3xl font-bold text-primary md:mb-6 md:text-5xl">
                  {brandText(brand.name, 'Refurbished Equipment')}
                </h2>
                <p className="text-base text-on-surface-variant md:text-xl">
                  Verified refurbished systems with warranty, AMC or CMC, available now.
                </p>
              </div>
              <Link
                href="/refurbished"
                className="group flex min-h-11 shrink-0 items-center gap-2 font-bold text-primary transition-opacity hover:opacity-80"
              >
                <span>View all refurbished</span>
                <span
                  className="material-symbols-outlined transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden
                >
                  arrow_outward
                </span>
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
              {refurbished.map((unit) => (
                <RefurbishedCard key={unit.slug} unit={unit} brandName={brand.name} />
              ))}
            </div>
          </SectionContainer>
        </PageSection>
      )}

      <PageSection className={cn('bg-white', sectionY.compact)}>
        <SectionContainer>
          <div className="mb-12 text-center md:mb-20">
            <h2 className="mb-6 font-headline text-3xl font-bold text-primary md:text-4xl">
              Complete Service Support For Your Equipment
            </h2>
            <div className="mx-auto h-1 w-16 rounded-full bg-primary/20" />
          </div>
          <div className="grid gap-8 text-center md:grid-cols-3 md:gap-16">
            <IconFeatureColumn
              icon={<span className="material-symbols-outlined text-3xl md:text-4xl" data-icon="build">build</span>}
              title="Installation & Setup"
            >
              Expert installation by certified engineers to ensure peak performance from day one.
            </IconFeatureColumn>
            <IconFeatureColumn
              icon={<span className="material-symbols-outlined text-3xl md:text-4xl" data-icon="history">history</span>}
              title="AMC & Maintenance"
            >
              Comprehensive annual maintenance contracts for preventive care and rapid repair.
            </IconFeatureColumn>
            <IconFeatureColumn
              icon={<span className="material-symbols-outlined text-3xl md:text-4xl" data-icon="school">school</span>}
              title="Training & Support"
            >
              Clinical application training to help your staff master the latest imaging technologies.
            </IconFeatureColumn>
          </div>
        </SectionContainer>
      </PageSection>

      <PageSection className={cn('grad-l-to-r', sectionY.spacious)}>
        <SectionContainer className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="min-w-0">
            <h2 className="mb-6 font-headline text-3xl font-extrabold text-primary md:mb-8 md:text-5xl">
              Ready to Upgrade Your Medical Equipment?
            </h2>
            <p className="mb-8 max-w-xl text-lg text-on-surface-variant md:mb-12 md:text-xl">
              Connect with our specialists today for a consultation and discover how we can enhance your clinical outcomes with premium healthcare technology.
            </p>
            <div className="mb-10 space-y-5 md:mb-12 md:space-y-6">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 md:h-8 md:w-8">
                  <span className="material-symbols-outlined text-lg text-primary" data-icon="check">
                    check
                  </span>
                </div>
                <span className="font-medium text-primary">Official Channel Partner of Samsung</span>
              </div>
              <div className="flex items-center gap-3 md:gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 md:h-8 md:w-8">
                  <span className="material-symbols-outlined text-lg text-primary" data-icon="check">
                    check
                  </span>
                </div>
                <span className="font-medium text-primary">{facts.years} Years of Industry Experience</span>
              </div>
              <div className="flex items-center gap-3 md:gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 md:h-8 md:w-8">
                  <span className="material-symbols-outlined text-lg text-primary" data-icon="check">
                    check
                  </span>
                </div>
                <span className="font-medium text-primary">Certified Technical Service Network</span>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-primary px-8 py-4 text-center text-lg font-bold text-on-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:w-auto md:px-10 md:py-5 md:text-xl"
            >
              Contact Us Today
            </Link>
          </div>
          <div className="group relative min-w-0">
            <div className="absolute inset-0 rounded-2xl bg-primary/5 blur-2xl transition-all group-hover:bg-primary/10 md:rounded-3xl" />
            <div className="relative aspect-video overflow-hidden rounded-2xl shadow-2xl md:rounded-3xl">
              <Image
                src="/images/home-probe.jpg"
                alt="Doctor hand using high-tech ultrasound probe"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </SectionContainer>
      </PageSection>
    </>
  );
}
