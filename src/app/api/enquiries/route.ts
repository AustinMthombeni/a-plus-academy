import { NextResponse } from "next/server";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { validateEnquiryInput } from "@/lib/validation";

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Enquiry service is not configured yet. Please reach out on WhatsApp (082 735 3407).",
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const validated = validateEnquiryInput(body);
  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("enquiries").insert({
    full_name: validated.data.full_name,
    phone: validated.data.phone,
    email: validated.data.email,
    grade: validated.data.grade,
    subject_name: validated.data.subject_name,
    preferred_package: validated.data.preferred_package,
    message: validated.data.message,
    status: "New",
  });

  if (error) {
    return NextResponse.json(
      { error: "Unable to save enquiry right now. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
