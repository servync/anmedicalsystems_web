import Image from "next/image";
import Link from "next/link";
import { careersOpenings } from "@/data/careersOpenings";
import { JobOpeningCard } from "@/components/careers/JobOpeningCard";
import { contactJobApplyUrl } from "@/lib/contactApply";

export default function Careers() {
  return (
    <>
      <section className="relative h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/careers_hero.jpg"
            alt="Professional Medical Office Workspace"
            fill
            className="object-cover grayscale-[10%]"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20 w-full">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold mb-6 tracking-widest uppercase">Join the Authority</span>
            <h1 className="text-5xl font-extrabold text-white mb-6 leading-tight tracking-tighter">Innovate the Future of <span className="text-secondary-fixed">Clinical Precision</span></h1>
            <p className="text-lg text-primary-fixed leading-relaxed mb-8">At <strong>A.N. Medical Systems</strong>, we provide a platform for individuals to grow, learn, and build long-term
careers. We value dedication, performance, and innovation, offering opportunities across sales,
service, and administrative roles.</p>
            <div>
              <Link
                className="bg-white text-primary px-8 py-4 rounded-md font-bold text-sm hover:bg-surface-container-low transition-all inline-flex items-center justify-center cursor-pointer no-underline"
                href="/careers#openings"
                scroll
              >
                Explore Roles
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface" id="openings">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Open Positions</h2>
            <p className="text-on-surface-variant max-w-2xl">
              Administration and sales roles supporting ultrasound and radiology equipment across Uttar Pradesh.
            </p>
          </div>
          <div className="space-y-4">
            {careersOpenings.map((job) => (
              <JobOpeningCard key={job.id} job={job} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-on-surface-variant mb-4">Interested in another role or a general application?</p>
            <a className="text-secondary font-bold hover:underline cursor-pointer" href={contactJobApplyUrl()}>
              General Application →
            </a>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary overflow-hidden relative">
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
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20 relative z-10">
          <div className="max-w-3xl relative z-20">
            <h2 className="text-5xl font-extrabold text-white mb-6 leading-tight">Ready to lead the clinical revolution?</h2>
            <p className="text-primary-fixed text-xl mb-10 opacity-90">Join A.N. Medical Systems and help us redefine reliability. Your expertise is the missing piece of the puzzle.</p>
            <div className="flex flex-wrap gap-4">
              <Link
                className="bg-secondary-container text-on-secondary-container px-10 py-4 rounded-md font-bold text-lg hover:bg-secondary-fixed transition-all cursor-pointer inline-flex items-center justify-center text-center no-underline min-h-[3.25rem]"
                href={contactJobApplyUrl()}
                scroll
              >
                Submit Resume
              </Link>
              <Link
                className="border border-white/40 text-white px-10 py-4 rounded-md font-bold text-lg hover:bg-white/10 transition-all cursor-pointer inline-flex items-center justify-center text-center no-underline min-h-[3.25rem]"
                href="/careers#openings"
                scroll
              >
                Explore Roles
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
