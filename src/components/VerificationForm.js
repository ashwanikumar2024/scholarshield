"use client";

import { useState } from "react";
import { Shield, Info } from "lucide-react";

export default function VerificationForm({ onVerify }) {
  const [formData, setFormData] = useState({
    scholarshipName: "",
    organizationName: "",
    websiteURL: "",
    description: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Prevent page reload and require scholarship & organization names
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (!formData.scholarshipName || !formData.organizationName) {
      return;
    }

    onVerify(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-xl p-4">
        <Info size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
        <p className="text-blue-700 text-sm">
          <strong>Educational Tool:</strong> This is a rule-based demonstration for academic purposes.
          Results are NOT official scholarship verification. Always research independently.
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Scholarship Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.scholarshipName}
          onChange={(e) => handleChange("scholarshipName", e.target.value)}
          placeholder="e.g., National Excellence Scholarship 2026"
          className={`w-full px-4 py-3 border rounded-xl bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-shadow ${
            submitted && !formData.scholarshipName
              ? "border-red-400 bg-red-50"
              : "border-slate-200"
          }`}
        />
        {submitted && !formData.scholarshipName && (
          <p className="text-red-500 text-xs mt-1">Scholarship name is required</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Organization Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.organizationName}
          onChange={(e) => handleChange("organizationName", e.target.value)}
          placeholder="e.g., National Education Foundation"
          className={`w-full px-4 py-3 border rounded-xl bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-shadow ${
            submitted && !formData.organizationName
              ? "border-red-400 bg-red-50"
              : "border-slate-200"
          }`}
        />
        {submitted && !formData.organizationName && (
          <p className="text-red-500 text-xs mt-1">Organization name is required</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Official Website URL
        </label>
        <input
          type="text"
          value={formData.websiteURL}
          onChange={(e) => handleChange("websiteURL", e.target.value)}
          placeholder="e.g., https://www.organization.org"
          className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-shadow"
        />
        <p className="text-slate-400 text-xs mt-1">Leave blank if no website was provided</p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
          Scholarship Description / Details
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Paste the full scholarship description, email content, or any details you received about this scholarship..."
          rows={5}
          className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none transition-shadow"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-[#172554] hover:bg-blue-900 text-white font-bold py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 text-base"
      >
        <Shield size={20} />
        Verify Scholarship
      </button>
    </form>
  );
}
