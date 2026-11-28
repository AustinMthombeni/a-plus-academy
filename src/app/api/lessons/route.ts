import { NextResponse } from "next/server";
import { requireStaffApi } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { validateLessonInput } from "@/lib/validation";

export async function GET() {
  const auth = await requireStaffApi();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("lessons")
    .select(
      "*, students(id, full_name, grade, hours_remaining), subjects(id, name), profiles(id, full_name)"
    )
    .order("lesson_date", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ lessons: data });
}

export async function POST(request: Request) {
  const auth = await requireStaffApi();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = await request.json().catch(() => null);
  const validated = validateLessonInput(body);
  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.rpc("record_lesson", {
    p_student_id: validated.data.student_id,
    p_subject_id: validated.data.subject_id,
    p_hours_taught: validated.data.hours_taught,
    p_topic_covered: validated.data.topic_covered,
    p_lesson_date:
      validated.data.lesson_date || new Date().toISOString().slice(0, 10),
    p_booking_id: validated.data.booking_id,
    p_notes: validated.data.notes,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ lesson: data }, { status: 201 });
}
