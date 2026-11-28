import { requireStaffPage } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export const instant = false;

export default async function ProtectedAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const staff = await requireStaffPage();

  return <AdminShell profile={staff.profile}>{children}</AdminShell>;
}
