import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FounderCard } from "@/components/public/FounderCard";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

export const metadata: Metadata = {
  title: "About the Founder",
  description:
    "Meet Austin Mthombeni, founder of A+ Academy — two-time Wits graduate (BSc Computer Science & BSc Honours in Computer Science) with three years of tutoring experience.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About A+ Academy"
            title="Founded on Academic Rigour and Patient Mentorship"
            description="Confidence. Knowledge. Results. Every lesson is designed to build genuine understanding that lasts beyond the next test."
            light
          />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FounderCard />
        </div>
      </section>

      <section className="bg-cream-50 py-16 border-t border-navy-900/10">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-serif text-3xl font-semibold text-navy-900">
            Start a Conversation With Austin
          </h2>
          <p className="text-base text-slate-600 max-w-xl mx-auto">
            Discuss your learner&apos;s grade, subject focus, and goals directly via
            WhatsApp or our online enquiry form.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <WhatsAppButton label="Message on WhatsApp" variant="gold" />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
            >
              <span>Go to Contact Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
