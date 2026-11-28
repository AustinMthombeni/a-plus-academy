import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Compass, HelpCircle, ArrowRight } from "lucide-react";
import { SUBJECTS } from "@/data/academy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

export const metadata: Metadata = {
  title: "Subjects",
  description:
    "Tutoring subjects for Grades 7–9 (Mathematics, Natural Sciences) and Grades 10–12 (Mathematics, Physical Sciences, Life Sciences, Geography).",
};

export default function SubjectsPage() {
  const junior = SUBJECTS.filter((s) => s.gradeRange === "Grades 7–9");
  const senior = SUBJECTS.filter((s) => s.gradeRange === "Grades 10–12");

  return (
    <>
      <section className="bg-navy-950 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Academic Curriculum"
            title="Subjects Offered Across Grades 7–12"
            description="Structured, curriculum-aligned support designed to strengthen core concepts, problem-solving skills, and exam readiness."
            light
          />
        </div>
      </section>

      <section className="bg-cream-50 py-16 border-b border-navy-900/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Grades 7-9 */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                  Senior Phase
                </p>
                <h2 className="font-serif text-3xl font-semibold text-navy-900">
                  Grades 7–9
                </h2>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {junior.map((subject) => (
                <div
                  key={`${subject.gradeRange}-${subject.name}`}
                  className="rounded-2xl border border-navy-900/10 bg-white p-7 shadow-xs"
                >
                  <span className="inline-block rounded-full bg-cream-100 px-3 py-1 text-xs font-semibold text-navy-900">
                    {subject.gradeRange}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-navy-900">
                    {subject.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {subject.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Grades 10-12 */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                  FET Phase
                </p>
                <h2 className="font-serif text-3xl font-semibold text-navy-900">
                  Grades 10–12
                </h2>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {senior.map((subject) => (
                <div
                  key={`${subject.gradeRange}-${subject.name}`}
                  className="rounded-2xl border border-navy-900/10 bg-white p-7 shadow-xs"
                >
                  <span className="inline-block rounded-full bg-cream-100 px-3 py-1 text-xs font-semibold text-navy-900">
                    {subject.gradeRange}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-navy-900">
                    {subject.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {subject.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Other subjects on request */}
          <div className="rounded-2xl border border-gold-500/40 bg-navy-900 p-8 text-white sm:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Custom Academic Support</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                  Need Assistance With Another Subject?
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                  Other subjects can be accommodated upon request. Let us know which
                  subject and grade level your learner needs support with, and we will
                  confirm availability.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <WhatsAppButton
                  label="Request a Subject"
                  message="Hello A+ Academy, I would like to enquire about tutoring for an additional subject."
                  variant="gold"
                />
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <span>Enquiry Form</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
