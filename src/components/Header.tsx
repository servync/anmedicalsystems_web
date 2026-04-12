"use client";

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path ? "text-primary font-bold underline underline-offset-8 decoration-2" : "text-on-surface-variant hover:text-primary";
  };

  return (
    <header className="fixed top-0 w-full z-50 glass-header border-b border-outline-variant/30">
      <div className="flex justify-between items-center max-w-full mx-auto px-6 lg:px-12 xl:px-24 h-20">
        <div className="text-2xl font-bold tracking-tighter text-primary">
          <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
            <Image
              src="/logo.png"
              alt="A.N. Medical Systems Logo"
              width={200}
              height={50}
              className="h-10 w-auto object-contain mix-blend-multiply"
              priority
              sizes="200px"
            />
            <span className="hidden sm:inline-block">A.N. Medical Systems</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-8 font-label text-sm font-medium">
          <Link className={`${isActive("/")} transition-colors`} href="/">Home</Link>
          <Link className={`${isActive("/about")} transition-colors`} href="/about">About</Link>
          <Link className={`${isActive("/products")} transition-colors`} href="/products">Products</Link>
          <Link className={`${isActive("/services")} transition-colors`} href="/services">Services</Link>
          <Link className={`${isActive("/careers")} transition-colors`} href="/careers">Careers</Link>
          <Link className={`${isActive("/contact")} transition-colors`} href="/contact">Contact</Link>
        </nav>
        <Link href="/contact" className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-label text-sm font-semibold hover:opacity-95 hover:shadow-md hover:-translate-y-0.5 transition-all shadow-sm cursor-pointer block">
          Get a Quote
        </Link>
      </div>
    </header>
  );
}
