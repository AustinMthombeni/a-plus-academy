import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("tutoring_packages")
    .select("*")
    .order("price_amount", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ packages: data });
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = (await request.json().catch(() => null)) as {
    id?: string;
    name?: string;
    description?: string;
    price_amount?: number;
    is_active?: boolean;
  } | null;

  if (!body?.id) {
    return NextResponse.json(
      { error: "Package id is required." },
      { status: 400 }
    );
  }

  const updates: Record<string, unknown> = {};
  if (body.name !== undefined) updates.name = body.name.trim();
  if (body.description !== undefined)
    updates.description = body.description.trim();
  if (body.price_amount !== undefined) {
    const price = Number(body.price_amount);
    if (Number.isNaN(price) || price < 0) {
      return NextResponse.json(
        { error: "Price must be 0 or greater." },
        { status: 400 }
      );
    }
    updates.price_amount = price;
  }
  if (body.is_active !== undefined) updates.is_active = Boolean(body.is_active);

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("tutoring_packages")
    .update(updates)
    .eq("id", body.id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ package: data });
}
