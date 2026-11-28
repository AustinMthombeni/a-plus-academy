"use client";

import { useState, FormEvent } from "react";
import { Plus } from "lucide-react";
import { GRADE_RANGES } from "@/lib/validation";
import type { GradeRange, Subject } from "@/types/database";

interface SubjectsManagerProps {
  initialSubjects: Subject[];
}

export function SubjectsManager({ initialSubjects }: SubjectsManagerProps) {
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [name, setName] = useState("");
  const [gradeRange, setGradeRange] = useState<GradeRange>("Grades 10–12");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/subjects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, grade_range: gradeRange, description }),
      });
      const data = (await res.json()) as { subject?: Subject };
      if (res.ok && data.subject) {
        setSubjects((prev) => [...prev, data.subject!]);
        setName("");
        setDescription("");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleGradeRangeChange(id: string, nextRange: GradeRange) {
    const res = await fetch("/api/admin/subjects", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, grade_range: nextRange }),
    });
    const data = (await res.json()) as { subject?: Subject };
    if (res.ok && data.subject) {
      setSubjects((prev) => prev.map((s) => (s.id === id ? data.subject! : s)));
    }
  }

  async function toggleActive(subject: Subject) {
    const res = await fetch("/api/admin/subjects", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: subject.id, is_active: !subject.is_active }),
    });
    const data = (await res.json()) as { subject?: Subject };
    if (res.ok && data.subject) {
      setSubjects((prev) =>
        prev.map((s) => (s.id === subject.id ? data.subject! : s))
      );
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-navy-900">
          Subject Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Add subjects, update descriptions, and assign subjects to grade ranges.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-xs space-y-4"
      >
        <h2 className="font-serif text-xl font-semibold text-navy-900">
          Add Subject
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Subject name (e.g. Accounting)"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <select
            value={gradeRange}
            onChange={(e) => setGradeRange(e.target.value as GradeRange)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            {GRADE_RANGES.map((gr) => (
              <option key={gr} value={gr}>
                {gr}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short curriculum description"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{saving ? "Adding..." : "Add Subject"}</span>
        </button>
      </form>

      <div className="rounded-2xl border border-navy-900/10 bg-white shadow-xs overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-cream-50 text-xs uppercase tracking-wider text-slate-600">
            <tr>
              <th className="px-5 py-3.5 font-semibold">Subject</th>
              <th className="px-5 py-3.5 font-semibold">Grade Range</th>
              <th className="px-5 py-3.5 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {subjects.map((subject) => (
              <tr key={subject.id}>
                <td className="px-5 py-4">
                  <p className="font-semibold text-navy-900">{subject.name}</p>
                  <p className="text-xs text-slate-500">{subject.description}</p>
                </td>
                <td className="px-5 py-4">
                  <select
                    value={subject.grade_range}
                    onChange={(e) =>
                      handleGradeRangeChange(
                        subject.id,
                        e.target.value as GradeRange
                      )
                    }
                    className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-navy-900"
                  >
                    {GRADE_RANGES.map((gr) => (
                      <option key={gr} value={gr}>
                        {gr}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-5 py-4">
                  <button
                    type="button"
                    onClick={() => toggleActive(subject)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      subject.is_active
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-slate-100 text-slate-600 border border-slate-200"
                    }`}
                  >
                    {subject.is_active ? "Active" : "Inactive"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
