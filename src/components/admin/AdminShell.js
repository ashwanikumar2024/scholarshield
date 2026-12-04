"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Users, ScrollText, LogOut, ShieldCheck } from "lucide-react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/logs", label: "Activity Logs", icon: ScrollText },
];

export default function AdminShell({ adminEmail, children }) {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (href) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-[80vh] flex">
      <aside className="w-60 bg-[#172554] text-white flex flex-col shrink-0">
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/10">
          <ShieldCheck className="text-emerald-400" size={24} />
          <div className="leading-tight">
            <p className="font-bold text-sm">ScholarShield</p>
            <p className="text-[10px] text-blue-300 uppercase tracking-widest">Admin</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-white/15 text-white"
                    : "text-blue-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-white/10">
          {adminEmail && (
            <p className="px-3 text-xs text-blue-300 mb-2 truncate">{adminEmail}</p>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-blue-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 bg-slate-50 px-6 py-6 overflow-x-auto">{children}</main>
    </div>
  );
}
