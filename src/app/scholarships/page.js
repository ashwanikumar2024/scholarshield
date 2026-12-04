"use client";

import { useState, useEffect } from "react";
import scholarships from "@/data/scholarships";
import ScholarshipCard from "@/components/ScholarshipCard";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import SectionHeading from "@/components/SectionHeading";
import { BookOpen, SlidersHorizontal } from "lucide-react";
import Link from "next/link";

export default function ScholarshipsPage() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [savedIds, setSavedIds] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(null); // null = unknown yet
  const [loginNotice, setLoginNotice] = useState(false);

  // Load the current user's saved scholarships from their account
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
                setSavedIds(savedData.saved.map((s) => s.id));
              }
            });
        }
      })
      .catch(() => setIsLoggedIn(false));
  }, []);

  const handleSave = async (scholarship) => {
    if (!isLoggedIn) {
      setLoginNotice(true);
      return;
    }

    const isAlreadySaved = savedIds.includes(scholarship.id);

    if (isAlreadySaved) {
      await fetch(`/api/saved?id=${encodeURIComponent(scholarship.id)}`, { method: "DELETE" });
      setSavedIds((prev) => prev.filter((id) => id !== scholarship.id));
    } else {
      await fetch("/api/saved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scholarship }),
      });
      setSavedIds((prev) => [...prev, scholarship.id]);
    }
  };

  // Filter by category, then search query, then sort
  const filteredScholarships = scholarships
    .filter((s) => {
      if (selectedCategory === "All") return true;
      return s.category === selectedCategory;
    })
    .filter((s) => {
      const text = searchText.toLowerCase();
      if (!text) return true;
      return (
        s.name.toLowerCase().includes(text) ||
        s.organization.toLowerCase().includes(text) ||
        s.eligibility.toLowerCase().includes(text) ||
        s.category.toLowerCase().includes(text)
      );
    })
    .sort((a, b) => {
      if (sortBy === "amount-high") return b.amount - a.amount;
      if (sortBy === "amount-low") return a.amount - b.amount;
      if (sortBy === "deadline") return new Date(a.deadline) - new Date(b.deadline);
      return 0;
    });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <SectionHeading
        title="Browse Scholarships"
        subtitle="Explore sample scholarship opportunities. All data is demo data for educational purposes."
      />

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-center">
        <p className="text-amber-700 text-sm">
          📚 <strong>Demo Data:</strong> These scholarships are sample data created for this academic project.
          They are not real listings.
        </p>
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

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-8 space-y-4">
        <SearchBar
          value={searchText}
          onChange={setSearchText}
          placeholder="Search by name, organization, or eligibility..."
        />

        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />

          <div className="flex items-center gap-2 flex-shrink-0">
            <SlidersHorizontal size={16} className="text-slate-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="default">Default Order</option>
              <option value="amount-high">Amount: High to Low</option>
              <option value="amount-low">Amount: Low to High</option>
              <option value="deadline">Earliest Deadline</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-5">
        <BookOpen size={18} className="text-slate-500" />
        <p className="text-slate-600 text-sm">
          Showing <strong>{filteredScholarships.length}</strong> of {scholarships.length} scholarships
          {selectedCategory !== "All" && ` in "${selectedCategory}"`}
          {searchText && ` matching "${searchText}"`}
        </p>
      </div>

      {filteredScholarships.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredScholarships.map((scholarship) => (
            <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
              isSaved={savedIds.includes(scholarship.id)}
              onSave={handleSave}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="text-xl font-bold text-slate-700 mb-2">No scholarships found</h3>
          <p className="text-slate-500 mb-6">
            Try adjusting your search or clearing the filters.
          </p>
          <button
            onClick={() => {
              setSearchText("");
              setSelectedCategory("All");
              setSortBy("default");
            }}
            className="bg-[#172554] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-900 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
