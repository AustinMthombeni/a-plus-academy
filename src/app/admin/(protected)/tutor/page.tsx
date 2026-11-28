import { requireStaffPage } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  TutorWorkspace,
  type LearnerHoursSummary,
} from "@/components/admin/TutorWorkspace";
import type { LessonRecord, Subject } from "@/types/database";

export default async function TutorWorkspacePage() {
  await requireStaffPage();
  const supabase = await createServerSupabaseClient();

  const [learnersRes, subjectsRes, lessonsRes] = await Promise.all([
    supabase
      .from("students")
      .select("id, full_name, grade, hours_allocated, hours_used, hours_remaining")
      .eq("is_active", true)
      .order("full_name", { ascending: true }),
    supabase
      .from("subjects")
      .select("*")
      .eq("is_active", true)
      .order("name", { ascending: true }),
    supabase
      .from("lessons")
      .select(
        "*, students(id, full_name, grade, hours_remaining), subjects(id, name), profiles(id, full_name)"
      )
      .order("lesson_date", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  return (
    <TutorWorkspace
      initialLearners={(learnersRes.data ?? []) as LearnerHoursSummary[]}
      subjects={(subjectsRes.data ?? []) as Subject[]}
      initialLessons={(lessonsRes.data ?? []) as LessonRecord[]}
    />
  );
}
