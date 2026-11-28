import { redirect } from "next/navigation";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { Profile, UserRole } from "@/types/database";

export interface AuthenticatedStaff {
  userId: string;
  profile: Profile;
}

export function canAccessAdminFeatures(role: UserRole): boolean {
  return role === "admin";
}

export function canRecordLessons(role: UserRole): boolean {
  return role === "admin" || role === "tutor";
}

export async function getCurrentStaff(): Promise<AuthenticatedStaff | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .eq("is_active", true)
    .single<Profile>();

  if (!profile) {
    return null;
  }

  return {
    userId: user.id,
    profile,
  };
}

export async function requireStaffPage(): Promise<AuthenticatedStaff> {
  const staff = await getCurrentStaff();
  if (!staff) {
    redirect("/admin/login");
  }
  return staff;
}

export async function requireAdminPage(): Promise<AuthenticatedStaff> {
  const staff = await requireStaffPage();
  if (!canAccessAdminFeatures(staff.profile.role)) {
    redirect("/admin/tutor");
  }
  return staff;
}

export async function requireStaffApi(): Promise<
  | { ok: true; staff: AuthenticatedStaff }
  | { ok: false; status: 401 | 403 | 503; error: string }
> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      status: 503,
      error: "Supabase environment variables are not configured.",
    };
  }

  const staff = await getCurrentStaff();
  if (!staff) {
    return { ok: false, status: 401, error: "Authentication required." };
  }

  return { ok: true, staff };
}

export async function requireAdminApi(): Promise<
  | { ok: true; staff: AuthenticatedStaff }
  | { ok: false; status: 401 | 403 | 503; error: string }
> {
  const result = await requireStaffApi();
  if (!result.ok) {
    return result;
  }
  if (!canAccessAdminFeatures(result.staff.profile.role)) {
    return {
      ok: false,
      status: 403,
      error: "Administrator privileges are required for this action.",
    };
  }
  return result;
}
