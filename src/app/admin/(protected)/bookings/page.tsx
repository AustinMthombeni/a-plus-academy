import { requireAdminPage } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { BookingsManager } from "@/components/admin/BookingsManager";
import type { Booking, Student, Subject } from "@/types/database";

export default async function AdminBookingsPage() {
  await requireAdminPage();
  const supabase = await createServerSupabaseClient();

  const [bookingsRes, studentsRes, subjectsRes] = await Promise.all([
    supabase
      .from("bookings")
      .select(
        "*, students(id, full_name, grade, hours_remaining), subjects(id, name, grade_range), profiles(id, full_name)"
      )
      .order("scheduled_at", { ascending: true }),
    supabase
      .from("students")
      .select("*")
      .eq("is_active", true)
      .order("full_name", { ascending: true }),
    supabase
      .from("subjects")
      .select("*")
      .eq("is_active", true)
      .order("name", { ascending: true }),
  ]);

  return (
    <BookingsManager
      initialBookings={(bookingsRes.data ?? []) as Booking[]}
      students={(studentsRes.data ?? []) as Student[]}
      subjects={(subjectsRes.data ?? []) as Subject[]}
    />
  );
}
