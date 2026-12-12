import Image from 'next/image';
import Link from 'next/link';
import { SectionContainer } from '@/components/layout/PageSection';
import { getSiteSnapshot } from '@/lib/site-snapshot';

export default async function Services() {
  // This page shows no snapshot content itself, but its footer does. Reading the snapshot here (getSiteSnapshot
  // throws when storage fails at runtime) makes a failed ISR regeneration keep the last good page, footer
  // included, instead of saving one with the built-in footer. See getSiteDetails in site-snapshot.ts.
  await getSiteSnapshot();
  return (
    <>
      {/* Hero Section */}
      <section className="relative max-w-full min-w-0 overflow-x-clip py-14 md:py-32">
        <SectionContainer className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="z-10 min-w-0">
            <p className="text-secondary font-bold uppercase tracking-widest mb-3 md:mb-4 text-sm">Our Services</p>
            <h1 className="font-headline text-3xl md:text-7xl font-extrabold text-primary leading-[1.1] mb-4 md:mb-6">
              Complete Service Support
            </h1>
            <p className="text-on-surface-variant text-base md:text-xl max-w-xl mb-8 md:mb-10 leading-relaxed">
              Reliability and long-term support for uninterrupted equipment performance. We bridge the gap between world-class technology and regional healthcare providers.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-gradient-to-r from-primary to-primary-container px-8 py-4 text-lg font-semibold text-on-primary transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                Service Inquiry
              </Link>
            </div>
          </div>
          <div className="relative min-w-0">
            <div className="absolute -inset-4 bg-secondary-fixed/20 rounded-full blur-3xl"></div>
            <div className="relative rounded-xl shadow-2xl w-full overflow-hidden aspect-[4/5] md:h-[min(32rem,calc(100vw-3rem))] md:aspect-auto">
              <Image
                className="object-cover"
                src="/images/services-engineering.jpg"
                alt="Professional clinical engineer wearing a white coat and glasses, performing precise technical maintenance on a modern high-end diagnostic medical system in a bright, sterile clinical environment"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* Service Grid */}
      <section className="py-14 md:py-24 bg-surface-container-lowest">
        <SectionContainer>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Equipment Installation */}
            <div className="group bg-white rounded-xl shadow-sm border border-outline-variant/30 overflow-hidden flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 overflow-hidden relative">
                <Image
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  src="/images/medical_installation.jpg"
                  alt="Medical Equipment Installation"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6 md:p-10 flex flex-col flex-grow">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 md:mb-8">
                  <span className="material-symbols-outlined text-secondary text-3xl">settings</span>
                </div>
                <h3 className="text-xl font-bold font-headline text-primary mb-4">Equipment Installation</h3>
                <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">Professional installation with complete setup, calibration, and testing for optimal performance.</p>
                <ul className="space-y-4 mt-auto">
                  <li className="flex items-center gap-3 text-sm text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> Site assessment
                  </li>
                  <li className="flex items-center gap-3 text-sm text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> Professional installation
                  </li>
                  <li className="flex items-center gap-3 text-sm text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> System calibration
                  </li>
                </ul>
              </div>
            </div>

            {/* AMC & Maintenance */}
            <div className="group bg-white rounded-xl shadow-sm border border-outline-variant/30 overflow-hidden flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 overflow-hidden relative">
                <Image
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  src="/images/services-amc.jpg"
                  alt="AMC & Maintenance"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6 md:p-10 flex flex-col flex-grow">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 md:mb-8">
                  <span className="material-symbols-outlined text-secondary text-3xl">medical_services</span>
                </div>
                <h3 className="text-xl font-bold font-headline text-primary mb-4">AMC &amp; Maintenance</h3>
                <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">Comprehensive contracts with preventive maintenance and rapid breakdown support.</p>
                <ul className="space-y-4 mt-auto">
                  <li className="flex items-center gap-3 text-sm text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> Preventive maintenance
                  </li>
                  <li className="flex items-center gap-3 text-sm text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> Priority support
                  </li>
                  <li className="flex items-center gap-3 text-sm text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> Genuine parts
                  </li>
                </ul>
              </div>
            </div>

            {/* Training & Support */}
            <div className="group bg-white rounded-xl shadow-sm border border-outline-variant/30 overflow-hidden flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 overflow-hidden relative">
                <Image
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  src="/images/services-training.jpg"
                  alt="Training & Support"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6 md:p-10 flex flex-col flex-grow">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 md:mb-8">
                  <span className="material-symbols-outlined text-secondary text-3xl">school</span>
                </div>
                <h3 className="text-xl font-bold font-headline text-primary mb-4">Training &amp; Support</h3>
                <p className="text-on-surface-variant text-sm mb-8 leading-relaxed">Technical training programs for healthcare professionals to maximize equipment utilization.</p>
                <ul className="space-y-4 mt-auto">
                  <li className="flex items-center gap-3 text-sm text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> On-site training
                  </li>
                  <li className="flex items-center gap-3 text-sm text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> Hands-on practice
                  </li>
                  <li className="flex items-center gap-3 text-sm text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-lg">check_circle</span> Clinical guidance
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* Our Service Process */}
      <section className="py-14 md:py-24 bg-surface-container-low">
        <SectionContainer className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest mb-3 md:mb-4 text-secondary">How We Work</p>
          <h2 className="text-2xl md:text-4xl font-bold font-headline text-primary mb-10 md:mb-16">Our Service Process</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <div className="bg-white p-5 md:p-8 rounded-xl shadow-sm border border-outline-variant/10 transition-all md:hover:shadow-md md:hover:-translate-y-1">
              <span className="text-4xl font-extrabold text-secondary/20 block mb-4">01</span>
              <h4 className="font-bold text-primary mb-2">Consultation</h4>
              <p className="text-xs text-on-surface-variant">Understanding requirements</p>
            </div>
            <div className="bg-white p-5 md:p-8 rounded-xl shadow-sm border border-outline-variant/10 transition-all md:hover:shadow-md md:hover:-translate-y-1">
              <span className="text-4xl font-extrabold text-secondary/20 block mb-4">02</span>
              <h4 className="font-bold text-primary mb-2">Planning</h4>
              <p className="text-xs text-on-surface-variant">Customized solution</p>
            </div>
            <div className="bg-white p-5 md:p-8 rounded-xl shadow-sm border border-outline-variant/10 transition-all md:hover:shadow-md md:hover:-translate-y-1">
              <span className="text-4xl font-extrabold text-secondary/20 block mb-4">03</span>
              <h4 className="font-bold text-primary mb-2">Execution</h4>
              <p className="text-xs text-on-surface-variant">Professional implementation</p>
            </div>
            <div className="bg-white p-5 md:p-8 rounded-xl shadow-sm border border-outline-variant/10 transition-all md:hover:shadow-md md:hover:-translate-y-1">
              <span className="text-4xl font-extrabold text-secondary/20 block mb-4">04</span>
              <h4 className="font-bold text-primary mb-2">Support</h4>
              <p className="text-xs text-on-surface-variant">Ongoing assistance</p>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-14 md:py-24 bg-surface">
        <SectionContainer className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest mb-3 md:mb-4 text-secondary">Benefits</p>
          <h2 className="text-2xl md:text-4xl font-bold font-headline text-primary mb-10 md:mb-16">Why Choose Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div className="flex min-h-12 items-center gap-3 rounded-xl border border-outline-variant/20 bg-surface-container-low p-4 transition-colors md:min-h-0 md:gap-4 md:p-6 md:hover:bg-white">
              <span className="material-symbols-outlined shrink-0 text-secondary">check_circle</span>
              <span className="text-left text-sm font-semibold text-primary">Extended equipment lifespan</span>
            </div>
            <div className="flex min-h-12 items-center gap-3 rounded-xl border border-outline-variant/20 bg-surface-container-low p-4 transition-colors md:min-h-0 md:gap-4 md:p-6 md:hover:bg-white">
              <span className="material-symbols-outlined shrink-0 text-secondary">check_circle</span>
              <span className="text-left text-sm font-semibold text-primary">Reduced downtime</span>
            </div>
            <div className="flex min-h-12 items-center gap-3 rounded-xl border border-outline-variant/20 bg-surface-container-low p-4 transition-colors md:min-h-0 md:gap-4 md:p-6 md:hover:bg-white">
              <span className="material-symbols-outlined shrink-0 text-secondary">check_circle</span>
              <span className="text-left text-sm font-semibold text-primary">Improved accuracy</span>
            </div>
            <div className="flex min-h-12 items-center gap-3 rounded-xl border border-outline-variant/20 bg-surface-container-low p-4 transition-colors md:min-h-0 md:gap-4 md:p-6 md:hover:bg-white">
              <span className="material-symbols-outlined shrink-0 text-secondary">check_circle</span>
              <span className="text-left text-sm font-semibold text-primary">Enhanced efficiency</span>
            </div>
            <div className="flex min-h-12 items-center gap-3 rounded-xl border border-outline-variant/20 bg-surface-container-low p-4 transition-colors md:min-h-0 md:gap-4 md:p-6 md:hover:bg-white">
              <span className="material-symbols-outlined shrink-0 text-secondary">check_circle</span>
              <span className="text-left text-sm font-semibold text-primary">Cost-effective operations</span>
            </div>
            <div className="flex min-h-12 items-center gap-3 rounded-xl border border-outline-variant/20 bg-surface-container-low p-4 transition-colors md:min-h-0 md:gap-4 md:p-6 md:hover:bg-white">
              <span className="material-symbols-outlined shrink-0 text-secondary">check_circle</span>
              <span className="text-left text-sm font-semibold text-primary">Reliable support</span>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* Bottom Features */}
      <section className="py-14 md:py-24 bg-surface-container-high px-4 md:px-6">
        <div className="max-w-[1440px] w-full mx-auto md:px-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-primary text-white p-8 md:p-10 rounded-2xl text-center flex flex-col items-center justify-center min-h-[200px] md:min-h-[240px] shadow-lg">
              <span className="material-symbols-outlined text-4xl mb-4">schedule</span>
              <h4 className="text-xl font-bold mb-2">24/7 Support</h4>
              <p className="text-sm opacity-80">Round-the-clock technical support</p>
            </div>
            <div className="bg-primary text-white p-8 md:p-10 rounded-2xl text-center flex flex-col items-center justify-center min-h-[200px] md:min-h-[240px] shadow-lg">
              <span className="material-symbols-outlined text-4xl mb-4">build</span>
              <h4 className="text-xl font-bold mb-2">Genuine Parts</h4>
              <p className="text-sm opacity-80">Only authentic system parts</p>
            </div>
            <div className="bg-primary text-white p-8 md:p-10 rounded-2xl text-center flex flex-col items-center justify-center min-h-[200px] md:min-h-[240px] shadow-lg">
              <span className="material-symbols-outlined text-4xl mb-4">school</span>
              <h4 className="text-xl font-bold mb-2">Expert Team</h4>
              <p className="text-sm opacity-80">Certified technicians</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 md:py-20 bg-surface">
        <SectionContainer>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-container p-6 text-center md:p-20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full -ml-48 -mb-48"></div>
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-on-primary mb-4 md:mb-6 relative z-10">Maximize Your Equipment Performance</h2>
            <p className="text-primary-fixed text-base md:text-xl mb-8 md:mb-10 max-w-2xl mx-auto relative z-10">Connect with our service specialists today for a consultation on maintenance and technical support.</p>
            <Link
              href="/contact"
              className="relative z-10 inline-flex min-h-11 items-center justify-center rounded-md bg-surface-container-lowest px-10 py-4 text-lg font-bold text-primary no-underline transition-transform hover:scale-105"
            >
              Contact Us Today
            </Link>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
