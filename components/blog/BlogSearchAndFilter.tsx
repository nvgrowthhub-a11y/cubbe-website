"use client";

import React from "react";
import { Search } from "lucide-react";

interface BlogSearchAndFilterProps {
  categories: readonly string[];
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function BlogSearchAndFilter({
  categories,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}: BlogSearchAndFilterProps) {
  return (
    <div className="space-y-6 mb-12">
      {/* Search Input Bar (Matching Stitch search style) */}
      <div className="relative max-w-xl mx-auto shadow-sm group">
        <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-outline group-focus-within:text-primary transition-colors">
          <Search className="w-5 h-5" />
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search articles, topics, or clinical therapies..."
          className="w-full pl-12 pr-4 py-4 rounded-full border border-outline-variant/50 bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-300 text-sm md:text-base text-on-surface shadow-sm"
        />
      </div>

      {/* Category Pills */}
      <div className="py-2 border-y border-surface-variant/50 bg-background/90 backdrop-blur-md sticky top-[72px] z-30">
        <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-1 justify-start md:justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`whitespace-nowrap px-5 py-2 rounded-full font-bold text-xs md:text-sm transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-white shadow-sm"
                  : "bg-surface-container-low text-on-surface hover:bg-secondary-container hover:text-on-secondary-container"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
