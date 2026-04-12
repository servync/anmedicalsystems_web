import Image from 'next/image';
import Link from 'next/link';

export default function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20 grid md:grid-cols-2 items-center gap-16">
          <div className="z-10">
            <p className="text-secondary font-bold uppercase tracking-widest mb-4 text-sm">Our Services</p>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-primary leading-[1.1] mb-6">
              Complete Service Support
            </h1>
            <p className="text-on-surface-variant text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
              Reliability and long-term support for uninterrupted equipment performance. We bridge the gap between world-class technology and regional healthcare providers.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-4 rounded-md font-semibold text-lg hover:shadow-lg transition-all inline-block hover:-translate-y-1">
                Service Inquiry
              </Link>
            </div>
          </div>
          <div className="relative">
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
        </div>
      </section>

      {/* Service Grid */}
      <section className="py-24 bg-surface-container-lowest">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
              <div className="p-10 flex flex-col flex-grow">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-8">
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
              <div className="p-10 flex flex-col flex-grow">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-8">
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
              <div className="p-10 flex flex-col flex-grow">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-8">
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
        </div>
      </section>

      {/* Our Service Process */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20 text-center">
          <p className="text-xs font-bold uppercase tracking-widest mb-4 text-secondary">How We Work</p>
          <h2 className="text-4xl font-bold font-headline text-primary mb-16">Our Service Process</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10 hover:shadow-md hover:-translate-y-1 transition-all">
              <span className="text-4xl font-extrabold text-secondary/20 block mb-4">01</span>
              <h4 className="font-bold text-primary mb-2">Consultation</h4>
              <p className="text-xs text-on-surface-variant">Understanding requirements</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10 hover:shadow-md hover:-translate-y-1 transition-all">
              <span className="text-4xl font-extrabold text-secondary/20 block mb-4">02</span>
              <h4 className="font-bold text-primary mb-2">Planning</h4>
              <p className="text-xs text-on-surface-variant">Customized solution</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10 hover:shadow-md hover:-translate-y-1 transition-all">
              <span className="text-4xl font-extrabold text-secondary/20 block mb-4">03</span>
              <h4 className="font-bold text-primary mb-2">Execution</h4>
              <p className="text-xs text-on-surface-variant">Professional implementation</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10 hover:shadow-md hover:-translate-y-1 transition-all">
              <span className="text-4xl font-extrabold text-secondary/20 block mb-4">04</span>
              <h4 className="font-bold text-primary mb-2">Support</h4>
              <p className="text-xs text-on-surface-variant">Ongoing assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-24 bg-surface">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20 text-center">
          <p className="text-xs font-bold uppercase tracking-widest mb-4 text-secondary">Benefits</p>
          <h2 className="text-4xl font-bold font-headline text-primary mb-16">Why Choose Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4 bg-surface-container-low p-6 rounded-xl border border-outline-variant/20 hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-secondary">check_circle</span>
              <span className="font-semibold text-primary text-sm text-left">Extended equipment lifespan</span>
            </div>
            <div className="flex items-center gap-4 bg-surface-container-low p-6 rounded-xl border border-outline-variant/20 hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-secondary">check_circle</span>
              <span className="font-semibold text-primary text-sm text-left">Reduced downtime</span>
            </div>
            <div className="flex items-center gap-4 bg-surface-container-low p-6 rounded-xl border border-outline-variant/20 hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-secondary">check_circle</span>
              <span className="font-semibold text-primary text-sm text-left">Improved accuracy</span>
            </div>
            <div className="flex items-center gap-4 bg-surface-container-low p-6 rounded-xl border border-outline-variant/20 hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-secondary">check_circle</span>
              <span className="font-semibold text-primary text-sm text-left">Enhanced efficiency</span>
            </div>
            <div className="flex items-center gap-4 bg-surface-container-low p-6 rounded-xl border border-outline-variant/20 hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-secondary">check_circle</span>
              <span className="font-semibold text-primary text-sm text-left">Cost-effective operations</span>
            </div>
            <div className="flex items-center gap-4 bg-surface-container-low p-6 rounded-xl border border-outline-variant/20 hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-secondary">check_circle</span>
              <span className="font-semibold text-primary text-sm text-left">Reliable support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Features */}
      <section className="py-24 bg-surface-container-high px-6">
        <div className="max-w-[1440px] w-full mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-primary text-white p-10 rounded-2xl text-center flex flex-col items-center justify-center min-h-[240px] shadow-lg">
              <span className="material-symbols-outlined text-4xl mb-4">schedule</span>
              <h4 className="text-xl font-bold mb-2">24/7 Support</h4>
              <p className="text-sm opacity-80">Round-the-clock technical support</p>
            </div>
            <div className="bg-primary text-white p-10 rounded-2xl text-center flex flex-col items-center justify-center min-h-[240px] shadow-lg">
              <span className="material-symbols-outlined text-4xl mb-4">build</span>
              <h4 className="text-xl font-bold mb-2">Genuine Parts</h4>
              <p className="text-sm opacity-80">Only authentic system parts</p>
            </div>
            <div className="bg-primary text-white p-10 rounded-2xl text-center flex flex-col items-center justify-center min-h-[240px] shadow-lg">
              <span className="material-symbols-outlined text-4xl mb-4">school</span>
              <h4 className="text-xl font-bold mb-2">Expert Team</h4>
              <p className="text-sm opacity-80">Certified technicians</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-surface">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20">
          <div className="bg-gradient-to-br from-primary to-primary-container rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full -ml-48 -mb-48"></div>
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-primary mb-6 relative z-10">Maximize Your Equipment Performance</h2>
            <p className="text-primary-fixed text-lg md:text-xl mb-10 max-w-2xl mx-auto relative z-10">Connect with our service specialists today for a consultation on maintenance and technical support.</p>
            <Link href="/contact" className="bg-surface-container-lowest text-primary px-10 py-4 rounded-md font-bold text-lg hover:scale-105 transition-transform relative z-10 inline-block no-underline">
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
