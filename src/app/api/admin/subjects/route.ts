import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { GRADE_RANGES } from "@/lib/validation";
import type { GradeRange } from "@/types/database";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("subjects")
    .select("*")
    .order("grade_range", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ subjects: data });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = (await request.json().catch(() => null)) as {
    name?: string;
    grade_range?: GradeRange;
    description?: string;
  } | null;

  if (
    !body?.name?.trim() ||
    !body.grade_range ||
    !GRADE_RANGES.includes(body.grade_range)
  ) {
    return NextResponse.json(
      { error: "Subject name and valid grade range are required." },
      { status: 400 }
    );
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("subjects")
    .insert({
      name: body.name.trim(),
      grade_range: body.grade_range,
      description: body.description?.trim() ?? "",
      is_active: true,
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ subject: data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = (await request.json().catch(() => null)) as {
    id?: string;
    name?: string;
    grade_range?: GradeRange;
    description?: string;
    is_active?: boolean;
  } | null;

  if (!body?.id) {
    return NextResponse.json(
      { error: "Subject id is required." },
      { status: 400 }
    );
  }

  const updates: Record<string, unknown> = {};
  if (body.name !== undefined) updates.name = body.name.trim();
  if (body.grade_range !== undefined) {
    if (!GRADE_RANGES.includes(body.grade_range)) {
      return NextResponse.json(
        { error: "Invalid grade range." },
        { status: 400 }
      );
    }
    updates.grade_range = body.grade_range;
  }
  if (body.description !== undefined)
    updates.description = body.description.trim();
  if (body.is_active !== undefined) updates.is_active = Boolean(body.is_active);

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("subjects")
    .update(updates)
    .eq("id", body.id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ subject: data });
}
