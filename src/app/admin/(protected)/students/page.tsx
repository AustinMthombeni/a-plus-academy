import { requireAdminPage } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { StudentsManager } from "@/components/admin/StudentsManager";
import type { Student, TutoringPackage } from "@/types/database";

export default async function AdminStudentsPage() {
  await requireAdminPage();
  const supabase = await createServerSupabaseClient();

  const [studentsRes, packagesRes] = await Promise.all([
    supabase
      .from("students")
      .select("*, tutoring_packages(id, name, package_type, hours_included)")
      .order("created_at", { ascending: false }),
    supabase
      .from("tutoring_packages")
      .select("*")
      .order("price_amount", { ascending: true }),
  ]);

  return (
    <StudentsManager
      initialStudents={(studentsRes.data ?? []) as Student[]}
      packages={(packagesRes.data ?? []) as TutoringPackage[]}
    />
  );
}
