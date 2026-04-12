import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';

const Gallery = dynamic(() => import('@/components/Gallery/Gallery'), {
  loading: () => (
    <section className="py-20 min-h-[280px] bg-surface-container-low/40" aria-hidden />
  ),
});

export default function Home() {
  return (
    <>
      {/* Section 1 (Hero): Modified Height & Integrated Stats */}
      <section className="grad-l-to-r">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20 pt-12 pb-16 md:pt-16 md:pb-20">
          <div className="grid md:grid-cols-2 items-center gap-12 mb-16">
            <div className="z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary font-label text-sm font-bold tracking-wider uppercase mb-6">
                Since 2015
              </div>
              <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary leading-[1.1] mb-6">
                Trusted Medical Equipment Distribution Partner
              </h1>
              <p className="text-on-surface-variant text-base md:text-lg max-w-xl mb-8 leading-relaxed">
                We provide cutting-edge diagnostic solutions and premium medical equipment to healthcare institutions across North India, ensuring precision and reliability in every clinical setting.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link href="/products" className="bg-primary text-on-primary px-6 py-3 rounded-xl font-bold text-base hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer inline-block">
                  Explore Products
                </Link>
                <Link href="/contact" className="bg-white/50 backdrop-blur-sm border border-slate-200 text-primary px-6 py-3 rounded-xl font-bold text-base hover:bg-white hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer inline-block">
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="relative aspect-video md:aspect-square lg:aspect-[4/3] rounded-3xl shadow-xl overflow-hidden">
              <Image
                src="/images/home-hero.jpg"
                alt="Professional healthcare worker operating a modern diagnostic ultrasound system"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
                priority
                fetchPriority="high"
              />
            </div>
          </div>
          {/* Integrated Statistics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center pt-8 border-t border-primary/10">
            <div>
              <div className="font-headline text-3xl font-extrabold text-primary mb-1">9+</div>
              <div className="text-on-surface-variant font-label text-[10px] uppercase tracking-widest font-semibold">Years of Excellence</div>
            </div>
            <div>
              <div className="font-headline text-3xl font-extrabold text-primary mb-1">800+</div>
              <div className="text-on-surface-variant font-label text-[10px] uppercase tracking-widest font-semibold">Healthcare Institutions</div>
            </div>
            <div>
              <div className="font-headline text-3xl font-extrabold text-primary mb-1">35+</div>
              <div className="text-on-surface-variant font-label text-[10px] uppercase tracking-widest font-semibold">Dedicated Professionals</div>
            </div>
            <div>
              <div className="font-headline text-3xl font-extrabold text-primary mb-1">#1</div>
              <div className="text-on-surface-variant font-label text-[10px] uppercase tracking-widest font-semibold">Samsung Partner</div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Performance Gallery Component */}
      <Gallery />

      {/* Section 2 (Values): Plain white background */}
      <section className="bg-white py-24 border-b border-slate-50">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-primary" data-icon="visibility">visibility</span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-on-surface-variant leading-relaxed">To establish A.N. Medical Systems as a nationally recognized leader in healthcare technology, known for innovation, trust, and excellence in medical equipment solutions.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-primary" data-icon="rocket_launch">rocket_launch</span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-on-surface-variant leading-relaxed">To empower healthcare providers with cutting-edge diagnostic technology while maintaining the highest standards of service, integrity, and customer satisfaction</p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center mb-8">
                <span className="material-symbols-outlined text-primary" data-icon="fitness_center">fitness_center</span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary mb-4">Our Strength</h3>
              <p className="text-on-surface-variant leading-relaxed">With a dedicated team of over 35+ professionals and a client base exceeding 800+ institutions, A.N. Medical Systems stands on the pillars of trust, service excellence, and consistent growth</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 (Features/Products): Increased vertical space (py-32) and horizontal prominence */}
      <section className="grad-r-to-l py-32">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl">
              <h2 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-8">Premium Samsung Ultrasound &amp; Diagnostic Equipment</h2>
              <p className="text-on-surface-variant text-xl">Discover the future of diagnostic imaging with Samsung&apos;s industry-leading ultrasound systems.</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link href="/products" className="flex items-center gap-2 text-primary font-bold cursor-pointer group hover:opacity-80 transition-opacity">
                <span>View all products</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" data-icon="arrow_outward">arrow_outward</span>
              </Link>
              <a href="https://samsunghealthcare.com/en" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-on-surface-variant font-bold cursor-pointer group hover:text-primary transition-colors">
                <span>Samsung Healthcare</span>
                <span className="material-symbols-outlined text-sm" data-icon="open_in_new">open_in_new</span>
              </a>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group">
              <div className="aspect-[4/3] overflow-hidden relative">
                <Image
                  className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                  src="/images/home-hs-series.jpg"
                  alt="Samsung HS Series premium ultrasound machine"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-10">
                <h3 className="font-headline text-2xl font-bold text-primary mb-4">HS Series</h3>
                <p className="text-on-surface-variant mb-10 text-base leading-relaxed">Uncompromising image quality and advanced tools for diverse clinical needs.</p>
                <Link className="inline-flex flex-row items-center gap-2 text-primary font-bold hover:gap-3 transition-all cursor-pointer" href="/products?series=hs">
                  Explore Series <span className="material-symbols-outlined text-lg" data-icon="east">east</span>
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group">
              <div className="aspect-[4/3] overflow-hidden relative">
                <Image
                  className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                  src="/images/home-rs-series.jpg"
                  alt="Samsung RS Series high-end diagnostic ultrasound"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-10">
                <h3 className="font-headline text-2xl font-bold text-primary mb-4">RS Series</h3>
                <p className="text-on-surface-variant mb-10 text-base leading-relaxed">Elite diagnostic performance with sophisticated AI-driven analysis features.</p>
                <Link className="inline-flex flex-row items-center gap-2 text-primary font-bold hover:gap-3 transition-all cursor-pointer" href="/products?series=rs">
                  Explore Series <span className="material-symbols-outlined text-lg" data-icon="east">east</span>
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group">
              <div className="aspect-[4/3] overflow-hidden relative">
                <Image
                  className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                  src="/images/home-v-series.jpg"
                  alt="Samsung V Series compact ultrasound system"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-10">
                <h3 className="font-headline text-2xl font-bold text-primary mb-4">V Series</h3>
                <p className="text-on-surface-variant mb-10 text-base leading-relaxed">Reliable and efficient ultrasound solutions designed for clinical productivity.</p>
                <Link className="inline-flex flex-row items-center gap-2 text-primary font-bold hover:gap-3 transition-all cursor-pointer" href="/products?series=v">
                  Explore Series <span className="material-symbols-outlined text-lg" data-icon="east">east</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 (Testimonials/Partners/Services): Plain white background */}
      <section className="bg-white py-24">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl font-bold text-primary mb-6">Complete Service Support For Your Equipment</h2>
            <div className="w-16 h-1 bg-primary/20 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-16 text-center">
            <div className="group">
              <div className="w-20 h-20 bg-primary/5 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:bg-primary/10 transition-colors">
                <span className="material-symbols-outlined text-primary text-4xl" data-icon="build">build</span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary mb-4">Installation &amp; Setup</h3>
              <p className="text-on-surface-variant max-w-xs mx-auto">Expert installation by certified engineers to ensure peak performance from day one.</p>
            </div>
            <div className="group">
              <div className="w-20 h-20 bg-primary/5 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:bg-primary/10 transition-colors">
                <span className="material-symbols-outlined text-primary text-4xl" data-icon="history">history</span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary mb-4">AMC &amp; Maintenance</h3>
              <p className="text-on-surface-variant max-w-xs mx-auto">Comprehensive annual maintenance contracts for preventive care and rapid repair.</p>
            </div>
            <div className="group">
              <div className="w-20 h-20 bg-primary/5 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:bg-primary/10 transition-colors">
                <span className="material-symbols-outlined text-primary text-4xl" data-icon="school">school</span>
              </div>
              <h3 className="font-headline text-2xl font-bold text-primary mb-4">Training &amp; Support</h3>
              <p className="text-on-surface-variant max-w-xs mx-auto">Clinical application training to help your staff master the latest imaging technologies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 (CTA/Contact): White to light blue on the right */}
      <section className="grad-l-to-r py-24 md:py-32">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-20 grid md:grid-cols-2 items-center gap-16">
          <div>
            <h2 className="font-headline text-4xl md:text-5xl font-extrabold text-primary mb-8">Ready to Upgrade Your Medical Equipment?</h2>
            <p className="text-on-surface-variant text-xl mb-12 max-w-xl">Connect with our specialists today for a consultation and discover how we can enhance your clinical outcomes with premium healthcare technology.</p>
            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-lg" data-icon="check">check</span>
                </div>
                <span className="font-medium text-primary">Official Channel Partner of Samsung</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-lg" data-icon="check">check</span>
                </div>
                <span className="font-medium text-primary">9+ Years of Industry Experience</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-lg" data-icon="check">check</span>
                </div>
                <span className="font-medium text-primary">Certified Technical Service Network</span>
              </div>
            </div>
            <Link href="/contact" className="bg-primary text-on-primary px-10 py-5 rounded-xl font-bold text-xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer inline-block text-center">
              Contact Us Today
            </Link>
          </div>
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-2xl group-hover:bg-primary/10 transition-all"></div>
            <div className="relative aspect-video rounded-3xl shadow-2xl overflow-hidden">
              <Image
                src="/images/home-probe.jpg"
                alt="Doctor hand using high-tech ultrasound probe"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
