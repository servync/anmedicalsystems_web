import Image from "next/image";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { COMPANY_NAME } from "@/constants";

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

export default function Contact() {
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
              <p className="text-on-surface-variant leading-relaxed mb-6">
                {COMPANY_NAME}<br />
                C-133 /A, sector-A Mahanagar,<br />
                Behind Bhao Rao Devras Civil Hospital,<br />
                Lucknow, Uttar Pradesh, India - 226006
              </p>
              <a
                className="text-secondary font-label font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all cursor-pointer"
                href="https://google.com/maps?q=26.8750954,80.9533903&z=17&hl=en"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>

            <div className="bg-primary text-white p-5 md:p-8 rounded-xl">
              <h3 className="text-xl font-headline font-bold mb-6">Direct Channels</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary-container">call</span>
                  <div>
                    <p className="text-xs text-on-primary-container font-label uppercase">Support Hotlines</p>
                    <a className="font-bold hover:underline cursor-pointer" href="tel:+918299041126">
                      +91 82990 41126
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-secondary-container">mail</span>
                  <div>
                    <p className="text-xs text-on-primary-container font-label uppercase">Email Us</p>
                    <a
                      className="font-bold hover:underline break-all cursor-pointer"
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=anmedicalsystems01@gmail.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      anmedicalsystems01@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <svg className="w-6 h-6 fill-secondary-container mt-1" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <div>
                    <p className="text-xs text-on-primary-container font-label uppercase">Facebook</p>
                    <a
                      className="font-bold hover:underline cursor-pointer"
                      href="https://www.facebook.com/anms01?rdid=Sf9ze4fMnW8UTeDZ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DrGxt6sfL%2F#"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {COMPANY_NAME}
                    </a>
                  </div>
                </div>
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
                <p className="text-sm text-on-surface-variant">We facilitate shipping and installation across Uttar Pradesh spanning 6 strategic divisions.</p>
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
