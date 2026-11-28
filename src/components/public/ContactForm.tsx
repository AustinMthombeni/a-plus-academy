"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, Send, AlertCircle } from "lucide-react";
import { GRADE_OPTIONS, SUBJECTS, TUTORING_PACKAGES } from "@/data/academy";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

const UNIQUE_SUBJECTS = Array.from(new Set(SUBJECTS.map((s) => s.name)));

export function ContactForm() {
  const [parentOrStudentName, setParentOrStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [grade, setGrade] = useState("");
  const [subject, setSubject] = useState("");
  const [preferredPackage, setPreferredPackage] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: parentOrStudentName,
          phone,
          email: email || null,
          grade,
          subject_name: subject,
          preferred_package: preferredPackage,
          message,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setError(
          payload.error ||
            "Could not submit your enquiry. Please try again or contact us on WhatsApp."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        "Network error while submitting your enquiry. Please try again or message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappSummary = `Hello A+ Academy, my name is ${
    parentOrStudentName || "a parent/learner"
  }. I would like to enquire about ${subject || "tutoring"} (${
    grade || "High School"
  }) — preferred package: ${preferredPackage || "To be discussed"}.`;

  if (submitted) {
    return (
      <div className="rounded-2xl border border-gold-500/40 bg-cream-50 p-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-gold-400">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-navy-900">
          Enquiry Received
        </h3>
        <p className="text-sm leading-relaxed text-slate-600 max-w-md mx-auto">
          Thank you,{" "}
          <span className="font-semibold text-navy-900">{parentOrStudentName}</span>.
          Your enquiry has been saved and our team will respond shortly. For an
          immediate reply, you can also continue on WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <WhatsAppButton
            label="Continue on WhatsApp"
            message={whatsappSummary}
            variant="gold"
          />
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage("");
            }}
            className="rounded-lg border border-navy-900/20 bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-cream-100 transition-colors"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-sm font-semibold text-navy-900 mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={parentOrStudentName}
            onChange={(e) => setParentOrStudentName(e.target.value)}
            placeholder="Parent or learner name"
            className="w-full rounded-lg border border-navy-900/15 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-sm font-semibold text-navy-900 mb-1.5"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 082 123 4567"
            className="w-full rounded-lg border border-navy-900/15 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-sm font-semibold text-navy-900 mb-1.5"
          >
            Email Address
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full rounded-lg border border-navy-900/15 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-grade"
            className="block text-sm font-semibold text-navy-900 mb-1.5"
          >
            Learner Grade *
          </label>
          <select
            id="enquiry-grade"
            required
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="w-full rounded-lg border border-navy-900/15 bg-white px-4 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
          >
            <option value="">Select grade</option>
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-subject"
            className="block text-sm font-semibold text-navy-900 mb-1.5"
          >
            Subject *
          </label>
          <select
            id="enquiry-subject"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-lg border border-navy-900/15 bg-white px-4 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
          >
            <option value="">Select subject</option>
            {UNIQUE_SUBJECTS.map((subj) => (
              <option key={subj} value={subj}>
                {subj}
              </option>
            ))}
            <option value="Other (Specify in message)">
              Other (Specify in message)
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-package"
            className="block text-sm font-semibold text-navy-900 mb-1.5"
          >
            Preferred Tutoring Package *
          </label>
          <select
            id="enquiry-package"
            required
            value={preferredPackage}
            onChange={(e) => setPreferredPackage(e.target.value)}
            className="w-full rounded-lg border border-navy-900/15 bg-white px-4 py-2.5 text-sm text-navy-900 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
          >
            <option value="">Select package</option>
            {TUTORING_PACKAGES.map((pkg) => (
              <option key={pkg.id} value={pkg.name}>
                {pkg.name} — {pkg.priceLabel} {pkg.billingCycle}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-sm font-semibold text-navy-900 mb-1.5"
        >
          Message &amp; Learning Goals *
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about the learner's current goals, upcoming exams, or preferred days for tutoring..."
          className="w-full rounded-lg border border-navy-900/15 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-navy-800 disabled:opacity-60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
      </button>
    </form>
  );
}
