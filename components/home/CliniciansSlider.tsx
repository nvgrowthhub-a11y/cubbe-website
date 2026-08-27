"use client";

import React, { useState } from "react";
import Link from "next/link";
import { teamData } from "@/lib/teamData";
import { useAppointmentModal } from "../appointment/AppointmentModalContext";
import { ChevronLeft, ChevronRight, Award, Calendar, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CliniciansSlider() {
  const { openModal } = useAppointmentModal();
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % teamData.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + teamData.length) % teamData.length);
  };

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-container-max mx-auto px-gutter">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-primary/15">
              Multidisciplinary Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-manrope text-on-surface mb-2">
              Meet Our Clinical Specialists
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
              Experienced psychologists, pediatric occupational therapists, speech pathologists, and remedial educators working seamlessly together.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/clinicians"
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1 mr-2"
            >
              <span>View All Clinicians</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/40 flex items-center justify-center text-on-surface hover:bg-primary hover:text-white transition-colors shadow-sm"
              aria-label="Previous clinician"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/40 flex items-center justify-center text-on-surface hover:bg-primary hover:text-white transition-colors shadow-sm"
              aria-label="Next clinician"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Clinicians Grid / Slider */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamData.slice(0, 3).map((member) => (
            <div
              key={member.id}
              className="glass-card rounded-3xl overflow-hidden flex flex-col group hover:shadow-xl transition-all duration-300 border border-outline-variant/30"
            >
              {/* Photo */}
              <div className="h-56 relative overflow-hidden bg-surface-container-high">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-primary text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  {member.experience} Exp.
                </div>
                <div className="absolute bottom-3 left-3 bg-surface-container-lowest/90 backdrop-blur-sm text-primary text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {member.badge}
                </div>
              </div>

              {/* Bio & Details */}
              <div className="p-6 flex flex-col flex-1 justify-between bg-surface-container-lowest">
                <div>
                  <h3 className="text-xl font-bold font-manrope text-on-surface mb-1 group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold text-primary mb-2 font-jakarta">
                    {member.role}
                  </p>
                  <p className="text-xs text-outline mb-3 font-semibold">
                    {member.qualifications}
                  </p>
                  <p className="text-xs text-on-surface-variant line-clamp-3 leading-relaxed mb-4">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-4 border-t border-surface-variant flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-secondary-container bg-primary px-2.5 py-1 rounded-md text-white">
                    {member.specialization.split(",")[0]}
                  </span>
                  <button
                    onClick={() => openModal({ defaultService: member.role })}
                    className="text-xs font-bold text-primary hover:text-primary-container flex items-center gap-1 hover:underline"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Consult</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
