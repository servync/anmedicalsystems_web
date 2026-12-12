import Image from "next/image";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialIcon, socialLinks } from "@/components/SocialIcon";
import { COMPANY_NAME } from "@/constants";
import { siteDetailsFrom } from "@/lib/site-details";
import { getSiteSnapshot } from "@/lib/site-snapshot";

function ContactFormFallback() {
  return (
    <div className="space-y-6 animate-pulse" aria-hidden>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-14 bg-surface-container-low rounded-md" />
        <div className="h-14 bg-surface-container-low rounded-md" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-14 bg-surface-container-low rounded-md" />
        <div className="h-14 bg-surface-container-low rounded-md" />
      </div>
      <div className="h-14 bg-surface-container-low rounded-md" />
      <div className="h-32 bg-surface-container-low rounded-md" />
      <div className="h-14 bg-primary/30 rounded-md" />
    </div>
  );
}

export default async function Contact() {
  // getSiteSnapshot (not getSiteDetails) so a storage failure during regeneration keeps the last good page.
  const details = siteDetailsFrom(await getSiteSnapshot());
  const head = details.offices[0];
  const social = socialLinks(details.social);

  return (
    <>
      <section className="relative py-12 md:py-24 px-4 md:px-6 overflow-hidden">
        <div className="max-w-[1440px] w-full mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16">
          <div className="md:w-3/5 space-y-5 md:space-y-6 w-full">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-xs font-bold uppercase tracking-widest">
              Connectivity Hub
            </span>
            <h1 className="text-3xl md:text-7xl font-headline font-extrabold text-primary leading-[1.1] tracking-tight">
              Precision Service <span className="hidden md:inline"><br /></span><span className="text-secondary">for Medical Pioneers.</span>
            </h1>
            <p className="text-base md:text-xl text-on-surface-variant max-w-2xl leading-relaxed">
              Whether you&apos;re establishing a new facility or upgrading existing infrastructure, our team provides the technical authority you need to excel.
            </p>
          </div>
          <div className="md:w-2/5 relative w-full max-w-md mx-auto md:max-w-none md:mx-0">
            <div className="w-full aspect-square rounded-full overflow-hidden bg-surface-container-high border-4 border-white shadow-2xl relative">
              <Image
                className="object-cover"
                src="/images/contact-hero.jpg"
                alt="high-end modern clinical workspace with clean medical equipment and blue ambient lighting in a professional setting"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                priority
              />
            </div>
            <div className="mt-4 md:mt-0 md:absolute md:-bottom-6 md:-left-6 bg-surface-container-lowest p-4 md:p-6 rounded-xl shadow-xl flex items-center gap-4 w-full sm:w-auto justify-center md:justify-start">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white">
                <span className="material-symbols-outlined">support_agent</span>
              </div>
              <div>
                <p className="font-headline font-bold text-primary">24/7 Support</p>
                <p className="text-xs text-on-surface-variant">Regional technical assistance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 px-4 md:px-6">
        <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
          <div className="lg:col-span-7 bg-surface-container-lowest p-5 md:p-12 rounded-xl shadow-sm" id="contact-form">
            <div className="mb-6 md:mb-10">
              <h2 className="text-2xl md:text-3xl font-headline font-bold text-primary mb-2">Send an Inquiry</h2>
              <p className="text-on-surface-variant">Our engineering specialists will respond within 48 business hours.</p>
            </div>
            <Suspense fallback={<ContactFormFallback />}>
              <ContactForm />
            </Suspense>
          </div>

          <div className="lg:col-span-5 space-y-6 md:space-y-8">
            <div className="bg-surface-container-low p-5 md:p-8 rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center text-secondary shadow-sm mb-6">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <h3 className="text-xl font-headline font-bold text-primary mb-4">Headquarters</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6 whitespace-pre-line break-words">
                {COMPANY_NAME}
                {"\n"}
                {head.address}
              </p>
              {head.mapUrl && (
                <a
                  className="text-secondary font-label font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all cursor-pointer"
                  href={head.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
              )}
              {details.hours && (
                <p className="mt-4 flex items-start gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-lg text-secondary" aria-hidden>
                    schedule
                  </span>
                  <span className="break-words">{details.hours}</span>
                </p>
              )}
            </div>

            <div className="bg-primary text-white p-5 md:p-8 rounded-xl">
              <h3 className="text-xl font-headline font-bold mb-6">Direct Channels</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary-container" aria-hidden>call</span>
                  <div className="min-w-0">
                    <p className="text-xs text-on-primary-container font-label uppercase">Support Hotlines</p>
                    <ul className="space-y-1">
                      {details.phones.map((p) => (
                        <li key={p.href}>
                          {p.label && <span className="text-sm text-primary-fixed">{p.label}: </span>}
                          <a className="font-bold hover:underline cursor-pointer" href={p.href}>
                            {p.display}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {details.whatsappHref && (
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-secondary-container" aria-hidden>chat</span>
                    <div>
                      <p className="text-xs text-on-primary-container font-label uppercase">WhatsApp</p>
                      <a className="font-bold hover:underline cursor-pointer" href={details.whatsappHref} target="_blank" rel="noopener noreferrer">
                        Message us on WhatsApp
                      </a>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary-container" aria-hidden>mail</span>
                  <div className="min-w-0">
                    <p className="text-xs text-on-primary-container font-label uppercase">Email Us</p>
                    <ul className="space-y-1">
                      {details.emails.map((e) => (
                        <li key={e.address}>
                          {e.label && <span className="text-sm text-primary-fixed">{e.label}: </span>}
                          <a className="font-bold hover:underline break-all cursor-pointer" href={e.href}>
                            {e.address}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {social.map((s) => (
                  <div key={s.key} className="flex items-start gap-4">
                    <span className="text-secondary-container mt-1">
                      <SocialIcon network={s.key} className="w-6 h-6" />
                    </span>
                    <div>
                      <p className="text-xs text-on-primary-container font-label uppercase">{s.label}</p>
                      <a className="font-bold hover:underline cursor-pointer" href={s.href} target="_blank" rel="noopener noreferrer">
                        {COMPANY_NAME}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-24 px-4 md:px-6 bg-surface-container-low">
        <div className="max-w-[1440px] w-full mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12">
            <div className="md:w-1/3">
              <h2 className="text-2xl md:text-4xl font-headline font-extrabold text-primary mb-4 md:mb-6">Common Inquiries</h2>
              <p className="text-on-surface-variant leading-relaxed">
                Quick answers to frequently asked logistical questions before you reach out.
              </p>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-secondary">
                <h4 className="font-headline font-bold text-primary mb-2">Delivery Times?</h4>
                <p className="text-sm text-on-surface-variant">Standard clinical equipment typically delivers within 14-21 business days post-verification.</p>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-secondary">
                <h4 className="font-headline font-bold text-primary mb-2">Regional Coverage?</h4>
                <p className="text-sm text-on-surface-variant">We facilitate shipping and installation across Uttar Pradesh spanning {details.facts.offices} strategic divisions.</p>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-secondary">
                <h4 className="font-headline font-bold text-primary mb-2">Installation Support?</h4>
                <p className="text-sm text-on-surface-variant">On-site technical installation is included with all primary surgical and diagnostic units.</p>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-secondary">
                <h4 className="font-headline font-bold text-primary mb-2">Demo Units?</h4>
                <p className="text-sm text-on-surface-variant">Virtual and on-site demonstrations are available for most diagnostic equipment categories.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
