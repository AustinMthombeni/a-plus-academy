import { requireAdminPage } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { EnquiriesManager } from "@/components/admin/EnquiriesManager";
import type { Enquiry } from "@/types/database";

export default async function AdminEnquiriesPage() {
  await requireAdminPage();
  const supabase = await createServerSupabaseClient();

  const { data } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  return <EnquiriesManager initialEnquiries={(data ?? []) as Enquiry[]} />;
}
