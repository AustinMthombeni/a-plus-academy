import type { Metadata } from "next";
import Link from "next/link";
import { Check, Users, GraduationCap, ArrowRight } from "lucide-react";
import { TUTORING_PACKAGES } from "@/data/academy";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

export const metadata: Metadata = {
  title: "Tutoring Packages",
  description:
    "Explore A+ Academy one-on-one tutoring packages (from R170/hour pay as you go or monthly plans) and group tutoring (R800/month for 8 hours).",
};

export default function PackagesPage() {
  const oneOnOnePackages = TUTORING_PACKAGES.filter(
    (pkg) => pkg.type === "one-on-one"
  );
  const groupPackages = TUTORING_PACKAGES.filter((pkg) => pkg.type === "group");

  return (
    <>
      <section className="bg-navy-950 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Tutoring Packages"
            title="Clear Hourly Rates &amp; Monthly Allocations"
            description="Flexible one-on-one sessions and structured small-group tutoring designed to fit your schedule and academic goals."
            light
          />
        </div>
      </section>

      <section className="bg-cream-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* One-on-one section */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                  Individual Tuition
                </p>
                <h2 className="font-serif text-3xl font-semibold text-navy-900">
                  One-on-One Tutoring
                </h2>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {oneOnOnePackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-shadow ${
                    pkg.highlighted
                      ? "border-gold-500 bg-navy-900 text-white shadow-xl"
                      : "border-navy-900/10 bg-white text-navy-900 shadow-xs"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-xl font-semibold">
                        {pkg.name}
                      </h3>
                      {pkg.highlighted && (
                        <span className="rounded-full bg-gold-500 px-2.5 py-0.5 text-[11px] font-bold text-white">
                          Best Value
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span
                        className={`font-serif text-3xl font-bold ${
                          pkg.highlighted ? "text-gold-400" : "text-navy-900"
                        }`}
                      >
                        {pkg.priceLabel}
                      </span>
                      <span
                        className={`text-xs ${
                          pkg.highlighted ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        / {pkg.billingCycle}
                      </span>
                    </div>

                    <p
                      className={`mt-1.5 text-xs font-semibold ${
                        pkg.highlighted ? "text-gold-300" : "text-gold-600"
                      }`}
                    >
                      {pkg.hoursIncluded === 1
                        ? "Pay-per-session rate: R170/hour"
                        : `${pkg.hoursIncluded} hours/month • ${pkg.effectiveHourlyRate}`}
                    </p>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        pkg.highlighted ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {pkg.description}
                    </p>

                    <ul
                      className={`mt-5 space-y-2.5 border-t pt-4 text-xs sm:text-sm ${
                        pkg.highlighted
                          ? "border-white/15 text-slate-200"
                          : "border-navy-900/10 text-slate-700"
                      }`}
                    >
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check
                            className={`h-4 w-4 shrink-0 mt-0.5 ${
                              pkg.highlighted ? "text-gold-400" : "text-gold-600"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <WhatsAppButton
                      label="Choose Package"
                      message={`Hello A+ Academy, I would like to enquire about the ${pkg.name} one-on-one package (${pkg.priceLabel} ${pkg.billingCycle}).`}
                      variant={pkg.highlighted ? "gold" : "primary"}
                      className="w-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Group tutoring */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                  Small-Group Tuition
                </p>
                <h2 className="font-serif text-3xl font-semibold text-navy-900">
                  Group Tutoring
                </h2>
              </div>
            </div>

            {groupPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="rounded-2xl border border-navy-900/10 bg-white p-8 shadow-xs grid gap-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-7 space-y-3">
                  <span className="inline-block rounded-full bg-cream-100 px-3 py-1 text-xs font-semibold text-navy-900">
                    8 Hours Per Month • R100/hour effective rate
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-900">
                    {pkg.name} — R800 per learner per month
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    {pkg.description}
                  </p>
                  <ul className="grid gap-2.5 sm:grid-cols-2 pt-2 text-sm text-slate-700">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className="h-4 w-4 text-gold-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                  <WhatsAppButton
                    label="Enquire About Group Tutoring"
                    message="Hello A+ Academy, I would like to enquire about Group Tutoring (R800 per learner per month, 8 hours per month)."
                    variant="gold"
                    className="w-full lg:w-auto"
                  />
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy-900/20 px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-cream-50 transition-colors w-full lg:w-auto"
                  >
                    <span>Submit Online Enquiry</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Summary comparison table */}
          <div className="rounded-2xl border border-navy-900/10 bg-white overflow-hidden shadow-xs">
            <div className="border-b border-navy-900/10 bg-cream-100/60 px-6 py-4">
              <h3 className="font-serif text-xl font-semibold text-navy-900">
                Package &amp; Rate Summary
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-navy-900/10 bg-cream-50 text-xs uppercase tracking-wider text-slate-600">
                  <tr>
                    <th className="px-6 py-3.5 font-semibold">Package</th>
                    <th className="px-6 py-3.5 font-semibold">Format</th>
                    <th className="px-6 py-3.5 font-semibold">Monthly Allocation</th>
                    <th className="px-6 py-3.5 font-semibold">Effective Rate</th>
                    <th className="px-6 py-3.5 font-semibold text-right">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-900/10">
                  {TUTORING_PACKAGES.map((pkg) => (
                    <tr key={pkg.id} className="hover:bg-cream-50/60">
                      <td className="px-6 py-4 font-semibold text-navy-900">
                        {pkg.name}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {pkg.type === "group" ? "Group" : "One-on-One"}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {pkg.hoursIncluded === 1
                          ? "Per session (1 hr+)"
                          : `${pkg.hoursIncluded} hours / month`}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {pkg.effectiveHourlyRate}
                      </td>
                      <td className="px-6 py-4 text-right font-semibold text-navy-900">
                        {pkg.priceLabel} {pkg.billingCycle}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
