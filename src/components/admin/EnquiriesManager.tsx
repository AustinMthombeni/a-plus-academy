"use client";

import { useState } from "react";
import { ENQUIRY_STATUSES } from "@/lib/validation";
import type { Enquiry, EnquiryStatus } from "@/types/database";

interface EnquiriesManagerProps {
  initialEnquiries: Enquiry[];
}

export function EnquiriesManager({ initialEnquiries }: EnquiriesManagerProps) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function handleStatusChange(id: string, status: EnquiryStatus) {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = (await res.json()) as { enquiry?: Enquiry };
      if (res.ok && data.enquiry) {
        setEnquiries((prev) =>
          prev.map((item) => (item.id === id ? data.enquiry! : item))
        );
      }
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-navy-900">
          Enquiry Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Review incoming website enquiries and track conversion status.
        </p>
      </div>

      <div className="space-y-4">
        {enquiries.length === 0 ? (
          <div className="rounded-2xl border border-navy-900/10 bg-white p-10 text-center text-sm text-slate-500">
            No enquiries submitted yet.
          </div>
        ) : (
          enquiries.map((enquiry) => (
            <div
              key={enquiry.id}
              className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-xs flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-serif text-xl font-semibold text-navy-900">
                    {enquiry.full_name}
                  </h2>
                  <span className="rounded-full bg-cream-100 px-2.5 py-0.5 text-xs font-semibold text-navy-900">
                    {enquiry.grade}
                  </span>
                  <span className="rounded-full bg-cream-100 px-2.5 py-0.5 text-xs font-semibold text-gold-600">
                    {enquiry.subject_name}
                  </span>
                </div>

                <p className="text-xs text-slate-500">
                  Phone: <span className="font-medium text-navy-900">{enquiry.phone}</span>
                  {enquiry.email ? ` • Email: ${enquiry.email}` : ""} • Package:{" "}
                  <span className="font-medium text-navy-900">
                    {enquiry.preferred_package}
                  </span>
                </p>

                <p className="text-sm text-slate-700 leading-relaxed pt-1">
                  {enquiry.message}
                </p>

                <p className="text-xs text-slate-400">
                  Submitted {new Date(enquiry.created_at).toLocaleString("en-ZA")}
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-2">
                <label className="text-xs font-semibold text-slate-600">
                  Status:
                </label>
                <select
                  value={enquiry.status}
                  disabled={updatingId === enquiry.id}
                  onChange={(e) =>
                    handleStatusChange(enquiry.id, e.target.value as EnquiryStatus)
                  }
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-navy-900"
                >
                  {ENQUIRY_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
