"use client";

import React from "react";
import Link from "next/link";
import { useAppointmentModal } from "../appointment/AppointmentModalContext";
import { CheckCircle, ArrowRight, Sparkles, Users, Award, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const { openModal } = useAppointmentModal();

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden hero-pattern">
      <div className="max-w-container-max mx-auto px-gutter relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-7 flex flex-col gap-6 relative z-20">
          
          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full w-max text-xs md:text-sm font-bold border border-primary/15"
          >
            <ShieldCheck className="w-4 h-4 text-primary fill-primary/20" />
            <span>Delhi-NCR&apos;s Most Trusted Center</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-[54px] font-bold font-manrope text-on-surface leading-[1.15] tracking-tight"
          >
            Understanding Brain, Behavior, and <span className="text-primary italic">Emotions.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed"
          >
            CUBBE provides clinical interventions, standardized assessments, and therapies for all neurodevelopmental conditions in children, as well as adult mental and emotional health support across all ages. We help you overcome obstacles that diminish your well-being.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              onClick={() => openModal()}
              className="bg-primary hover:bg-primary-container text-on-primary font-bold text-sm md:text-base px-8 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              href="/services"
              className="bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed-dim font-bold text-sm md:text-base px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2"
            >
              <span>Explore Divisions</span>
            </Link>
          </motion.div>

          {/* Trust Highlights Checklist */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-outline-variant/30 text-xs text-on-surface-variant"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary shrink-0" />
              <span>Multi-Disciplinary Team</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary shrink-0" />
              <span>Evidence-Based Care</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary shrink-0" />
              <span>INTER-NEEDS Framework</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Hero Image Composition & Floating Stat Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 relative w-full h-[400px] sm:h-[480px] rounded-3xl overflow-hidden glass-card p-3"
        >
          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDY3eIvJ2hUVat3-tXjezj_MISIkM8HMhFbRw2He_ajDEKtYiaRtT5WUOIbHLtNVKGyu0dJ96bD5qTqP0kbgWIZZRCRaVrjzL2V9x33_B6BeVbT2BMqRoI6Je4kbZnPDz4KdLCLhbDS6989Fl-ODJCU1gzJeQ9F1GIeZIirHpOlq7AjAKGTvmTDAk5kXD0PDbWCTJ_9DAyHQDIpjM_0J7aQjUpkuB6khmljLIYLdE-dZfFNjeeIbo7G"
              alt="CUBBE Pediatric Therapy and Sensory Environment"
              className="w-full h-full object-cover rounded-2xl transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
          </div>

          {/* Floating Stat Card matching Stitch */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute bottom-6 left-6 right-6 sm:right-auto bg-surface-container-lowest/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl shadow-xl border border-white/60 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-bold font-manrope text-primary leading-tight">
                10+ Years
              </p>
              <p className="text-xs font-bold text-on-surface-variant">
                Combined Clinical Experience
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Ambient Decorative Blurs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-fixed rounded-full mix-blend-multiply filter blur-3xl opacity-25 pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-secondary-fixed rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none" />
    </section>
  );
}
