import Image from 'next/image';
import Link from 'next/link';
import { COMPANY_NAME } from '@/constants';
import { SocialIcon, socialLinks } from '@/components/SocialIcon';
import { oneLine } from '@/lib/site-details';
import { getSiteDetails } from '@/lib/site-snapshot';

const CONTACT_LINK = 'text-on-surface-variant hover:text-primary transition-colors break-words';

/** Site footer; contacts come from Site details and only filled-in fields show. */
export default async function Footer() {
  const details = await getSiteDetails();
  const head = details.offices[0];
  const social = socialLinks(details.social);

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/30 w-full py-12 md:py-16 px-4 md:px-6 lg:px-12 xl:px-24">
      <div className="max-w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-bold text-primary mb-6 md:mb-8 flex items-center gap-2 md:gap-3 min-w-0">
              <Image
                src="/logo.png"
                alt={`${COMPANY_NAME} Logo`}
                width={200}
                height={50}
                className="h-9 md:h-10 w-auto shrink-0 object-contain mix-blend-multiply"
                sizes="200px"
              />
              <span className="text-sm md:text-2xl font-bold tracking-tighter truncate">{COMPANY_NAME}</span>
            </div>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-8">Providing high-end diagnostic solutions and medical equipment to healthcare institutions across India since {details.facts.foundedYear}. Official Samsung Partner.</p>
            {social.length > 0 && (
              <div className="flex flex-wrap gap-4">
                {social.map((s) => (
                  <a
                    key={s.key}
                    className="w-10 h-10 bg-white border border-outline-variant/50 shadow-sm flex items-center justify-center rounded-xl hover:bg-primary hover:text-white transition-all"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${COMPANY_NAME} on ${s.label}`}
                  >
                    <SocialIcon network={s.key} />
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-0 items-start md:contents">
            <div className="min-w-0">
              <h4 className="font-headline font-bold text-primary mb-6 md:mb-8">Company</h4>
              <ul className="space-y-4 text-sm">
                <li><Link className="text-on-surface-variant hover:text-primary transition-colors" href="/about">About Us</Link></li>
                <li><Link className="text-on-surface-variant hover:text-primary transition-colors" href="/about">Our Team</Link></li>
                <li><Link className="text-on-surface-variant hover:text-primary transition-colors" href="/careers">Careers</Link></li>
                <li><Link className="text-on-surface-variant hover:text-primary transition-colors" href="#">News</Link></li>
              </ul>
            </div>
            <div className="min-w-0">
              <h4 className="font-headline font-bold text-primary mb-6 md:mb-8">Products</h4>
              <ul className="space-y-4 text-sm">
                <li><Link className="text-on-surface-variant hover:text-primary transition-colors" href="/products?series=hs">HS Series</Link></li>
                <li><Link className="text-on-surface-variant hover:text-primary transition-colors" href="/products?series=rs">RS Series</Link></li>
                <li><Link className="text-on-surface-variant hover:text-primary transition-colors" href="/products?series=v">V Series</Link></li>
                <li><Link className="text-on-surface-variant hover:text-primary transition-colors" href="/products?series=hera">HERA Series</Link></li>
              </ul>
            </div>
          </div>
          <div>
            <h4 className="font-headline font-bold text-primary mb-8">Contact</h4>
            <ul className="space-y-5 text-sm">
              {head?.address && (
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary" aria-hidden>location_on</span>
                  {head.mapUrl ? (
                    <a className={CONTACT_LINK} href={head.mapUrl} target="_blank" rel="noopener noreferrer">
                      {oneLine(head.address)}
                    </a>
                  ) : (
                    <span className="text-on-surface-variant break-words">{oneLine(head.address)}</span>
                  )}
                </li>
              )}
              {details.phones.map((p) => (
                <li key={p.href} className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary" aria-hidden>call</span>
                  <a className={CONTACT_LINK} href={p.href}>
                    {p.label ? `${p.label}: ${p.display}` : p.display}
                  </a>
                </li>
              ))}
              {details.whatsappHref && (
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary" aria-hidden>chat</span>
                  <a className={CONTACT_LINK} href={details.whatsappHref} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </li>
              )}
              {details.emails.map((e) => (
                <li key={e.address} className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary" aria-hidden>mail</span>
                  <a className={`${CONTACT_LINK} break-all`} href={e.href}>
                    {e.label ? `${e.label}: ${e.address}` : e.address}
                  </a>
                </li>
              ))}
              {details.hours && (
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary" aria-hidden>schedule</span>
                  <span className="text-on-surface-variant break-words">{details.hours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-outline-variant/30 text-sm text-on-surface-variant/70 text-center md:text-left">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
