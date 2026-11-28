"use client";

import { useState, FormEvent } from "react";
import { Plus, X, CheckCircle2 } from "lucide-react";
import { BOOKING_STATUSES } from "@/lib/validation";
import type { Booking, BookingStatus, Student, Subject } from "@/types/database";

interface BookingsManagerProps {
  initialBookings: Booking[];
  students: Student[];
  subjects: Subject[];
}

export function BookingsManager({
  initialBookings,
  students,
  subjects,
}: BookingsManagerProps) {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [showCreate, setShowCreate] = useState(false);
  const [studentId, setStudentId] = useState(students[0]?.id ?? "");
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [scheduledAt, setScheduledAt] = useState("");
  const [durationHours, setDurationHours] = useState("1");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCreate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: studentId,
          subject_id: subjectId || null,
          scheduled_at: new Date(scheduledAt).toISOString(),
          duration_hours: Number(durationHours),
          status: "Confirmed",
          notes: notes || null,
        }),
      });
      const data = (await res.json()) as { booking?: Booking; error?: string };
      if (!res.ok || !data.booking) {
        setError(data.error ?? "Failed to create booking.");
        return;
      }
      setBookings((prev) => [...prev, data.booking!]);
      setShowCreate(false);
      setNotes("");
    } catch {
      setError("Network error while creating booking.");
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusUpdate(id: string, status: BookingStatus) {
    const res = await fetch("/api/admin/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    const data = (await res.json()) as { booking?: Booking };
    if (res.ok && data.booking) {
      setBookings((prev) => prev.map((b) => (b.id === id ? data.booking! : b)));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-navy-900">
            Booking Management
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Schedule tutoring sessions, update booking statuses, and track student hours left.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Create Booking</span>
        </button>
      </div>

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border border-navy-900/15 bg-white p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-navy-900">
              Schedule New Session
            </h2>
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Student *
              </label>
              <select
                required
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">Select student</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.full_name} ({s.hours_remaining}h left)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Subject
              </label>
              <select
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">General</option>
                {subjects.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.name} ({sub.grade_range})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Date &amp; Time *
              </label>
              <input
                type="datetime-local"
                required
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Duration (Hours) *
              </label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                max="8"
                required
                value={durationHours}
                onChange={(e) => setDurationHours(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1">
              Session Notes
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional topic or preparation note"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-navy-900 px-5 py-2 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
            >
              {saving ? "Scheduling..." : "Create Booking"}
            </button>
          </div>
        </form>
      )}

      <div className="rounded-2xl border border-navy-900/10 bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-cream-50 text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Student</th>
                <th className="px-5 py-3.5 font-semibold">Subject</th>
                <th className="px-5 py-3.5 font-semibold">Scheduled</th>
                <th className="px-5 py-3.5 font-semibold">Hours Left</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-slate-500">
                    No bookings found.
                  </td>
                </tr>
              ) : (
                bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-cream-50/50">
                    <td className="px-5 py-4 font-semibold text-navy-900">
                      {booking.students?.full_name ?? "Student"}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {booking.subjects?.name ?? "General"}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {new Date(booking.scheduled_at).toLocaleString("en-ZA")} (
                      {booking.duration_hours}h)
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-cream-100 px-2.5 py-1 text-xs font-semibold text-navy-900">
                        {booking.students?.hours_remaining ?? 0}h
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={booking.status}
                        onChange={(e) =>
                          handleStatusUpdate(
                            booking.id,
                            e.target.value as BookingStatus
                          )
                        }
                        className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900"
                      >
                        {BOOKING_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-5 py-4 text-right">
                      {booking.status !== "Cancelled" && (
                        <button
                          type="button"
                          onClick={() => handleStatusUpdate(booking.id, "Cancelled")}
                          className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Cancel</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
