"use client";

import React, { useState } from "react";
import { videosData, VideoItem } from "@/lib/videos";
import VideoModal from "./VideoModal";
import { Play, Clock, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  "All",
  "Parent Tips",
  "Therapy Sessions",
  "Child Activities",
  "Educational",
  "Center Updates",
] as const;

export default function VideoGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const filteredVideos = activeCategory === "All"
    ? videosData
    : videosData.filter((v) => v.category === activeCategory);

  return (
    <>
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2 rounded-full text-xs md:text-sm font-bold transition-all duration-300 ${
              activeCategory === category
                ? "bg-primary text-white shadow-sm"
                : "bg-surface-container-low text-on-surface hover:bg-secondary-container hover:text-on-secondary-container"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Videos Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredVideos.map((video) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={video.id}
              onClick={() => setSelectedVideo(video)}
              className="glass-card rounded-3xl overflow-hidden cursor-pointer group hover:shadow-xl transition-all duration-300 border border-outline-variant/30 flex flex-col"
            >
              {/* Thumbnail Container */}
              <div className="h-52 relative overflow-hidden bg-zinc-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-primary transition-all duration-300 pl-1">
                    <Play className="w-6 h-6 fill-current" />
                  </div>
                </div>

                {/* Top Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="bg-surface-container-lowest/90 backdrop-blur-sm text-primary text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                    {video.category}
                  </span>
                  {video.type === "instagram" && (
                    <span className="bg-[#E1306C] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                      Reel
                    </span>
                  )}
                </div>

                {/* Duration */}
                {video.duration && (
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-[11px] font-semibold px-2 py-0.5 rounded flex items-center gap-1 backdrop-blur-sm">
                    <Clock className="w-3 h-3" />
                    <span>{video.duration}</span>
                  </div>
                )}
              </div>

              {/* Text Info */}
              <div className="p-5 bg-surface-container-lowest flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base font-manrope text-on-surface mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {video.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                    {video.description}
                  </p>
                </div>

                <div className="pt-4 mt-3 border-t border-surface-variant flex items-center justify-between text-xs text-outline font-semibold">
                  <span>{video.date}</span>
                  <span className="text-primary group-hover:underline flex items-center gap-1">
                    Watch Video →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Video Lightbox Modal */}
      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </>
  );
}
