import Link from "next/link";
import {
  Users,
  Inbox,
  Clock,
  CheckCircle2,
  Package,
  ArrowRight,
} from "lucide-react";
import { requireAdminPage } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Booking, Enquiry } from "@/types/database";

export default async function AdminOverviewPage() {
  await requireAdminPage();
  const supabase = await createServerSupabaseClient();

  const [
    studentsRes,
    newEnquiriesRes,
    pendingBookingsRes,
    confirmedBookingsRes,
    activePackagesRes,
    recentEnquiriesRes,
    upcomingBookingsRes,
  ] = await Promise.all([
    supabase.from("students").select("id", { count: "exact", head: true }),
    supabase
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "New"),
    supabase
      .from("bookings")
      .select("id", { count: "exact", head: true })
      .eq("status", "Pending"),
    supabase
      .from("bookings")
      .select("id", { count: "exact", head: true })
      .eq("status", "Confirmed"),
    supabase
      .from("tutoring_packages")
      .select("id", { count: "exact", head: true })
      .eq("is_active", true),
    supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("bookings")
      .select(
        "*, students(id, full_name, grade, hours_remaining), subjects(id, name, grade_range)"
      )
      .in("status", ["Pending", "Confirmed"])
      .order("scheduled_at", { ascending: true })
      .limit(5),
  ]);

  const stats = [
    {
      label: "Total Students",
      value: studentsRes.count ?? 0,
      icon: Users,
      href: "/admin/students",
    },
    {
      label: "New Enquiries",
      value: newEnquiriesRes.count ?? 0,
      icon: Inbox,
      href: "/admin/enquiries",
    },
    {
      label: "Pending Bookings",
      value: pendingBookingsRes.count ?? 0,
      icon: Clock,
      href: "/admin/bookings",
    },
    {
      label: "Confirmed Bookings",
      value: confirmedBookingsRes.count ?? 0,
      icon: CheckCircle2,
      href: "/admin/bookings",
    },
    {
      label: "Active Packages",
      value: activePackagesRes.count ?? 0,
      icon: Package,
      href: "/admin/packages",
    },
  ];

  const recentEnquiries = (recentEnquiriesRes.data ?? []) as Enquiry[];
  const upcomingBookings = (upcomingBookingsRes.data ?? []) as Booking[];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-navy-900">
          Administrator Overview
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Live summary of students, incoming enquiries, bookings, and tutoring packages.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-xs hover:border-gold-500/60 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {stat.label}
                </span>
                <Icon className="h-4 w-4 text-gold-600" aria-hidden="true" />
              </div>
              <p className="mt-3 font-serif text-3xl font-bold text-navy-900">
                {stat.value}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-semibold text-navy-900">
              Recent Enquiries
            </h2>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600 hover:underline"
            >
              <span>Manage all</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          {recentEnquiries.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              No enquiries recorded yet.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentEnquiries.map((enq) => (
                <li
                  key={enq.id}
                  className="py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="font-semibold text-navy-900">{enq.full_name}</p>
                    <p className="text-xs text-slate-500">
                      {enq.grade} • {enq.subject_name} ({enq.preferred_package})
                    </p>
                  </div>
                  <span className="rounded-full bg-cream-100 px-2.5 py-1 text-xs font-semibold text-navy-900">
                    {enq.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-semibold text-navy-900">
              Upcoming Sessions
            </h2>
            <Link
              href="/admin/bookings"
              className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600 hover:underline"
            >
              <span>Manage all</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          {upcomingBookings.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              No upcoming bookings scheduled.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {upcomingBookings.map((booking) => (
                <li
                  key={booking.id}
                  className="py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="font-semibold text-navy-900">
                      {booking.students?.full_name ?? "Student"}
                    </p>
                    <p className="text-xs text-slate-500">
                      {new Date(booking.scheduled_at).toLocaleString("en-ZA")} •{" "}
                      {booking.duration_hours}h
                    </p>
                  </div>
                  <span className="rounded-full bg-cream-100 px-2.5 py-1 text-xs font-semibold text-navy-900">
                    {booking.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
