import { requireAdminPage } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { SubjectsManager } from "@/components/admin/SubjectsManager";
import type { Subject } from "@/types/database";

export default async function AdminSubjectsPage() {
  await requireAdminPage();
  const supabase = await createServerSupabaseClient();

  const { data } = await supabase
    .from("subjects")
    .select("*")
    .order("grade_range", { ascending: true })
    .order("name", { ascending: true });

  return <SubjectsManager initialSubjects={(data ?? []) as Subject[]} />;
}
