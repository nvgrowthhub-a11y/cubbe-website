"use client";

import React, { useEffect } from "react";
import { VideoItem } from "@/lib/videos";
import { X, Play, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export default function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && video) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative max-w-3xl w-full bg-surface-container-lowest rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-surface-variant bg-surface-container-low/80">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/10 px-2.5 py-0.5 rounded-full">
                {video.category}
              </span>
              <span className="text-xs text-outline">{video.date}</span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-outline hover:text-on-surface transition-colors"
              aria-label="Close video player"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Video Player Area */}
          <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
            {video.type === "youtube" ? (
              <iframe
                src={`${video.videoUrl}?autoplay=1&rel=0`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : video.type === "mp4" ? (
              <video
                src={video.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            ) : (
              /* Instagram Reel Embed / Interactive Video simulation */
              <div className="relative w-full h-full flex items-center justify-center bg-zinc-900 p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="max-h-full max-w-full object-contain rounded-xl opacity-80"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-center p-6 text-white">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white mb-3 shadow-xl animate-pulse">
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </div>
                  <p className="font-bold text-base max-w-md mb-2">{video.title}</p>
                  <p className="text-xs text-zinc-300 max-w-sm">Video Stream Ready. (Connect your real YouTube / Instagram Reel URL in lib/videos.ts)</p>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="p-6 bg-surface-container-lowest">
            <h3 className="text-xl font-bold font-manrope text-primary mb-2">
              {video.title}
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {video.description}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
