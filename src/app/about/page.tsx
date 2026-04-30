"use client";

import Image from "next/image";
import Link from "next/link";
import { PageSection, SectionContainer, sectionY } from "@/components/layout/PageSection";
import { IconTextCard } from "@/components/ui/IconTextCard";
import { cn } from "@/lib/cn";
import { COMPANY_NAME } from "@/constants";

export default function About() {
  return (
    <>
      {/* Hero Section: Updated to match reference layout */}
      <section className="bg-surface py-10 md:py-20">
        <div className="max-w-[1440px] w-full mx-auto px-4 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold tracking-widest uppercase mb-3">AUTHORIZED SAMSUNG DISTRIBUTOR</span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-headline font-extrabold text-primary tracking-tight leading-tight">
              Leading Healthcare Technology <span className="hidden md:inline"><br /></span>Distribution Partner Since 2015
            </h1>
            <div className="space-y-4 text-on-surface-variant text-base md:text-lg leading-relaxed max-w-xl mb-8">
              <p><strong>{COMPANY_NAME}</strong> is the premier <strong>authorized distributor</strong> of Samsung Healthcare&apos;s ultrasound and diagnostic imaging systems across India. We specialize in bringing Samsung&apos;s world-class medical technology to healthcare providers.</p>
              <p>With <strong>800+ successful installations</strong>, we&apos;ve built our reputation on reliable distribution, professional installation, and comprehensive after-sales support.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-outline-variant/15 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">verified</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-0.5">800+</div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold">Installations</div>
                </div>
              </div>
              <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-outline-variant/15 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">group</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary mb-0.5">35+</div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-wider font-semibold">Experts</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl relative border-8 border-white">
              <Image
                src="/images/samsung_hero.jpg"
                alt="Samsung Medical Technology"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            <div className="mt-4 md:mt-0 md:absolute md:-bottom-6 md:-right-6 bg-white p-4 md:p-6 rounded-xl shadow-xl border border-outline-variant/10 max-w-[200px] md:max-w-[200px] w-full sm:w-auto mx-auto md:mx-0">
              <div className="text-primary font-bold text-sm mb-1">#1 Samsung Partner</div>
              <div className="text-[10px] text-on-surface-variant uppercase tracking-wider">India</div>
            </div>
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
              To establish AN Medical Systems as a nationally recognized leader in healthcare technology, known for innovation, trust, and excellence in medical equipment solutions.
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
              To empower healthcare providers with cutting-edge diagnostic technology while maintaining the highest standards of service, integrity, and customer satisfaction.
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
            {/* Founder 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 hover:scale-[1.03] transition-all duration-500 hover:shadow-2xl group">
              <div className="aspect-[4/5] bg-surface-container-high overflow-hidden relative">
                <Image
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  src="/images/directors/founder.jpg"
                  alt="Anoop Kumar Shukla"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
              <div className="p-5 md:p-8">
                <h4 className="text-2xl font-bold text-primary mb-1">Anoop Kumar Shukla</h4>
                <p className="text-secondary font-semibold text-sm mb-4 uppercase tracking-wider">Founder and CEO</p>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Visionary leader with 15+ years in medical equipment distribution.</p>
              </div>
            </div>
            {/* Founder 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 hover:scale-[1.03] transition-all duration-500 hover:shadow-2xl group">
              <div className="aspect-[4/5] bg-surface-container-high overflow-hidden relative">
                <Image
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  src="/images/directors/co_founder.jpg"
                  alt="Nitesh Sharan"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
              <div className="p-5 md:p-8">
                <h4 className="text-2xl font-bold text-primary mb-1">Nitesh Sharan</h4>
                <p className="text-secondary font-semibold text-sm mb-4 uppercase tracking-wider">Co-founder and Director - Sales and services</p>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Operations expert managing pan-India operations and client relations.</p>
              </div>
            </div>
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
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 hover:scale-[1.05] transition-all duration-300 hover:shadow-lg">
              <div className="aspect-video bg-surface-container-high relative">
                <Image
                  className="object-cover"
                  src="/images/gallery/5_gallary.jpg"
                  alt="800+ Installations"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
              </div>
              <div className="p-4 md:p-6">
                <h5 className="text-primary font-bold text-base md:text-lg">800+ Installations Across India</h5>
              </div>
            </div>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 hover:scale-[1.05] transition-all duration-300 hover:shadow-lg">
              <div className="aspect-video bg-surface-container-high relative">
                <Image
                  className="object-cover"
                  src="/images/gallery/2_gallary.jpg"
                  alt="Samsung Distribution Partner"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
              </div>
              <div className="p-4 md:p-6">
                <h5 className="text-primary font-bold text-base md:text-lg">#1 Samsung Distribution Partner</h5>
                <p className="text-on-surface-variant text-sm mt-2">Serving the widest regional network.</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 hover:scale-[1.05] transition-all duration-300 hover:shadow-lg">
              <div className="aspect-video bg-surface-container-high relative flex items-center justify-center bg-primary/5">
                <Image
                  className="object-cover opacity-60"
                  src="/images/about-offices.jpg"
                  alt="6 Strategic Regional Offices"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
                <div className="absolute inset-0 z-10 flex items-center justify-center p-4">
                  <div className="flex flex-wrap gap-2 justify-center">
                    {['Lucknow', 'Varanasi', 'Prayagraj', 'Kanpur', 'Bareilly', 'Moradabad'].map(city => (
                      <span key={city} className="bg-primary text-white text-[8px] px-1.5 py-0.5 rounded-full font-bold">📍 {city}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-4 md:p-6">
                <h5 className="text-primary font-bold text-base md:text-lg">6 Strategic Regional Offices</h5>
              </div>
            </div>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10 hover:scale-[1.05] transition-all duration-300 hover:shadow-lg">
              <div className="aspect-video bg-surface-container-high relative">
                <Image
                  className="object-cover"
                  src="/images/gallery/6_gallary.jpg"
                  alt="35+ Member Expert Team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
              </div>
              <div className="p-4 md:p-6">
                <h5 className="text-primary font-bold text-base md:text-lg">35+ Member Expert Team</h5>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Presence */}
      <section className="py-14 md:py-24 bg-white">
        <div className="max-w-[1440px] w-full mx-auto px-4 md:px-12 lg:px-20">
          <div className="text-center mb-10 md:mb-16">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-on-surface-variant block mb-2">OUR PRESENCE</span>
            <h2 className="text-2xl md:text-4xl font-headline font-bold text-primary mb-4">Serving Healthcare Across Uttar Pradesh</h2>
            <p className="text-on-surface-variant text-base max-w-2xl mx-auto leading-relaxed">Strategic offices across major cities ensuring prompt service delivery and strong market coverage.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <article className="lg:col-span-5 group rounded-2xl bg-primary text-white p-6 md:p-10 shadow-xl flex flex-col justify-between cursor-pointer transition-all duration-300 ease-out hover:shadow-2xl hover:-translate-y-1 active:translate-y-0">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-8 transition-transform duration-300 group-hover:scale-105">
                  <span className="material-symbols-outlined text-white text-3xl">corporate_fare</span>
                </div>
                <h3 className="text-2xl font-bold mb-6">Headquarters</h3>
                <div className="flex gap-4 items-start">
                  <span className="material-symbols-outlined shrink-0 mt-1 text-2xl opacity-95">location_on</span>
                  <div>
                    <div className="font-bold text-lg mb-1">Lucknow Office</div>
                    <div className="text-primary-fixed text-sm md:text-base opacity-90 leading-relaxed">C-133/A, Sector-A Mahanagar, Behind Bhao Rao Devras Civil Hospital</div>
                  </div>
                </div>
              </div>
              <div className="mt-10 pt-8 border-t border-white/20 flex justify-between items-end">
                <span className="text-primary-fixed text-[10px] uppercase tracking-widest font-bold opacity-80">Established</span>
                <span className="text-4xl font-extrabold tabular-nums">2015</span>
              </div>
            </article>
            <ul className="lg:col-span-7 list-none m-0 p-0 flex flex-col gap-3 md:gap-4 lg:h-full lg:min-h-0">
              <li className="group rounded-2xl border border-outline-variant/15 bg-surface-container-lowest px-6 py-5 md:px-8 md:py-6 flex flex-1 min-h-[4.5rem] items-center gap-4 md:gap-5 cursor-pointer transition-all duration-300 ease-out hover:border-primary/40 hover:bg-white hover:shadow-md hover:-translate-y-1 active:translate-y-0">
                <span className="material-symbols-outlined text-secondary text-2xl shrink-0 transition-transform duration-300 group-hover:scale-110">location_on</span>
                <div className="min-w-0 flex-1">
                  <h5 className="text-lg font-bold text-primary">Varanasi</h5>
                  <p className="text-xs text-on-surface-variant uppercase tracking-wider mt-1">Eastern UP</p>
                </div>
              </li>
              <li className="group rounded-2xl border border-outline-variant/15 bg-surface-container-lowest px-6 py-5 md:px-8 md:py-6 flex flex-1 min-h-[4.5rem] items-center gap-4 md:gap-5 cursor-pointer transition-all duration-300 ease-out hover:border-primary/40 hover:bg-white hover:shadow-md hover:-translate-y-1 active:translate-y-0">
                <span className="material-symbols-outlined text-secondary text-2xl shrink-0 transition-transform duration-300 group-hover:scale-110">location_on</span>
                <div className="min-w-0 flex-1">
                  <h5 className="text-lg font-bold text-primary">Prayagraj</h5>
                  <p className="text-xs text-on-surface-variant uppercase tracking-wider mt-1">Central UP</p>
                </div>
              </li>
              <li className="group rounded-2xl border border-outline-variant/15 bg-surface-container-lowest px-6 py-5 md:px-8 md:py-6 flex flex-1 min-h-[4.5rem] items-center gap-4 md:gap-5 cursor-pointer transition-all duration-300 ease-out hover:border-primary/40 hover:bg-white hover:shadow-md hover:-translate-y-1 active:translate-y-0">
                <span className="material-symbols-outlined text-secondary text-2xl shrink-0 transition-transform duration-300 group-hover:scale-110">location_on</span>
                <div className="min-w-0 flex-1">
                  <h5 className="text-lg font-bold text-primary">Kanpur</h5>
                  <p className="text-xs text-on-surface-variant uppercase tracking-wider mt-1">Central UP</p>
                </div>
              </li>
              <li className="group rounded-2xl border border-outline-variant/15 bg-surface-container-lowest px-6 py-5 md:px-8 md:py-6 flex flex-1 min-h-[4.5rem] items-center gap-4 md:gap-5 cursor-pointer transition-all duration-300 ease-out hover:border-primary/40 hover:bg-white hover:shadow-md hover:-translate-y-1 active:translate-y-0">
                <span className="material-symbols-outlined text-secondary text-2xl shrink-0 transition-transform duration-300 group-hover:scale-110">location_on</span>
                <div className="min-w-0 flex-1">
                  <h5 className="text-lg font-bold text-primary">Bareilly</h5>
                  <p className="text-xs text-on-surface-variant uppercase tracking-wider mt-1">Western UP</p>
                </div>
              </li>
              <li className="group rounded-2xl border border-outline-variant/15 bg-surface-container-lowest px-6 py-5 md:px-8 md:py-6 flex flex-1 min-h-[4.5rem] items-center gap-4 md:gap-5 cursor-pointer transition-all duration-300 ease-out hover:border-primary/40 hover:bg-white hover:shadow-md hover:-translate-y-1 active:translate-y-0">
                <span className="material-symbols-outlined text-secondary text-2xl shrink-0 transition-transform duration-300 group-hover:scale-110">location_on</span>
                <div className="min-w-0 flex-1">
                  <h5 className="text-lg font-bold text-primary">Moradabad</h5>
                  <p className="text-xs text-on-surface-variant uppercase tracking-wider mt-1">Western UP</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 md:py-24 bg-background">
        <div className="max-w-3xl mx-auto text-center px-4 md:px-6">
          <h2 className="text-2xl md:text-4xl font-headline font-bold text-primary mb-6">Ready to elevate your facility?</h2>
          <p className="text-on-surface-variant text-base md:text-lg mb-8 md:mb-10">Connect with our clinical consultants to discuss how we can integrate world-class diagnostic tools into your workflow.</p>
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
          <div className="mt-8 flex justify-center">
            <a
              href="https://www.facebook.com/anms01?rdid=Sf9ze4fMnW8UTeDZ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DrGxt6sfL%2F#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors font-bold"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Follow {COMPANY_NAME} on Facebook
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
