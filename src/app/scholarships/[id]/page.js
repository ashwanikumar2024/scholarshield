"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import scholarships from "@/data/scholarships";
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  Users,
  CheckCircle,
  AlertCircle,
  FileText,
  Globe,
  Bookmark,
  BookmarkCheck,
  ClipboardList,
} from "lucide-react";

export default function ScholarshipDetailPage() {
  // Dynamic route parameter [id] from URL (e.g. /scholarships/1)
  const params = useParams();
  const router = useRouter();

  const scholarship = scholarships.find((s) => s.id === params.id);
  const [isSaved, setIsSaved] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(null);
  const [loginNotice, setLoginNotice] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        setIsLoggedIn(!!data.user);
        if (data.user) {
          return fetch("/api/saved")
            .then((res) => res.json())
            .then((savedData) => {
              if (savedData.saved) {
                setIsSaved(savedData.saved.some((s) => s.id === params.id));
              }
            });
        }
      })
      .catch(() => setIsLoggedIn(false));
  }, [params.id]);

  const handleSave = async () => {
    if (!isLoggedIn) {
      setLoginNotice(true);
      return;
    }

    if (isSaved) {
      await fetch(`/api/saved?id=${encodeURIComponent(scholarship.id)}`, { method: "DELETE" });
      setIsSaved(false);
    } else {
      await fetch("/api/saved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scholarship }),
      });
      setIsSaved(true);
    }
  };

  if (!scholarship) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">🔍</div>
        <h2 className="text-2xl font-bold text-slate-800 mb-3">Scholarship Not Found</h2>
        <p className="text-slate-500 mb-6">
          The scholarship with ID &quot;{params.id}&quot; does not exist.
        </p>
        <Link
          href="/scholarships"
          className="bg-[#172554] text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-900 transition-colors"
        >
          Back to Scholarships
        </Link>
      </div>
    );
  }

  const formattedAmount = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(scholarship.amount);

  const formattedDeadline = new Date(scholarship.deadline).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const isPastDeadline = new Date(scholarship.deadline) < new Date();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm font-medium"
        >
          <ArrowLeft size={18} />
          Back to Scholarships
        </button>
      </div>

      {loginNotice && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 text-center flex flex-col sm:flex-row items-center justify-center gap-3">
          <p className="text-blue-700 text-sm">
            🔒 Please sign in to save scholarships to your account.
          </p>
          <Link
            href="/login"
            className="bg-[#172554] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-900 transition-colors"
          >
            Sign In
          </Link>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div className="flex-1">
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full mb-3">
              {scholarship.category}
            </span>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
              {scholarship.name}
            </h1>

            <p className="text-slate-500 text-base flex items-center gap-2">
              <Globe size={16} />
              {scholarship.organization}
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-3">
            {scholarship.verified ? (
              <span className="flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-semibold text-sm">
                <CheckCircle size={16} />
                Verified
              </span>
            ) : (
              <span className="flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full font-semibold text-sm">
                <AlertCircle size={16} />
                Not Verified
              </span>
            )}

            <button
              onClick={handleSave}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                isSaved
                  ? "bg-emerald-500 text-white hover:bg-emerald-600"
                  : "border-2 border-[#172554] text-[#172554] hover:bg-blue-50"
              }`}
            >
              {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
              {isSaved ? "Saved" : "Save Scholarship"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-emerald-50 rounded-xl p-4">
            <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
              <DollarSign size={14} className="text-emerald-600" />
              Award Amount
            </div>
            <div className="font-bold text-emerald-700 text-xl">{formattedAmount}</div>
          </div>

          <div className={`${isPastDeadline ? "bg-red-50" : "bg-blue-50"} rounded-xl p-4`}>
            <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
              <Calendar size={14} className={isPastDeadline ? "text-red-500" : "text-blue-600"} />
              Application Deadline
            </div>
            <div className={`font-bold text-sm ${isPastDeadline ? "text-red-600" : "text-blue-700"}`}>
              {isPastDeadline ? "⚠️ Deadline Passed" : formattedDeadline}
            </div>
          </div>

          <div className="bg-purple-50 rounded-xl p-4 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
              <Users size={14} className="text-purple-600" />
              Eligibility
            </div>
            <div className="font-semibold text-purple-700 text-sm">{scholarship.eligibility}</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
        <h2 className="font-bold text-slate-800 text-lg mb-3 flex items-center gap-2">
          <FileText size={20} className="text-[#172554]" />
          About This Scholarship
        </h2>
        <p className="text-slate-600 leading-relaxed">{scholarship.description}</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
        <h2 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
          <ClipboardList size={20} className="text-[#172554]" />
          Required Documents
        </h2>
        <ul className="space-y-2">
          {scholarship.requiredDocuments.map((doc, index) => (
            <li key={index} className="flex items-center gap-3 text-slate-600">
              <span className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                {index + 1}
              </span>
              {doc}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
        <h2 className="font-bold text-slate-800 text-lg mb-3 flex items-center gap-2">
          <CheckCircle size={20} className="text-[#172554]" />
          How to Apply
        </h2>
        <p className="text-slate-600 leading-relaxed">{scholarship.howToApply}</p>

        <div className="mt-5 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-sm text-blue-700">
            <strong>Official Website:</strong>{" "}
            <span className="font-mono text-blue-600">{scholarship.website}</span>
          </p>
          <p className="text-xs text-blue-500 mt-1">
            Always visit the official website directly to apply. Never trust third-party links.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {scholarship.tags.map((tag) => (
          <span key={tag} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm">
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/scholarships"
          className="flex-1 text-center border-2 border-[#172554] text-[#172554] py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
        >
          ← Back to All Scholarships
        </Link>
        <Link
          href="/verify"
          className="flex-1 text-center bg-[#172554] text-white py-3 rounded-xl font-semibold hover:bg-blue-900 transition-colors"
        >
          🛡️ Verify This Scholarship
        </Link>
      </div>
    </div>
  );
}
