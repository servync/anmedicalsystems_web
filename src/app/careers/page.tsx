import Image from "next/image";
import Link from "next/link";
import { SectionContainer } from "@/components/layout/PageSection";
import { careersOpenings } from "@/data/careersOpenings";
import { JobOpeningCard } from "@/components/careers/JobOpeningCard";
import { contactJobApplyUrl } from "@/lib/contactApply";
import { COMPANY_NAME } from "@/constants";
import { careerOpeningsFromSnapshot } from "@/lib/site-content";
import { getSiteSnapshot, siteImageUrl } from "@/lib/site-snapshot";

export default async function Careers() {
  const snapshot = await getSiteSnapshot();
  const page = snapshot?.pages.careers ?? null;
  const openings = snapshot ? careerOpeningsFromSnapshot(snapshot) : careersOpenings;
  const heroImage = siteImageUrl(page?.heroImage);

  return (
    <>
      <section className="relative min-h-[420px] md:h-[500px] md:min-h-0 py-14 md:py-0 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage ?? "/images/careers_hero.jpg"}
            alt="Professional Medical Office Workspace"
            fill
            className="object-cover grayscale-[10%]"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent"></div>
        </div>
        <SectionContainer className="relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold mb-4 md:mb-6 tracking-widest uppercase">Join the Authority</span>
            {page ? (
              <>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 md:mb-6 leading-tight tracking-tighter">{page.headline}</h1>
                <p className="text-base md:text-lg text-primary-fixed leading-relaxed mb-6 md:mb-8 whitespace-pre-line">{page.description}</p>
              </>
            ) : (
              <>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 md:mb-6 leading-tight tracking-tighter">Innovate the Future of <span className="text-secondary-fixed">Clinical Precision</span></h1>
                <p className="text-base md:text-lg text-primary-fixed leading-relaxed mb-6 md:mb-8">At <strong>{COMPANY_NAME}</strong>, we provide a platform for individuals to grow, learn, and build long-term
                  careers. We value dedication, performance, and innovation, offering opportunities across sales,
                  service, and administrative roles.</p>
              </>
            )}
            <div>
              <Link
                className="bg-white text-primary px-8 py-4 rounded-md font-bold text-sm hover:bg-surface-container-low transition-all inline-flex items-center justify-center cursor-pointer no-underline w-full sm:w-auto max-w-xs"
                href="/careers#openings"
                scroll
              >
                Explore Roles
              </Link>
            </div>
          </div>
        </SectionContainer>
      </section>

      <section className="py-14 md:py-24 bg-surface" id="openings">
        <SectionContainer>
          <div className="mb-8 md:mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-primary mb-3 md:mb-4">Open Positions</h2>
            <p className="text-on-surface-variant max-w-2xl">
              Administration and sales roles supporting ultrasound and radiology equipment across Uttar Pradesh.
            </p>
          </div>
          {openings.length > 0 ? (
            <div className="space-y-4">
              {openings.map((job) => (
                <JobOpeningCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <p className="bg-surface-container-lowest p-5 md:p-8 rounded-xl text-on-surface-variant">
              There are no open positions right now. You can still send us a general application.
            </p>
          )}
          <div className="mt-12 text-center">
            <p className="text-on-surface-variant mb-4">Interested in another role or a general application?</p>
            <a className="text-secondary font-bold hover:underline cursor-pointer" href={contactJobApplyUrl()}>
              General Application →
            </a>
          </div>
        </SectionContainer>
      </section>

      <section className="py-14 md:py-24 bg-primary overflow-hidden relative">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Image
            src="/images/careers-hero.jpg"
            alt=""
            fill
            className="object-cover"
            sizes="50vw"
            aria-hidden
          />
        </div>
        <SectionContainer className="relative z-10">
          <div className="max-w-3xl relative z-20">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 md:mb-6 leading-tight">Ready to lead the clinical revolution?</h2>
            <p className="text-primary-fixed text-base md:text-xl mb-8 md:mb-10 opacity-90">Join {COMPANY_NAME} and help us redefine reliability. Your expertise is the missing piece of the puzzle.</p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4">
              <Link
                className="bg-secondary-container text-on-secondary-container px-8 md:px-10 py-4 rounded-md font-bold text-base md:text-lg hover:bg-secondary-fixed transition-all cursor-pointer inline-flex items-center justify-center text-center no-underline min-h-[3.25rem] w-full sm:w-auto"
                href={contactJobApplyUrl()}
                scroll
              >
                Submit Resume
              </Link>
              <Link
                className="border border-white/40 text-white px-8 md:px-10 py-4 rounded-md font-bold text-base md:text-lg hover:bg-white/10 transition-all cursor-pointer inline-flex items-center justify-center text-center no-underline min-h-[3.25rem] w-full sm:w-auto"
                href="/careers#openings"
                scroll
              >
                Explore Roles
              </Link>
            </div>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
