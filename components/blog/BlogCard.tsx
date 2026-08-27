"use client";

import React from "react";
import Link from "next/link";
import { BlogPost } from "@/lib/blogData";
import { Clock, ArrowRight } from "lucide-react";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="glass-card rounded-3xl overflow-hidden flex flex-col group hover:-translate-y-1.5 transition-all duration-300 hover:shadow-xl border border-outline-variant/30 bg-surface-container-lowest">
      {/* Image Banner */}
      <Link href={`/blog/${post.slug}`} className="h-52 relative overflow-hidden block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-2.5 py-1 bg-surface-container-lowest/90 backdrop-blur-sm text-primary rounded-full font-bold text-[10px] uppercase tracking-wider shadow-sm">
            {post.category}
          </span>
        </div>
      </Link>

      {/* Post Details */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <Link href={`/blog/${post.slug}`}>
            <h3 className="text-lg font-bold font-manrope text-on-surface mb-2 group-hover:text-primary transition-colors leading-snug line-clamp-2">
              {post.title}
            </h3>
          </Link>
          <p className="text-xs md:text-sm text-on-surface-variant mb-4 line-clamp-2 leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        {/* Footer Meta */}
        <div className="mt-auto pt-4 border-t border-surface-variant flex items-center justify-between text-outline text-xs">
          <span>{post.date}</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
        </div>
      </div>
    </article>
  );
}
