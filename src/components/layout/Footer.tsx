import Link from "next/link";
import { Phone, GraduationCap } from "lucide-react";
import { ACADEMY_INFO } from "@/data/academy";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-gold-500/20">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold-500 text-white font-serif text-lg font-bold">
                A+
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  {ACADEMY_INFO.name}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
                  {ACADEMY_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Structured one-on-one and small-group tutoring for Grades 7–12 learners,
              led by two-time Wits Computer Science graduate {ACADEMY_INFO.founder.name}.
            </p>
            <div className="pt-2">
              <WhatsAppButton label="Chat on WhatsApp" variant="gold" />
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/subjects" className="hover:text-white transition-colors">
                  Subjects (Grades 7–12)
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-white transition-colors">
                  Tutoring Packages
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Austin Mthombeni
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Enquiries
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${ACADEMY_INFO.phoneRaw}`}
                  className="hover:text-white transition-colors font-medium"
                >
                  {ACADEMY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <GraduationCap
                  className="h-4 w-4 text-gold-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-slate-400">
                  Grades 7–9 &amp; Grades 10–12 Tutoring • Additional subjects available on
                  request
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {ACADEMY_INFO.name}. All rights reserved.
          </p>
          <p>{ACADEMY_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
