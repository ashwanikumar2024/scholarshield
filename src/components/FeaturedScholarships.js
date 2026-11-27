"use client";

import { useState, useEffect } from "react";
import ScholarshipCard from "./ScholarshipCard";

export default function FeaturedScholarships({ scholarships }) {
  const [savedIds, setSavedIds] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("savedScholarships");
    if (stored) {
      setSavedIds(JSON.parse(stored).map((s) => s.id));
    }
  }, []);

  const handleSave = (scholarship) => {
    const stored = localStorage.getItem("savedScholarships");
    const current = stored ? JSON.parse(stored) : [];
    const isAlreadySaved = current.some((s) => s.id === scholarship.id);
    const updated = isAlreadySaved
      ? current.filter((s) => s.id !== scholarship.id)
      : [...current, scholarship];
    localStorage.setItem("savedScholarships", JSON.stringify(updated));
    setSavedIds(updated.map((s) => s.id));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
      {scholarships.map((scholarship) => (
        <ScholarshipCard
          key={scholarship.id}
          scholarship={scholarship}
          isSaved={savedIds.includes(scholarship.id)}
          onSave={handleSave}
        />
      ))}
    </div>
  );
}
