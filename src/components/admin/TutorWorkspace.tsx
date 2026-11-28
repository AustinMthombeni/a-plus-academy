"use client";

import { useState, FormEvent } from "react";
import { ClipboardCheck, CheckCircle2, AlertCircle } from "lucide-react";
import type { LessonRecord, Subject } from "@/types/database";

export interface LearnerHoursSummary {
  id: string;
  full_name: string;
  grade: string;
  hours_allocated: number;
  hours_used: number;
  hours_remaining: number;
}

interface TutorWorkspaceProps {
  initialLearners: LearnerHoursSummary[];
  subjects: Subject[];
  initialLessons: LessonRecord[];
}

export function TutorWorkspace({
  initialLearners,
  subjects,
  initialLessons,
}: TutorWorkspaceProps) {
  const [learners, setLearners] = useState<LearnerHoursSummary[]>(initialLearners);
  const [lessons, setLessons] = useState<LessonRecord[]>(initialLessons);
  const [studentId, setStudentId] = useState(initialLearners[0]?.id ?? "");
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [lessonDate, setLessonDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [hoursTaught, setHoursTaught] = useState("1");
  const [topicCovered, setTopicCovered] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleRecordLesson(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);

    const hours = Number(hoursTaught);
    try {
      const res = await fetch("/api/lessons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: studentId,
          subject_id: subjectId || null,
          lesson_date: lessonDate,
          hours_taught: hours,
          topic_covered: topicCovered,
          notes: notes || null,
        }),
      });
      const data = (await res.json()) as {
        lesson?: LessonRecord;
        error?: string;
      };

      if (!res.ok || !data.lesson) {
        setError(data.error ?? "Could not record lesson.");
        return;
      }

      const learner = learners.find((l) => l.id === studentId);
      const subject = subjects.find((s) => s.id === subjectId);

      setLearners((prev) =>
        prev.map((l) =>
          l.id === studentId
            ? {
                ...l,
                hours_used: Number((l.hours_used + hours).toFixed(2)),
                hours_remaining: Math.max(
                  Number((l.hours_remaining - hours).toFixed(2)),
                  0
                ),
              }
            : l
        )
      );

      setLessons((prev) => [
        {
          ...data.lesson!,
          students: learner
            ? {
                id: learner.id,
                full_name: learner.full_name,
                grade: learner.grade,
                hours_remaining: Math.max(learner.hours_remaining - hours, 0),
              }
            : null,
          subjects: subject ? { id: subject.id, name: subject.name } : null,
        },
        ...prev,
      ]);

      setTopicCovered("");
      setNotes("");
      setSuccess("Lesson recorded and learner remaining hours updated.");
    } catch {
      setError("Network error while recording lesson.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-navy-900">
          Tutor Workspace
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Record completed lessons and view how many tutoring hours each learner has remaining.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Record a Lesson Form */}
        <form
          onSubmit={handleRecordLesson}
          className="lg:col-span-5 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <ClipboardCheck
              className="h-5 w-5 text-gold-600"
              aria-hidden="true"
            />
            <h2 className="font-serif text-xl font-semibold text-navy-900">
              Record a Lesson
            </h2>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-xs text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-start gap-2 rounded-lg bg-emerald-50 px-3 py-2.5 text-xs text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{success}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1">
              Learner *
            </label>
            <select
              required
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">Select learner</option>
              {learners.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.full_name} ({l.grade}) — {l.hours_remaining}h left
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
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
                Lesson Date *
              </label>
              <input
                type="date"
                required
                value={lessonDate}
                onChange={(e) => setLessonDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1">
              Hours Taught *
            </label>
            <input
              type="number"
              step="0.5"
              min="0.5"
              max="8"
              required
              value={hoursTaught}
              onChange={(e) => setHoursTaught(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1">
              Topic Covered *
            </label>
            <input
              type="text"
              required
              value={topicCovered}
              onChange={(e) => setTopicCovered(e.target.value)}
              placeholder="e.g. Quadratic Equations & Factorisation"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy-900 mb-1">
              Lesson Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Homework assigned or areas to revise next"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || learners.length === 0}
            className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
          >
            {submitting ? "Recording..." : "Record Lesson"}
          </button>
        </form>

        {/* Learner Hours Remaining */}
        <div className="lg:col-span-7 rounded-2xl border border-navy-900/10 bg-white shadow-xs overflow-hidden">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="font-serif text-xl font-semibold text-navy-900">
              Learner Hours Remaining
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-cream-50 text-xs uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-5 py-3 font-semibold">Learner</th>
                  <th className="px-5 py-3 font-semibold">Allocated</th>
                  <th className="px-5 py-3 font-semibold">Used</th>
                  <th className="px-5 py-3 font-semibold text-right">
                    Hours Left
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {learners.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-slate-500">
                      No active learners available.
                    </td>
                  </tr>
                ) : (
                  learners.map((learner) => (
                    <tr key={learner.id}>
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-navy-900">
                          {learner.full_name}
                        </p>
                        <p className="text-xs text-slate-500">{learner.grade}</p>
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {learner.hours_allocated}h
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {learner.hours_used}h
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                            learner.hours_remaining <= 1
                              ? "bg-amber-50 text-amber-800 border border-amber-200"
                              : "bg-cream-100 text-navy-900"
                          }`}
                        >
                          {learner.hours_remaining}h
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Lesson Log */}
      <div className="rounded-2xl border border-navy-900/10 bg-white shadow-xs overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="font-serif text-xl font-semibold text-navy-900">
            Recent Recorded Lessons
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-cream-50 text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th className="px-5 py-3 font-semibold">Date</th>
                <th className="px-5 py-3 font-semibold">Learner</th>
                <th className="px-5 py-3 font-semibold">Subject</th>
                <th className="px-5 py-3 font-semibold">Topic Covered</th>
                <th className="px-5 py-3 font-semibold text-right">Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {lessons.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-slate-500">
                    No lessons recorded yet.
                  </td>
                </tr>
              ) : (
                lessons.map((lesson) => (
                  <tr key={lesson.id}>
                    <td className="px-5 py-3.5 text-slate-600">
                      {lesson.lesson_date}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-navy-900">
                      {lesson.students?.full_name ?? "Learner"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">
                      {lesson.subjects?.name ?? "General"}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">
                      {lesson.topic_covered}
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-navy-900">
                      {lesson.hours_taught}h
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
