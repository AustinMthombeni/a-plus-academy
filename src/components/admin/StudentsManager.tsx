"use client";

import { useState, FormEvent } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import { GRADE_OPTIONS } from "@/data/academy";
import type { Student, TutoringPackage } from "@/types/database";

interface StudentsManagerProps {
  initialStudents: Student[];
  packages: TutoringPackage[];
}

interface StudentFormState {
  full_name: string;
  grade: string;
  parent_name: string;
  parent_phone: string;
  parent_email: string;
  package_id: string;
  hours_allocated: string;
  hours_used: string;
  notes: string;
}

const EMPTY_FORM: StudentFormState = {
  full_name: "",
  grade: "Grade 10",
  parent_name: "",
  parent_phone: "",
  parent_email: "",
  package_id: "",
  hours_allocated: "0",
  hours_used: "0",
  notes: "",
};

export function StudentsManager({
  initialStudents,
  packages,
}: StudentsManagerProps) {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<StudentFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
    setShowForm(true);
  }

  function openEdit(student: Student) {
    setEditingId(student.id);
    setForm({
      full_name: student.full_name,
      grade: student.grade,
      parent_name: student.parent_name,
      parent_phone: student.parent_phone,
      parent_email: student.parent_email ?? "",
      package_id: student.package_id ?? "",
      hours_allocated: String(student.hours_allocated),
      hours_used: String(student.hours_used),
      notes: student.notes ?? "",
    });
    setError(null);
    setShowForm(true);
  }

  function handlePackageChange(packageId: string) {
    const selected = packages.find((p) => p.id === packageId);
    setForm((prev) => ({
      ...prev,
      package_id: packageId,
      hours_allocated:
        selected?.hours_included !== null && selected?.hours_included !== undefined && !editingId
          ? String(selected.hours_included)
          : prev.hours_allocated,
    }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      full_name: form.full_name,
      grade: form.grade,
      parent_name: form.parent_name,
      parent_phone: form.parent_phone,
      parent_email: form.parent_email || null,
      package_id: form.package_id || null,
      hours_allocated: Number(form.hours_allocated),
      hours_used: Number(form.hours_used),
      notes: form.notes || null,
    };

    try {
      const res = await fetch(
        editingId ? `/api/admin/students/${editingId}` : "/api/admin/students",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = (await res.json()) as { student?: Student; error?: string };
      if (!res.ok || !data.student) {
        setError(data.error ?? "Failed to save student.");
        return;
      }

      if (editingId) {
        setStudents((prev) =>
          prev.map((s) => (s.id === editingId ? data.student! : s))
        );
      } else {
        setStudents((prev) => [data.student!, ...prev]);
      }
      setShowForm(false);
    } catch {
      setError("Network error while saving student.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/students/${id}`, { method: "DELETE" });
    if (res.ok) {
      setStudents((prev) => prev.filter((s) => s.id !== id));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-navy-900">
            Student Management
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage enrolled learners, parent contacts, tutoring packages, and hours remaining.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Student</span>
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-navy-900/15 bg-white p-6 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-navy-900">
              {editingId ? "Edit Student" : "Add New Student"}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              aria-label="Close form"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Student Full Name *
              </label>
              <input
                type="text"
                required
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Grade *
              </label>
              <select
                value={form.grade}
                onChange={(e) => setForm({ ...form, grade: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                {GRADE_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Tutoring Package
              </label>
              <select
                value={form.package_id}
                onChange={(e) => handlePackageChange(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">No package assigned</option>
                {packages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name} (R{pkg.price_amount} {pkg.billing_cycle})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Parent / Guardian Name *
              </label>
              <input
                type="text"
                required
                value={form.parent_name}
                onChange={(e) => setForm({ ...form, parent_name: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Parent Phone *
              </label>
              <input
                type="tel"
                required
                value={form.parent_phone}
                onChange={(e) => setForm({ ...form, parent_phone: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Parent Email
              </label>
              <input
                type="email"
                value={form.parent_email}
                onChange={(e) => setForm({ ...form, parent_email: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Hours Allocated
              </label>
              <input
                type="number"
                step="0.5"
                min="0"
                required
                value={form.hours_allocated}
                onChange={(e) =>
                  setForm({ ...form, hours_allocated: e.target.value })
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Hours Used
              </label>
              <input
                type="number"
                step="0.5"
                min="0"
                required
                value={form.hours_used}
                onChange={(e) => setForm({ ...form, hours_used: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1">
                Notes
              </label>
              <input
                type="text"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-navy-900 px-5 py-2 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
            >
              {saving ? "Saving..." : editingId ? "Save Changes" : "Create Student"}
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
                <th className="px-5 py-3.5 font-semibold">Parent Contact</th>
                <th className="px-5 py-3.5 font-semibold">Package</th>
                <th className="px-5 py-3.5 font-semibold">Hours Left</th>
                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-slate-500">
                    No students added yet.
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id} className="hover:bg-cream-50/50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-navy-900">
                        {student.full_name}
                      </p>
                      <p className="text-xs text-slate-500">{student.grade}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-navy-900">{student.parent_name}</p>
                      <p className="text-xs text-slate-500">
                        {student.parent_phone}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-slate-700">
                      {student.tutoring_packages?.name ?? "Unassigned"}
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center rounded-full bg-cream-100 px-2.5 py-1 text-xs font-semibold text-navy-900">
                        {student.hours_remaining}h / {student.hours_allocated}h
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => openEdit(student)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-navy-900 hover:bg-slate-100"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(student.id)}
                        className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Delete</span>
                      </button>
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
