"use client";

import React, { useState } from "react";
import { galleryData, GalleryItem } from "@/lib/galleryData";
import LightboxModal from "./LightboxModal";
import { ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Sensory Gym", "Therapy Rooms", "Clinic Spaces", "Child Activities"] as const;

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems = activeCategory === "All"
    ? galleryData
    : galleryData.filter((item) => item.category === activeCategory);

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

      {/* Gallery Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="glass-card rounded-3xl overflow-hidden cursor-pointer group hover:shadow-xl transition-all duration-300 border border-outline-variant/30 flex flex-col"
            >
              <div className="h-60 relative overflow-hidden bg-surface-container-high">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 text-primary flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                    <ZoomIn className="w-6 h-6" />
                  </div>
                </div>

                <div className="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-sm text-primary text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                  {item.category}
                </div>
              </div>

              <div className="p-5 bg-surface-container-lowest flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base font-manrope text-on-surface mb-1 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="text-[11px] font-bold text-primary pt-3 block">
                  Click to view full photo →
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <LightboxModal
        item={selectedItem}
        items={filteredItems}
        onClose={() => setSelectedItem(null)}
        onSelect={(item) => setSelectedItem(item)}
      />
    </>
  );
}
