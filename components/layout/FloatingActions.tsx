"use client";

import React, { useState, useEffect } from "react";
import { siteConfig } from "@/lib/siteConfig";
import { useAppointmentModal } from "../appointment/AppointmentModalContext";
import { MessageCircle, Phone, Calendar, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingActions() {
  const { openModal } = useAppointmentModal();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Scroll to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface shadow-md hover:bg-surface-container-highest hover:-translate-y-1 transition-all flex items-center justify-center border border-outline-variant/30"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Direct Call Button (Mobile friendly) */}
      <a
        href={`tel:${siteConfig.phoneRaw}`}
        className="hidden sm:flex items-center gap-2 bg-surface-container-lowest text-primary hover:bg-secondary-container p-3 rounded-full shadow-lg border border-outline-variant/40 hover:-translate-y-0.5 transition-all text-xs font-bold"
        aria-label="Call clinic directly"
      >
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <Phone className="w-4 h-4" />
        </div>
        <span className="pr-2">{siteConfig.phone}</span>
      </a>

      {/* Floating WhatsApp Action */}
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-3 rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
        aria-label="Chat with CUBBE on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="font-bold text-xs hidden md:inline-block">WhatsApp Us</span>
      </a>

      {/* Floating Book Appointment Button */}
      <button
        onClick={() => openModal()}
        className="flex items-center gap-2 bg-primary hover:bg-primary-container text-white px-5 py-3.5 rounded-full shadow-2xl hover:shadow-primary/30 hover:scale-105 transition-all duration-300 font-bold text-xs md:text-sm"
        aria-label="Book an appointment"
      >
        <Calendar className="w-4 h-4" />
        <span>Book Appointment</span>
      </button>
    </div>
  );
}
