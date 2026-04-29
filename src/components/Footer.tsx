import Image from 'next/image';
import Link from 'next/link';
import { COMPANY_NAME } from '@/constants';

export default function Footer() {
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
            <p className="text-on-surface-variant text-sm leading-relaxed mb-8">Providing high-end diagnostic solutions and medical equipment to healthcare institutions across North India since 2015. Official Samsung Partner.</p>
            <div className="flex gap-4">
              <a className="w-10 h-10 bg-white border border-outline-variant/50 shadow-sm flex items-center justify-center rounded-xl hover:bg-primary hover:text-white transition-all" href="https://www.facebook.com/anms01?rdid=Sf9ze4fMnW8UTeDZ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DrGxt6sfL%2F#" target="_blank" rel="noopener noreferrer">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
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
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary" data-icon="location_on">location_on</span>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="https://google.com/maps?q=26.8750954,80.9533903&z=17&hl=en" target="_blank" rel="noopener noreferrer">
                  C-133 /A , sector-A Mahanagar, Behind Bhao Rao Devras Civil Hospital, Lucknow, Uttar Pradesh, India - 226006
                </a>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary" data-icon="call">call</span>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="tel:+918299041126">+91 82990 41126</a>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary" data-icon="mail">mail</span>
                <a className="text-on-surface-variant hover:text-primary transition-colors" href="mailto:anmedicalsystems01@gmail.com">anmedicalsystems01@gmail.com</a>
              </li>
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
