"use client";

import Link from "next/link";
import { Calendar, DollarSign, Users, CheckCircle, AlertCircle, Bookmark, BookmarkCheck } from "lucide-react";

const categoryColors = {
  Merit: "bg-purple-100 text-purple-700",
  "Need-based": "bg-orange-100 text-orange-700",
  STEM: "bg-blue-100 text-blue-700",
  Government: "bg-indigo-100 text-indigo-700",
  Women: "bg-pink-100 text-pink-700",
  "Scam Alert": "bg-red-100 text-red-700",
};

export default function ScholarshipCard({ scholarship, isSaved, onSave }) {
  // Format amount in Indian Rupees (INR)
  const formattedAmount = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(scholarship.amount);

  const formattedDeadline = new Date(scholarship.deadline).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const isPastDeadline = new Date(scholarship.deadline) < new Date();

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <h3 className="font-bold text-slate-800 text-base leading-tight mb-1 line-clamp-2">
            {scholarship.name}
          </h3>
          <p className="text-slate-500 text-sm">{scholarship.organization}</p>
        </div>

        <button
          onClick={() => onSave(scholarship)}
          className={`p-2 rounded-lg transition-all flex-shrink-0 ${
            isSaved
              ? "bg-emerald-100 text-emerald-600 hover:bg-emerald-200"
              : "bg-slate-100 text-slate-500 hover:bg-slate-200"
          }`}
          aria-label={isSaved ? "Remove from saved" : "Save scholarship"}
          title={isSaved ? "Remove from saved" : "Save scholarship"}
        >
          {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2 bg-emerald-50 rounded-lg p-2.5">
          <DollarSign size={16} className="text-emerald-600" />
          <div>
            <p className="text-xs text-slate-500">Amount</p>
            <p className="font-bold text-emerald-700 text-sm">{formattedAmount}</p>
          </div>
        </div>

        <div className={`flex items-center gap-2 rounded-lg p-2.5 ${isPastDeadline ? "bg-red-50" : "bg-blue-50"}`}>
          <Calendar size={16} className={isPastDeadline ? "text-red-500" : "text-blue-600"} />
          <div>
            <p className="text-xs text-slate-500">Deadline</p>
            <p className={`font-semibold text-sm ${isPastDeadline ? "text-red-600" : "text-blue-700"}`}>
              {isPastDeadline ? "Closed" : formattedDeadline}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2">
        <Users size={15} className="text-slate-400 mt-0.5 flex-shrink-0" />
        <p className="text-slate-600 text-sm line-clamp-2">{scholarship.eligibility}</p>
      </div>

      <div className="flex items-center justify-between pt-1 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${categoryColors[scholarship.category] || "bg-slate-100 text-slate-600"}`}>
            {scholarship.category}
          </span>

          {scholarship.verified ? (
            <span className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
              <CheckCircle size={13} />
              Verified
            </span>
          ) : (
            <span className="flex items-center gap-1 text-xs text-amber-600 font-medium">
              <AlertCircle size={13} />
              Unverified
            </span>
          )}
        </div>

        <Link
          href={`/scholarships/${scholarship.id}`}
          className="text-sm font-semibold text-[#172554] hover:text-blue-700 transition-colors"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}
