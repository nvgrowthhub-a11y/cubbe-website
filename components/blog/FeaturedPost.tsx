"use client";

import React from "react";
import Link from "next/link";
import { BlogPost } from "@/lib/blogData";
import { Clock, ArrowRight } from "lucide-react";

interface FeaturedPostProps {
  post: BlogPost;
}

export default function FeaturedPost({ post }: FeaturedPostProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 glass-card rounded-3xl overflow-hidden border border-outline-variant/40 shadow-lg hover:shadow-xl transition-shadow duration-300 mb-14">
      {/* Image Area (Span 7) */}
      <div className="lg:col-span-7 h-72 sm:h-96 lg:h-auto relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden" />
      </div>

      {/* Content Area (Span 5) */}
      <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-center bg-surface-container-lowest">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 bg-cube-blue/10 text-cube-blue rounded-full font-bold text-[10px] uppercase tracking-wider">
            Featured
          </span>
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-bold text-[10px] uppercase tracking-wider">
            {post.category}
          </span>
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-manrope text-primary mb-3 hover:text-primary-container transition-colors leading-tight">
            {post.title}
          </h2>
        </Link>

        <p className="text-sm text-on-surface-variant mb-6 line-clamp-3 leading-relaxed">
          {post.excerpt}
        </p>

        {/* Author & Read Time */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-surface-variant">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold text-xs">
              {post.author.avatar}
            </div>
            <div>
              <p className="text-xs font-bold text-on-surface">{post.author.name}</p>
              <p className="text-[11px] text-outline flex items-center gap-1">
                <span>{post.date}</span>
                <span>•</span>
                <span className="flex items-center gap-0.5"><Clock className="w-3 h-3" /> {post.readTime}</span>
              </p>
            </div>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary hover:text-white text-primary flex items-center justify-center transition-colors"
            aria-label="Read featured article"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
