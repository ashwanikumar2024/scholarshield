"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ScholarshipCard from "@/components/ScholarshipCard";
import { Bookmark, Trash2, ArrowRight, LogIn } from "lucide-react";

export default function SavedPage() {
  const [savedScholarships, setSavedScholarships] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(null); // null = checking
  const [loading, setLoading] = useState(true);

  // Load saved scholarships from the logged-in user's account
  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        setIsLoggedIn(!!data.user);
        if (data.user) {
          return fetch("/api/saved")
            .then((res) => res.json())
            .then((savedData) => {
              setSavedScholarships(savedData.saved || []);
            });
        }
      })
      .catch(() => setIsLoggedIn(false))
      .finally(() => setLoading(false));
  }, []);

  const handleRemove = async (scholarship) => {
    await fetch(`/api/saved?id=${encodeURIComponent(scholarship.id)}`, { method: "DELETE" });
    setSavedScholarships((prev) => prev.filter((s) => s.id !== scholarship.id));
  };

  const handleClearAll = async () => {
    if (confirm("Are you sure you want to remove all saved scholarships?")) {
      await fetch("/api/saved", { method: "DELETE" });
      setSavedScholarships([]);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center">
        <p className="text-slate-400 text-sm">Loading...</p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="text-6xl mb-5">🔒</div>
        <h3 className="text-xl font-bold text-slate-700 mb-3">Sign In Required</h3>
        <p className="text-slate-500 mb-8 text-sm leading-relaxed">
          Saved scholarships are tied to your account. Please sign in to view and manage them.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 bg-[#172554] hover:bg-blue-900 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors"
        >
          <LogIn size={18} />
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#172554] mb-2 flex items-center gap-3">
            <Bookmark size={28} className="text-emerald-500" />
            Saved Scholarships
          </h1>
          <p className="text-slate-500">
            {savedScholarships.length > 0
              ? `You have saved ${savedScholarships.length} scholarship${savedScholarships.length !== 1 ? "s" : ""}.`
              : "Save scholarships to keep track of them here."}
          </p>
        </div>

        {savedScholarships.length > 0 && (
          <button
            onClick={handleClearAll}
            className="flex items-center gap-2 text-red-500 border border-red-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
          >
            <Trash2 size={16} />
            Clear All
          </button>
        )}
      </div>

      {savedScholarships.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedScholarships.map((scholarship) => (
            <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
              isSaved={true}
              onSave={handleRemove}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="text-6xl mb-5">🔖</div>
          <h3 className="text-xl font-bold text-slate-700 mb-3">No Saved Scholarships</h3>
          <p className="text-slate-500 mb-8 max-w-md mx-auto text-sm leading-relaxed">
            Browse scholarships and click the bookmark icon to save them here.
            Your saved scholarships are tied to your account and will be available on any device you sign in from.
          </p>
          <Link
            href="/scholarships"
            className="inline-flex items-center gap-2 bg-[#172554] hover:bg-blue-900 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors"
          >
            Browse Scholarships
            <ArrowRight size={18} />
          </Link>
        </div>
      )}

      {savedScholarships.length > 0 && (
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
          <p className="text-amber-700 text-sm">
            💡 <strong>Tip:</strong> Saved scholarships are linked to your ScholarShield account.
            Sign in from any device to see the same saved list.
          </p>
        </div>
      )}
    </div>
  );
}
