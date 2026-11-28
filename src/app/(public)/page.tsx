import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  GraduationCap,
  Sparkles,
  Users,
} from "lucide-react";
import {
  ACADEMY_INFO,
  SUBJECTS,
  TUTORING_BENEFITS,
  TUTORING_PACKAGES,
} from "@/data/academy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";
import { FounderCard } from "@/components/public/FounderCard";

export default function HomePage() {
  const juniorSubjects = SUBJECTS.filter((s) => s.gradeRange === "Grades 7–9");
  const seniorSubjects = SUBJECTS.filter((s) => s.gradeRange === "Grades 10–12");

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, rgba(37, 99, 235, 0.28), transparent 50%), radial-gradient(circle at 15% 85%, rgba(30, 58, 102, 0.7), transparent 55%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-navy-900/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ACADEMY_INFO.tagline}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-[1.12] text-white">
                Focused Academic Tutoring for Grades 7–12 Learners.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
                {ACADEMY_INFO.name} provides structured one-on-one and small-group
                tuition in Mathematics, Physical Sciences, Natural Sciences, Life
                Sciences, and Geography — built on clarity, consistency, and personal
                mentorship.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <WhatsAppButton
                  label="Enquire on WhatsApp"
                  variant="gold"
                  className="px-6 py-3.5"
                />
                <Link
                  href="/packages"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <span>View Packages &amp; Rates</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6 text-left max-w-md">
                <div>
                  <p className="font-serif text-xl sm:text-2xl font-semibold text-gold-400">
                    Grades 7–12
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Senior &amp; FET Phases
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl sm:text-2xl font-semibold text-gold-400">
                    From R120/hr
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Monthly 1-on-1 &amp; Group
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 animate-fade-up-delay-1">
              <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-gold-500/40 bg-navy-900 shadow-2xl">
                <div className="aspect-[5/6] relative w-full">
                  <Image
                    src={ACADEMY_INFO.founder.imageSrc}
                    alt={ACADEMY_INFO.founder.imageAlt}
                    fill
                    className="object-cover object-[50%_18%] contrast-[1.03] saturate-[1.04] brightness-[0.99]"
                    sizes="(max-width: 1024px) 100vw, 380px"
                    priority
                  />
                </div>
                <div className="border-t border-gold-500/25 bg-navy-950/95 px-6 py-4">
                  <p className="font-serif text-lg font-semibold text-white">
                    {ACADEMY_INFO.founder.name}
                  </p>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-gold-400">
                    Two-Time Wits Graduate • Founder
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction & Tutoring Benefits */}
      <section className="bg-cream-50 py-20 border-b border-navy-900/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why A+ Academy"
            title="Academic Guidance Built on Clarity and Discipline"
            description="Every learner has the capacity to excel when given structured explanations, consistent practice, and a supportive learning environment."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TUTORING_BENEFITS.map((benefit, index) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500/50 hover:shadow-md"
              >
                <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-gold-400 font-serif text-sm font-bold">
                  0{index + 1}
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subject Highlights */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Curriculum Focus"
              title="Core Subjects for Grades 7–12"
              description="Targeted tuition aligned with South African school curricula, with additional subjects accommodated upon request."
            />
            <Link
              href="/subjects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors shrink-0"
            >
              <span>Explore all subjects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-navy-900/10 bg-cream-50/70 p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                    Senior Phase
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-navy-900">
                    Grades 7–9
                  </h3>
                </div>
              </div>
              <div className="space-y-4">
                {juniorSubjects.map((subject) => (
                  <div
                    key={`${subject.gradeRange}-${subject.name}`}
                    className="rounded-xl border border-navy-900/10 bg-white p-4"
                  >
                    <h4 className="font-semibold text-navy-900">{subject.name}</h4>
                    <p className="mt-1 text-sm text-slate-600">
                      {subject.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-navy-900/10 bg-cream-50/70 p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
                    FET Phase
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-navy-900">
                    Grades 10–12
                  </h3>
                </div>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2">
                {seniorSubjects.map((subject) => (
                  <div
                    key={`${subject.gradeRange}-${subject.name}`}
                    className="rounded-xl border border-navy-900/10 bg-white p-4"
                  >
                    <h4 className="font-semibold text-navy-900">{subject.name}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {subject.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Package Highlights */}
      <section className="bg-navy-900 py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Transparent Pricing"
              title="One-on-One &amp; Group Tutoring Packages"
              description="Choose flexible hourly sessions or structured monthly packages with clear hour allocations."
              light
            />
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-400 hover:text-gold-300 transition-colors shrink-0"
            >
              <span>Compare all packages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              TUTORING_PACKAGES[0],
              TUTORING_PACKAGES[2],
              TUTORING_PACKAGES[4],
            ].map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${
                  pkg.highlighted
                    ? "border-gold-400 bg-navy-800 shadow-xl"
                    : "border-white/15 bg-navy-950/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
                      {pkg.type === "group" ? (
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {pkg.type === "group" ? "Group Tutoring" : "One-on-One"}
                    </span>
                    {pkg.highlighted && (
                      <span className="rounded-full bg-gold-500 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        Popular
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                    {pkg.name}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="font-serif text-4xl font-bold text-gold-400">
                      {pkg.priceLabel}
                    </span>
                    <span className="text-sm text-slate-300">/ {pkg.billingCycle}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    Effective rate: {pkg.effectiveHourlyRate}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {pkg.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-slate-200">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="h-4 w-4 text-gold-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <WhatsAppButton
                    label={`Enquire: ${pkg.name}`}
                    message={`Hello A+ Academy, I would like to enquire about the ${pkg.name} package (${pkg.priceLabel} ${pkg.billingCycle}).`}
                    variant={pkg.highlighted ? "gold" : "outline"}
                    className="w-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FounderCard compact />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-cream-100 py-16 border-t border-navy-900/10">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            Get Started
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900">
            Ready to Book Your First Tutoring Session?
          </h2>
          <p className="text-base text-slate-600 max-w-xl mx-auto">
            Reach out directly on WhatsApp or submit an enquiry online to discuss your
            grade, subjects, and preferred tutoring schedule.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <WhatsAppButton label="Enquire on WhatsApp" variant="gold" />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
            >
              <span>Complete Enquiry Form</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
