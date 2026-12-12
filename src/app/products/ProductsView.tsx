"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { SectionContainer } from "@/components/layout/PageSection";
import type {
  DigitalRadiographyCategoryId,
  DigitalRadiographySeries,
  UltrasoundSeries,
  UltrasoundSeriesId,
} from "./product-catalog-data";
import { ProductCatalogSection } from "./ProductCatalogSection";
import type { SiteDetails } from "@/lib/site-details";

type ProductsViewProps = {
  /** Series with at least one item; an empty list hides that section. */
  ultrasound: UltrasoundSeries[];
  digitalRadiography: DigitalRadiographySeries[];
  /** Key numbers from Site details. */
  facts: Pick<SiteDetails["facts"], "installations" | "years" | "team" | "partnerRank">;
};

export function ProductsView({ ultrasound, digitalRadiography, facts }: ProductsViewProps) {
  const [activeUltrasound, setActiveUltrasound] = useState<UltrasoundSeriesId>(ultrasound[0]?.id ?? "v");
  const [activeDr, setActiveDr] = useState<DigitalRadiographyCategoryId>(digitalRadiography[0]?.id ?? "room");
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 2);
    }, 12000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const search = new URLSearchParams(window.location.search);
      const series = search.get("series");
      const match = ultrasound.find((s) => s.id === series);
      if (match) {
        setActiveUltrasound(match.id);
        setTimeout(() => {
          document.getElementById("ultrasound-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 300);
      }
    }
  }, [ultrasound]);

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .carousel-container { position: relative; width: 100%; max-width: 100%; height: 100%; overflow: hidden; }
        .carousel-track { display: flex; transition: transform 1.4s cubic-bezier(0.33, 1, 0.68, 1); height: 100%; width: 100%; }
        .carousel-slide { flex: 0 0 100%; width: 100%; max-width: 100%; min-width: 0; box-sizing: border-box; }
        .dot-active { background-color: #003366 !important; width: 1.5rem !important; }
      `}} />

      {/* Hero Section with Carousel */}
      <section className="relative max-w-full overflow-hidden bg-surface h-auto min-h-0 md:min-h-[400px] lg:min-h-[500px]">
        <div className="carousel-container">
          <div className="carousel-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            <div className="carousel-slide py-6 md:py-12 lg:py-16">
              <div className="max-w-[1440px] w-full min-w-0 mx-auto px-4 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-8 items-center">
                <div className="lg:col-span-7 z-10 min-w-0 max-w-full">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold font-label uppercase tracking-wider mb-4">
                    Authorized Samsung Partner
                  </span>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-extrabold text-primary font-headline tracking-tight leading-snug mb-3 md:mb-6 break-words">
                    Precision Redefined: <span className="hidden md:inline"><br /></span>Samsung Ultrasound
                  </h1>
                  <p className="text-sm md:text-lg text-on-surface-variant max-w-2xl leading-relaxed mb-5 md:mb-8 break-words">
                    Elevate clinical confidence with Samsung&apos;s pioneering imaging architecture. From high-end diagnostic suites to efficient mobile solutions, we deliver the gold standard in medical visualization.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href="https://samsunghealthcare.com/en/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-3 rounded-xl font-bold text-base shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
                    >
                      View Series Catalog
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-5 relative min-w-0 max-w-full flex justify-center md:block">
                  <div className="relative w-full max-w-[260px] h-40 sm:max-w-[280px] sm:h-44 md:max-w-none md:h-auto md:aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-xl md:shadow-2xl bg-[#f0f2f5] p-2 md:p-8 lg:p-12">
                    <Image
                      className="object-contain object-center mix-blend-darken hover:scale-105 transition-transform duration-700"
                      src="/images/products/v8.png"
                      alt="Samsung Ultrasound Equipment"
                      fill
                      sizes="(max-width: 767px) 280px, (max-width: 1024px) 40vw, 38vw"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="carousel-slide py-6 md:py-12 lg:py-16">
              <div className="max-w-[1440px] w-full min-w-0 mx-auto px-4 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-8 items-center">
                <div className="lg:col-span-7 z-10 min-w-0 max-w-full">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold font-label uppercase tracking-wider mb-4">
                    Innovation in Radiography
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-extrabold text-primary font-headline tracking-tight leading-snug mb-3 md:mb-6 break-words">
                    Smart Workflow: <span className="hidden md:inline"><br /></span>Digital Radiography
                  </h2>
                  <p className="text-sm md:text-lg text-on-surface-variant max-w-2xl leading-relaxed mb-5 md:mb-8 break-words">
                    Experience the future of DR with Samsung’s advanced S-Vue™ imaging engine. Faster patient throughput and reduced dose without compromising diagnostic accuracy.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href="https://samsunghealthcare.com/en/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-3 rounded-xl font-bold text-base shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
                    >
                      Explore DR Systems
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-5 relative min-w-0 max-w-full flex justify-center md:block">
                  <div className="relative w-full max-w-[260px] h-40 sm:max-w-[280px] sm:h-44 md:max-w-none md:h-auto md:aspect-square rounded-2xl md:rounded-3xl overflow-hidden shadow-xl md:shadow-2xl bg-[#f0f2f5] p-2 md:p-8 lg:p-12">
                    <Image
                      className="object-contain object-center mix-blend-darken hover:scale-105 transition-transform duration-700"
                      src="/images/products/gc85.png"
                      alt="Samsung Digital Radiography System"
                      fill
                      sizes="(max-width: 767px) 280px, (max-width: 1024px) 40vw, 38vw"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Indicators */}
          <div className="absolute bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            <button className={`w-3 h-3 rounded-full bg-outline-variant/50 transition-all duration-300 cursor-pointer ${currentSlide === 0 ? 'dot-active' : ''}`} onClick={() => setCurrentSlide(0)}></button>
            <button className={`w-3 h-3 rounded-full bg-outline-variant/50 transition-all duration-300 cursor-pointer ${currentSlide === 1 ? 'dot-active' : ''}`} onClick={() => setCurrentSlide(1)}></button>
          </div>
        </div>
      </section>

      <div id="ultrasound-section" className="scroll-mt-20"></div>
      {ultrasound.length > 0 && (
        <ProductCatalogSection
          title="Ultrasound"
          subtitle="Pioneering imaging architecture designed for diagnostic precision and clinical workflow optimization."
          series={ultrasound}
          activeId={activeUltrasound}
          onSelect={setActiveUltrasound}
        />
      )}

      {digitalRadiography.length > 0 && (
        <ProductCatalogSection
          title="Digital Radiography"
          subtitle="Advanced digital radiography solutions focusing on low-dose imaging and high-throughput reliability."
          sectionClassName="bg-surface-container-low"
          series={digitalRadiography}
          activeId={activeDr}
          onSelect={setActiveDr}
        />
      )}

      {/* Why Choose Samsung Section */}
      <section className="py-12 md:py-20 bg-white">
        <SectionContainer>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <span className="text-xs font-extrabold tracking-[0.2em] text-primary uppercase mb-3 block">Why Choose Samsung</span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-primary font-headline tracking-tight mb-4 md:mb-6">Global Leader in Medical Imaging</h2>
              <p className="text-on-surface-variant text-base leading-relaxed mb-8">
                Samsung Healthcare combines cutting-edge technology with user-centric design to deliver exceptional diagnostic imaging solutions trusted by healthcare professionals worldwide.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span className="text-on-surface-variant font-medium">Superior image quality for accurate diagnosis</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span className="text-on-surface-variant font-medium">Intuitive workflows for efficient operations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span className="text-on-surface-variant font-medium">Advanced technology for comprehensive applications</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span className="text-on-surface-variant font-medium">Proven reliability in healthcare environments</span>
                </li>
              </ul>
            </div>
            <div className="bg-surface-container-low rounded-3xl p-5 md:p-8 lg:p-12 border border-outline-variant/10">
              {facts.partnerRank && (
                <div className="text-center mb-6 md:mb-8">
                  <div className="text-4xl md:text-6xl font-extrabold text-primary mb-2">{facts.partnerRank}</div>
                  <div className="text-sm font-bold text-on-surface-variant">Samsung Partner in India</div>
                </div>
              )}
              <div className="grid grid-cols-3 gap-2 md:gap-4 text-center">
                <div className="bg-white p-3 md:p-4 rounded-xl shadow-sm">
                  <div className="text-2xl font-extrabold text-primary">{facts.installations}</div>
                  <div className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant mt-1">Installations</div>
                </div>
                <div className="bg-white p-3 md:p-4 rounded-xl shadow-sm">
                  <div className="text-2xl font-extrabold text-primary">{facts.years}</div>
                  <div className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant mt-1">Years</div>
                </div>
                <div className="bg-white p-3 md:p-4 rounded-xl shadow-sm">
                  <div className="text-2xl font-extrabold text-primary">{facts.team}</div>
                  <div className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant mt-1">Team</div>
                </div>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* Need More Information? Section */}
      <section className="py-12 md:py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary font-headline mb-3 md:mb-4">Need More Information?</h2>
          <p className="text-on-surface-variant text-sm md:text-base mb-8 md:mb-10">Contact us for product demonstrations, pricing details, and technical specifications</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button onClick={() => window.location.href = '/contact'} className="bg-primary text-white px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-primary-container transition-all group cursor-pointer">
              Contact Us
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
            <a href="https://samsunghealthcare.com" target="_blank" rel="noopener noreferrer" className="bg-white text-primary border border-outline-variant/30 px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-surface-container transition-all cursor-pointer">
              Explore All Samsung Products
              <span className="material-symbols-outlined text-sm">open_in_new</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
