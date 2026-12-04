"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Users, UserPlus, CheckCircle2, XCircle } from "lucide-react";

function StatCard({ label, value, icon: Icon, tint }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${tint}`}>
        <Icon size={20} />
      </div>
      <div>
        <p className="text-2xl font-bold text-slate-800">{value}</p>
        <p className="text-xs text-slate-500 font-medium">{label}</p>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((res) => res.json())
      .then((d) => {
        if (d.error) setError(d.error);
        else setData(d);
      })
      .catch(() => setError("Failed to load dashboard data."));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1">Dashboard</h1>
      <p className="text-sm text-slate-500 mb-6">Overview of ScholarShield users and activity.</p>

      {error && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      {!data && !error && <p className="text-sm text-slate-500">Loading...</p>}

      {data && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              label="Total Users"
              value={data.totals.totalUsers}
              icon={Users}
              tint="bg-blue-50 text-blue-600"
            />
            <StatCard
              label="New Users (7 days)"
              value={data.totals.newUsersLast7Days}
              icon={UserPlus}
              tint="bg-emerald-50 text-emerald-600"
            />
            <StatCard
              label="Successful Logins"
              value={data.totals.successfulLogins}
              icon={CheckCircle2}
              tint="bg-emerald-50 text-emerald-600"
            />
            <StatCard
              label="Failed Logins"
              value={data.totals.failedLogins}
              icon={XCircle}
              tint="bg-red-50 text-red-600"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-slate-800 text-sm">Recent Signups</h2>
                <Link href="/admin/users" className="text-xs font-medium text-emerald-600 hover:underline">
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {data.recentSignups.length === 0 && (
                  <p className="text-sm text-slate-400">No signups yet.</p>
                )}
                {data.recentSignups.map((u) => (
                  <div key={u.id} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-medium text-slate-700">{u.full_name}</p>
                      <p className="text-xs text-slate-400">{u.email}</p>
                    </div>
                    <p className="text-xs text-slate-400">
                      {new Date(u.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-slate-800 text-sm">Recent Activity</h2>
                <Link href="/admin/logs" className="text-xs font-medium text-emerald-600 hover:underline">
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {data.recentActivity.length === 0 && (
                  <p className="text-sm text-slate-400">No activity yet.</p>
                )}
                {data.recentActivity.map((log) => (
                  <div key={log.id} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-medium text-slate-700">{log.email}</p>
                      <p className="text-xs text-slate-400">{log.action}</p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        log.status === "SUCCESS"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {log.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
