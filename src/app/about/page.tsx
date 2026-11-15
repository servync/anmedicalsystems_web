import Image from "next/image";
import Link from "next/link";
import { PageSection, SectionContainer, sectionY } from "@/components/layout/PageSection";
import { SocialIcon } from "@/components/SocialIcon";
import { IconTextCard } from "@/components/ui/IconTextCard";
import { cn } from "@/lib/cn";
import { COMPANY_NAME } from "@/constants";
import { DEFAULT_MISSION, DEFAULT_VISION } from "@/lib/site-content";
import { oneLine, siteDetailsFrom, type SiteDetails } from "@/lib/site-details";
import { getSiteSnapshot, siteImageUrl } from "@/lib/site-snapshot";

type Founder = { name: string; role: string | null; bio: string | null; image: string | null };
type Achievement = { title: string; text: string | null; image: string | null; cities?: string[] };

const DEFAULT_FOUNDERS: Founder[] = [
  {
    name: "Anoop Kumar Shukla",
    role: "Founder and CEO",
    bio: "Visionary leader with 15+ years in medical equipment distribution.",
    image: "/images/directors/founder.jpg",
  },
  {
    name: "Nitesh Sharan",
    role: "Co-founder and Director - Sales and services",
    bio: "Operations expert managing pan-India operations and client relations.",
    image: "/images/directors/co_founder.jpg",
  },
];

function defaultAchievements(details: SiteDetails): Achievement[] {
  const { facts } = details;
  return [
    { title: `${facts.installations} Installations Across India`, text: null, image: "/images/gallery/5_gallary.jpg" },
    {
      title: facts.partnerRank ? `${facts.partnerRank} Samsung Distribution Partner` : "Samsung Distribution Partner",
      text: "Serving the widest regional network.",
      image: "/images/gallery/2_gallary.jpg",
    },
    {
      title: `${facts.offices} Strategic Regional Offices`,
      text: null,
      image: "/images/about-offices.jpg",
      cities: details.offices.map((o) => o.city),
    },
    { title: `${facts.team} Member Expert Team`, text: null, image: "/images/gallery/6_gallary.jpg" },
  ];
}

const DEFAULT_PRESENCE_HEADLINE = "Serving Healthcare Across Uttar Pradesh";
const DEFAULT_PRESENCE_TEXT = "Strategic offices across major cities ensuring prompt service delivery and strong market coverage.";
const DEFAULT_CTA_HEADLINE = "Ready to elevate your facility?";
const DEFAULT_CTA_TEXT =
  "Connect with our clinical consultants to discuss how we can integrate world-class diagnostic tools into your workflow.";

/** Plain text: a blank line starts a new paragraph. */
function paragraphs(text: string): string[] {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

export default async function About() {
  const snapshot = await getSiteSnapshot();
  const about = snapshot?.pages.about ?? null;
  const home = snapshot?.pages.home ?? null;
  const details = siteDetailsFrom(snapshot);
  const { facts } = details;
  const [head, ...branches] = details.offices;

  const heroImage = siteImageUrl(about?.heroImage) ?? "/images/samsung_hero.jpg";
  const founders: Founder[] = about?.founders.length
    ? about.founders.map((f) => ({ ...f, image: siteImageUrl(f.image) }))
    : DEFAULT_FOUNDERS;
  const achievements: Achievement[] = about?.achievements.length
    ? about.achievements.map((a) => ({ ...a, image: siteImageUrl(a.image) }))
    : defaultAchievements(details);

  return (
    <>
      {/* Hero Section: Updated to match reference layout */}
      <section className="bg-surface py-10 md:py-20">
        <div className="max-w-[1440px] w-full mx-auto px-4 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold tracking-widest uppercase mb-3">AUTHORIZED SAMSUNG DISTRIBUTOR</span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-headline font-extrabold text-primary tracking-tight leading-tight break-words">
              {about?.headline ?? (
                <>
                  Leading Healthcare Technology <span className="hidden md:inline"><br /></span>Distribution Partner {facts.since}
                </>
              )}
            </h1>
            <div className="space-y-4 text-on-surface-variant text-base md:text-lg leading-relaxed max-w-xl mb-8">
              {about?.description ? (
                paragraphs(about.description).map((p, i) => (
                  <p key={i} className="whitespace-pre-line break-words">{p}</p>
                ))
              ) : (
                <>
                  <p><strong>{COMPANY_NAME}</strong> is the premier <strong>authorized distributor</strong> of Samsung Healthcare&apos;s ultrasound and diagnostic imaging systems across India. We specialize in bringing Samsung&apos;s world-class medical technology to healthcare providers.</p>
                  <p>With <strong>{facts.installations} successful installations</strong>, we&apos;ve built our reputation on reliable distribution, professional installation, and comprehensive after-sales support.</p>
                </>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-outline-variant/15 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">verified</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-0.5">{facts.installations}</div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold">Installations</div>
                </div>
              </div>
              <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-outline-variant/15 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">group</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-0.5">{facts.team}</div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold">Experts</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl relative border-8 border-white">
              <Image
                src={heroImage}
                alt="Samsung Medical Technology"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            {facts.partnerRank && (
              <div className="mt-4 md:mt-0 md:absolute md:-bottom-6 md:-right-6 bg-white p-4 md:p-6 rounded-xl shadow-xl border border-outline-variant/10 max-w-[200px] md:max-w-[200px] w-full sm:w-auto mx-auto md:mx-0">
                <div className="text-primary font-bold text-sm mb-1">{facts.partnerRank} Samsung Partner</div>
                <div className="text-[10px] text-on-surface-variant uppercase tracking-wider">India</div>
              </div>
            )}
          </div>
        </div>
      </section>

      <PageSection className={cn("bg-surface-container-lowest", sectionY.compact)}>
        <SectionContainer>
          <div className="mb-8 text-center md:mb-16">
            <h2 className="font-headline text-2xl font-bold text-primary md:text-3xl">Our Purpose</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
            <IconTextCard
              appearance="brandRow"
              icon={
                <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  visibility
                </span>
              }
              title="Our Vision"
            >
              {home?.vision ?? DEFAULT_VISION}
            </IconTextCard>
            <IconTextCard
              appearance="brandRow"
              icon={
                <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  rocket_launch
                </span>
              }
              title="Our Mission"
            >
              {home?.mission ?? DEFAULT_MISSION}
            </IconTextCard>
          </div>
        </SectionContainer>
      </PageSection>

      {/* Meet Our Founders */}
      <section className="py-14 md:py-24 bg-surface">
        <div className="max-w-[1440px] w-full mx-auto px-4 md:px-12 lg:px-20">
          <div className="text-center mb-10 md:mb-16">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-on-surface-variant block mb-2">LEADERSHIP</span>
            <h2 className="text-2xl md:text-4xl font-headline font-bold text-primary">Meet Our Founders</h2>
          </div>
          <div
            className={cn(
              "grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mx-auto",
              founders.length > 2 ? "lg:grid-cols-3 max-w-6xl" : "max-w-5xl",
            )}
          >
            {founders.map((f, i) => (
              <div
                key={`${f.name}-${i}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 hover:scale-[1.03] transition-all duration-500 hover:shadow-2xl group"
              >
                <div className="aspect-[4/5] bg-surface-container-high overflow-hidden relative flex items-center justify-center">
                  {f.image ? (
                    <Image
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      src={f.image}
                      alt={f.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                    />
                  ) : (
                    <span className="material-symbols-outlined text-6xl text-outline" aria-hidden>
                      person
                    </span>
                  )}
                </div>
                <div className="p-5 md:p-8">
                  <h4 className="text-2xl font-bold text-primary mb-1 break-words">{f.name}</h4>
                  {f.role && <p className="text-secondary font-semibold text-sm mb-4 uppercase tracking-wider break-words">{f.role}</p>}
                  {f.bio && <p className="text-on-surface-variant text-sm leading-relaxed mb-6 break-words">{f.bio}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Achievements */}
      <section className="py-14 md:py-24 bg-surface-container-low">
        <div className="max-w-[1440px] w-full mx-auto px-4 md:px-12 lg:px-20">
          <div className="text-center mb-10 md:mb-16">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-on-surface-variant block mb-2">MILESTONES</span>
            <h2 className="text-2xl md:text-3xl font-headline font-bold text-primary">Our Achievements</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {achievements.map((a, i) => (
              <div
                key={`${a.title}-${i}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 hover:scale-[1.05] transition-all duration-300 hover:shadow-lg"
              >
                <div
                  className={cn(
                    "aspect-video bg-surface-container-high relative",
                    (a.cities || !a.image) && "flex items-center justify-center bg-primary/5",
                  )}
                >
                  {a.image ? (
                    <Image
                      className={cn("object-cover", a.cities && "opacity-60")}
                      src={a.image}
                      alt={a.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 25vw"
                    />
                  ) : (
                    <span className="material-symbols-outlined text-5xl text-outline" aria-hidden>
                      workspace_premium
                    </span>
                  )}
                  {a.cities && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center p-4">
                      <div className="flex flex-wrap gap-2 justify-center">
                        {a.cities.map((city) => (
                          <span key={city} className="bg-primary text-white text-[8px] px-1.5 py-0.5 rounded-full font-bold">📍 {city}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-4 md:p-6">
                  <h5 className="text-primary font-bold text-base md:text-lg break-words">{a.title}</h5>
                  {a.text && <p className="text-on-surface-variant text-sm mt-2 break-words">{a.text}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Presence */}
      <section className="py-14 md:py-24 bg-white">
        <div className="max-w-[1440px] w-full mx-auto px-4 md:px-12 lg:px-20">
          <div className="text-center mb-10 md:mb-16">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-on-surface-variant block mb-2">OUR PRESENCE</span>
            <h2 className="text-2xl md:text-4xl font-headline font-bold text-primary mb-4 break-words">
              {about?.presenceHeadline ?? DEFAULT_PRESENCE_HEADLINE}
            </h2>
            <p className="text-on-surface-variant text-base max-w-2xl mx-auto leading-relaxed break-words">
              {about?.presenceDescription ?? DEFAULT_PRESENCE_TEXT}
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <article
              className={cn(
                "group rounded-2xl bg-primary text-white p-6 md:p-10 shadow-xl flex flex-col justify-between transition-all duration-300 ease-out hover:shadow-2xl hover:-translate-y-1 active:translate-y-0",
                branches.length > 0 ? "lg:col-span-5" : "lg:col-span-12",
              )}
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-8 transition-transform duration-300 group-hover:scale-105">
                  <span className="material-symbols-outlined text-white text-3xl">corporate_fare</span>
                </div>
                <h3 className="text-2xl font-bold mb-6">Headquarters</h3>
                <div className="flex gap-4 items-start">
                  <span className="material-symbols-outlined shrink-0 mt-1 text-2xl opacity-95">location_on</span>
                  <div className="min-w-0">
                    <div className="font-bold text-lg mb-1 break-words">{head.city} Office</div>
                    {head.address && (
                      <div className="text-primary-fixed text-sm md:text-base opacity-90 leading-relaxed break-words">
                        {oneLine(head.address)}
                      </div>
                    )}
                    {head.mapUrl && (
                      <a
                        href={head.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-white underline-offset-4 hover:underline"
                      >
                        Get Directions
                        <span className="material-symbols-outlined text-base" aria-hidden>arrow_forward</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <div className="mt-10 pt-8 border-t border-white/20 flex justify-between items-end">
                <span className="text-primary-fixed text-[10px] uppercase tracking-widest font-bold opacity-80">Established</span>
                <span className="text-4xl font-extrabold tabular-nums">{facts.foundedYear}</span>
              </div>
            </article>
            {branches.length > 0 && (
              <ul className="lg:col-span-7 list-none m-0 p-0 flex flex-col gap-3 md:gap-4 lg:h-full lg:min-h-0">
                {branches.map((o, i) => (
                  <li
                    key={`${o.city}-${i}`}
                    className="group rounded-2xl border border-outline-variant/15 bg-surface-container-lowest px-6 py-5 md:px-8 md:py-6 flex flex-1 min-h-[4.5rem] items-center gap-4 md:gap-5 transition-all duration-300 ease-out hover:border-primary/40 hover:bg-white hover:shadow-md hover:-translate-y-1 active:translate-y-0"
                  >
                    <span className="material-symbols-outlined text-secondary text-2xl shrink-0 transition-transform duration-300 group-hover:scale-110">location_on</span>
                    <div className="min-w-0 flex-1">
                      <h5 className="text-lg font-bold text-primary break-words">{o.city}</h5>
                      {o.region && <p className="text-xs text-on-surface-variant uppercase tracking-wider mt-1">{o.region}</p>}
                      {o.address && <p className="text-sm text-on-surface-variant mt-1 break-words">{oneLine(o.address)}</p>}
                    </div>
                    {o.mapUrl && (
                      <a
                        href={o.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Directions to the ${o.city} office`}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-primary hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary"
                      >
                        <span className="material-symbols-outlined" aria-hidden>directions</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 md:py-24 bg-background">
        <div className="max-w-3xl mx-auto text-center px-4 md:px-6">
          <h2 className="text-2xl md:text-4xl font-headline font-bold text-primary mb-6 break-words">
            {about?.ctaHeadline ?? DEFAULT_CTA_HEADLINE}
          </h2>
          <p className="text-on-surface-variant text-base md:text-lg mb-8 md:mb-10 break-words">
            {about?.ctaDescription ?? DEFAULT_CTA_TEXT}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-primary text-white px-8 md:px-10 py-4 rounded-md font-bold text-base hover:scale-[1.02] transition-all shadow-md cursor-pointer inline-flex items-center justify-center no-underline w-full sm:w-auto"
            >
              Consult an Expert
            </Link>
            <Link
              href="/products"
              className="bg-surface-container-high text-primary px-8 md:px-10 py-4 rounded-md font-bold text-base hover:bg-surface-container-highest transition-all cursor-pointer inline-flex items-center justify-center no-underline w-full sm:w-auto"
            >
              Download Catalog
            </Link>
          </div>
          {details.social.facebook && (
            <div className="mt-8 flex justify-center">
              <a
                href={details.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors font-bold"
              >
                <SocialIcon network="facebook" />
                Follow {COMPANY_NAME} on Facebook
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
