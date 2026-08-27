"use client";

import React, { useEffect } from "react";
import { useAppointmentModal } from "./AppointmentModalContext";
import AppointmentForm from "./AppointmentForm";
import { X, CalendarCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AppointmentModal() {
  const { isOpen, options, closeModal } = useAppointmentModal();

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeModal]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeModal}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/40 overflow-hidden z-10 max-h-[90vh] flex flex-col my-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-headline"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-variant bg-surface-container-low/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 id="modal-headline" className="text-lg font-bold text-primary font-manrope">
                    Book an Appointment
                  </h2>
                  <p className="text-xs text-on-surface-variant">
                    CUBBE Developmental Health & Rehab Care
                  </p>
                </div>
              </div>

              <button
                onClick={closeModal}
                className="w-8 h-8 rounded-full flex items-center justify-center text-outline hover:text-on-surface hover:bg-surface-container-high transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="p-6 overflow-y-auto hide-scrollbar">
              <AppointmentForm
                defaultService={options.defaultService}
                defaultTherapy={options.defaultTherapy}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
