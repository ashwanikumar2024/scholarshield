"use client";

import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";

export default function AdminLogsPage() {
  const [logs, setLogs] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [action, setAction] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadLogs = useCallback(async (actionFilter, statusFilter, pageNum) => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (actionFilter) params.set("action", actionFilter);
      if (statusFilter) params.set("status", statusFilter);
      params.set("page", String(pageNum));

      const res = await fetch(`/api/admin/logs?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to load logs.");
        setLoading(false);
        return;
      }

      setLogs(data.logs);
      setTotalPages(data.totalPages);
    } catch {
      setError("Failed to load logs.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLogs(action, status, page);
  }, [page, action, status, loadLogs]);

  const handleFilterChange = (setter) => (e) => {
    setter(e.target.value);
    setPage(1);
  };

  const handleExport = () => {
    const params = new URLSearchParams();
    if (action) params.set("action", action);
    if (status) params.set("status", status);
    window.location.href = `/api/admin/logs/export?${params.toString()}`;
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1">Activity Logs</h1>
      <p className="text-sm text-slate-500 mb-6">Signup and login history across ScholarShield.</p>

      <div className="mb-4 flex gap-3 items-center">
        <select
          value={action}
          onChange={handleFilterChange(setAction)}
          className="px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
        >
          <option value="">All Actions</option>
          <option value="SIGNUP">Signup</option>
          <option value="LOGIN">Login</option>
        </select>

        <select
          value={status}
          onChange={handleFilterChange(setStatus)}
          className="px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
        >
          <option value="">All Statuses</option>
          <option value="SUCCESS">Success</option>
          <option value="FAILED">Failed</option>
        </select>

        <button
          type="button"
          onClick={handleExport}
          title="Export logs as CSV"
          className="flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <Download size={15} />
          Export
        </button>
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wide">
              <th className="text-left px-5 py-3 font-semibold">Email</th>
              <th className="text-left px-5 py-3 font-semibold">Action</th>
              <th className="text-left px-5 py-3 font-semibold">Status</th>
              <th className="text-left px-5 py-3 font-semibold">User Agent</th>
              <th className="text-left px-5 py-3 font-semibold">When</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={5} className="px-5 py-6 text-center text-slate-400">
                  Loading...
                </td>
              </tr>
            )}
            {!loading && logs.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-6 text-center text-slate-400">
                  No activity found.
                </td>
              </tr>
            )}
            {!loading &&
              logs.map((log) => (
                <tr key={log.id} className="border-t border-slate-100">
                  <td className="px-5 py-3 font-medium text-slate-700">{log.email}</td>
                  <td className="px-5 py-3 text-slate-600">{log.action}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        log.status === "SUCCESS"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-500 max-w-xs truncate" title={log.user_agent}>
                    {log.user_agent || "—"}
                  </td>
                  <td className="px-5 py-3 text-slate-500">
                    {new Date(log.logged_in_at).toLocaleString()}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-4">
        <p className="text-xs text-slate-500">
          Page {page} of {totalPages}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
            className="p-2 bg-white border border-slate-200 rounded-lg disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
            className="p-2 bg-white border border-slate-200 rounded-lg disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
