'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteData } from '@/data/siteData';
import BrandLogo from '@/components/brand/BrandLogo';

const links = [
  ['Services', '/services'],
  ['Work', '/work'],
  ['Process', '/process'],
  ['Pricing', '/pricing'],
  ['About', '/about'],
  ['Contact', '/contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const whatsapp = `https://wa.me/${siteData.whatsappNumber}?text=${encodeURIComponent(siteData.whatsappMessage)}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-brand-header/85 backdrop-blur-xl">
      <nav className="container-shell flex h-19 items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${siteData.brand} home`}
        >
          <BrandLogo />
        </Link>

        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="nav-link"
              aria-current={pathname === href ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <a
            className="button-primary px-5! py-3! text-sm"
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            Let&apos;s Talk <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <button
          className="rounded-xl border border-white/10 p-2 text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!open}
        className="border-t border-white/10 bg-brand-panel px-6 py-5 lg:hidden"
      >
        <div className="container-shell flex flex-col gap-5">
          {links.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="nav-link text-base"
              aria-current={pathname === href ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a
            className="button-primary w-full"
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            Let&apos;s Talk <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
