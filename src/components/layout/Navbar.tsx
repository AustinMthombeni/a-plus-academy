"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { ACADEMY_INFO } from "@/data/academy";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/subjects", label: "Subjects" },
  { href: "/packages", label: "Packages" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-navy-900/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-gold-400 font-serif text-lg font-bold tracking-tight shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
            A+
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold tracking-tight text-navy-900 leading-none">
              {ACADEMY_INFO.name}
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-600 leading-none">
              {ACADEMY_INFO.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-navy-900 font-semibold underline decoration-gold-500 decoration-2 underline-offset-8"
                    : "text-slate-600 hover:text-navy-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${ACADEMY_INFO.phoneRaw}`}
            className="hidden lg:inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
            <span>{ACADEMY_INFO.phoneDisplay}</span>
          </a>
          <WhatsAppButton label="WhatsApp Us" variant="primary" className="px-4 py-2.5" />
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-lg border border-navy-900/15 p-2 text-navy-900 hover:bg-cream-50"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-navy-900/10 bg-cream-50 px-4 py-5 sm:px-6">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-navy-900 text-white"
                      : "text-navy-900 hover:bg-cream-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-5 flex flex-col gap-3 border-t border-navy-900/10 pt-4">
            <a
              href={`tel:${ACADEMY_INFO.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy-900/15 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900"
            >
              <Phone className="h-4 w-4 text-gold-600" aria-hidden="true" />
              <span>Call {ACADEMY_INFO.phoneDisplay}</span>
            </a>
            <WhatsAppButton label="Enquire on WhatsApp" variant="gold" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}
