import { requireAdminPage } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { PackagesManager } from "@/components/admin/PackagesManager";
import type { TutoringPackage } from "@/types/database";

export default async function AdminPackagesPage() {
  await requireAdminPage();
  const supabase = await createServerSupabaseClient();

  const { data } = await supabase
    .from("tutoring_packages")
    .select("*")
    .order("price_amount", { ascending: true });

  return (
    <PackagesManager initialPackages={(data ?? []) as TutoringPackage[]} />
  );
}
