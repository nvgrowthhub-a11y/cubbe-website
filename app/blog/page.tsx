"use client";

import React, { useState } from "react";
import PageHero from "@/components/common/PageHero";
import FeaturedPost from "@/components/blog/FeaturedPost";
import BlogCard from "@/components/blog/BlogCard";
import BlogSearchAndFilter from "@/components/blog/BlogSearchAndFilter";
import FindUsMap from "@/components/home/FindUsMap";
import { blogPosts } from "@/lib/blogData";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  "All Posts",
  "Child Care",
  "Adult Mental Health",
  "Parenting",
  "Corporate Wellness",
] as const;

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All Posts");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const featuredPost = blogPosts.find((p) => p.featured) || blogPosts[0];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === "All Posts" || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PageHero
        badge="Clinical Insights & Stories"
        title="Insights & Stories"
        subtitle="Explore the latest clinical thinking on neurodevelopmental health, emotional wellness, and actionable guidance for families and individuals."
        breadcrumbs={[{ label: "Blogs & Posts" }]}
      />

      <section className="pb-20 px-gutter max-w-container-max mx-auto">
        {/* Search & Category Filter */}
        <BlogSearchAndFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Featured Post (Only show if on 'All Posts' and no search filter) */}
        {activeCategory === "All Posts" && searchQuery === "" && (
          <FeaturedPost post={featuredPost} />
        )}

        {/* Latest Articles Section Header */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-2xl font-bold font-manrope text-primary">
              {activeCategory === "All Posts" ? "Latest Articles" : `${activeCategory} Articles`}
            </h3>
            <p className="text-xs text-on-surface-variant">
              Showing {filteredPosts.length} clinical article{filteredPosts.length === 1 ? "" : "s"}
            </p>
          </div>
        </div>

        {/* Articles Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-3xl p-12 text-center max-w-md mx-auto my-8">
            <p className="text-base font-bold text-primary mb-2">No articles found</p>
            <p className="text-xs text-on-surface-variant mb-4">
              Try adjusting your search terms or selecting a different category.
            </p>
            <button
              onClick={() => {
                setActiveCategory("All Posts");
                setSearchQuery("");
              }}
              className="text-xs font-bold text-primary underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <FindUsMap />
    </>
  );
}
