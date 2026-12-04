import { redirect } from "next/navigation";
import { getAdminSessionUser } from "@/lib/adminAuth";
import AdminShell from "@/components/admin/AdminShell";

export default async function AdminProtectedLayout({ children }) {
  const admin = await getAdminSessionUser();

  if (!admin) {
    redirect("/admin/login");
  }

  return <AdminShell adminEmail={admin.email}>{children}</AdminShell>;
}
