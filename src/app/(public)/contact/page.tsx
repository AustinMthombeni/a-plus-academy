import type { Metadata } from "next";
import { Phone, MessageCircle, Clock } from "lucide-react";
import { ACADEMY_INFO } from "@/data/academy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";
import { ContactForm } from "@/components/public/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact A+ Academy on 0827353407, send a WhatsApp enquiry, or submit the online tutoring enquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Contact &amp; Enquiries"
            title="Enquire About Tutoring Services"
            description="Reach out via WhatsApp, call directly, or complete the enquiry form below with your preferred grade, subject, and tutoring package."
            light
          />
        </div>
      </section>

      <section className="bg-cream-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-navy-900/10 bg-white p-7 shadow-xs space-y-5">
                <h2 className="font-serif text-2xl font-semibold text-navy-900">
                  Direct Contact Details
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cream-100 text-navy-900 shrink-0">
                      <Phone className="h-4 w-4 text-gold-600" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900">Phone</p>
                      <a
                        href={`tel:${ACADEMY_INFO.phoneRaw}`}
                        className="text-slate-600 hover:text-navy-900 transition-colors"
                      >
                        {ACADEMY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cream-100 text-navy-900 shrink-0">
                      <MessageCircle
                        className="h-4 w-4 text-gold-600"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900">WhatsApp</p>
                      <p className="text-slate-600">
                        Fastest way to check availability and book your first session.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cream-100 text-navy-900 shrink-0">
                      <Clock className="h-4 w-4 text-gold-600" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900">Tutoring Levels</p>
                      <p className="text-slate-600">
                        Grades 7–12 (One-on-One &amp; Small Group)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <WhatsAppButton
                    label="Chat on WhatsApp Now"
                    variant="gold"
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-navy-900/10 bg-white p-7 sm:p-9 shadow-xs">
                <h2 className="font-serif text-2xl font-semibold text-navy-900 mb-2">
                  Online Enquiry Form
                </h2>
                <p className="text-sm text-slate-600 mb-6">
                  Select your grade, subject, and preferred package and we will get
                  back to you promptly.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
