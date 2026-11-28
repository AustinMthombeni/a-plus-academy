import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { ENQUIRY_STATUSES } from "@/lib/validation";
import type { EnquiryStatus } from "@/types/database";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ enquiries: data });
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = (await request.json().catch(() => null)) as {
    id?: string;
    status?: EnquiryStatus;
    admin_notes?: string | null;
  } | null;

  if (!body?.id || !body.status || !ENQUIRY_STATUSES.includes(body.status)) {
    return NextResponse.json(
      { error: "Valid enquiry id and status are required." },
      { status: 400 }
    );
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("enquiries")
    .update({
      status: body.status,
      ...(body.admin_notes !== undefined ? { admin_notes: body.admin_notes } : {}),
    })
    .eq("id", body.id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ enquiry: data });
}
