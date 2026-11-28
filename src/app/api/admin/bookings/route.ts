import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { BOOKING_STATUSES } from "@/lib/validation";
import type { BookingStatus } from "@/types/database";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("bookings")
    .select(
      "*, students(id, full_name, grade, hours_remaining), subjects(id, name, grade_range), profiles(id, full_name)"
    )
    .order("scheduled_at", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ bookings: data });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = (await request.json().catch(() => null)) as {
    student_id?: string;
    subject_id?: string | null;
    tutor_id?: string | null;
    scheduled_at?: string;
    duration_hours?: number;
    status?: BookingStatus;
    notes?: string | null;
  } | null;

  if (!body?.student_id || !body.scheduled_at) {
    return NextResponse.json(
      { error: "Student and scheduled date/time are required." },
      { status: 400 }
    );
  }

  const duration = Number(body.duration_hours ?? 1);
  if (Number.isNaN(duration) || duration <= 0 || duration > 8) {
    return NextResponse.json(
      { error: "Duration must be between 0.5 and 8 hours." },
      { status: 400 }
    );
  }

  const status: BookingStatus =
    body.status && BOOKING_STATUSES.includes(body.status)
      ? body.status
      : "Pending";

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("bookings")
    .insert({
      student_id: body.student_id,
      subject_id: body.subject_id || null,
      tutor_id: body.tutor_id || auth.staff.userId,
      scheduled_at: body.scheduled_at,
      duration_hours: duration,
      status,
      notes: body.notes?.trim() || null,
    })
    .select(
      "*, students(id, full_name, grade, hours_remaining), subjects(id, name, grade_range), profiles(id, full_name)"
    )
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ booking: data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = (await request.json().catch(() => null)) as {
    id?: string;
    status?: BookingStatus;
    notes?: string | null;
  } | null;

  if (!body?.id || !body.status || !BOOKING_STATUSES.includes(body.status)) {
    return NextResponse.json(
      { error: "Valid booking id and status are required." },
      { status: 400 }
    );
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("bookings")
    .update({
      status: body.status,
      ...(body.notes !== undefined ? { notes: body.notes } : {}),
    })
    .eq("id", body.id)
    .select(
      "*, students(id, full_name, grade, hours_remaining), subjects(id, name, grade_range), profiles(id, full_name)"
    )
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ booking: data });
}
