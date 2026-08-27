"use client";

import React from "react";
import Link from "next/link";
import { useAppointmentModal } from "../appointment/AppointmentModalContext";
import MotionWrapper from "../common/MotionWrapper";
import { Sparkles, ArrowRight, Laptop, HeartHandshake, Baby } from "lucide-react";

export default function TherapiesSection() {
  const { openModal } = useAppointmentModal();

  return (
    <section className="py-20 bg-surface-container-lowest border-t border-b border-outline-variant/20">
      <div className="max-w-container-max mx-auto px-gutter">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-primary/15">
              Targeted Interventions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-manrope text-on-surface mb-2">
              Therapies Across Ages
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
              Comprehensive approaches for children, adolescents, adults, and the elderly, including our specialized INTER-NEEDS programs and online consultations.
            </p>
          </div>
          <Link
            href="/therapies"
            className="bg-surface-container-low hover:bg-surface-container text-on-surface font-bold text-xs md:text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap border border-outline-variant/30 flex items-center gap-1.5"
          >
            <span>View All 8 Therapies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Main Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: For Children */}
          <MotionWrapper delay={0.1}>
            <div className="border border-outline-variant/50 rounded-3xl p-7 hover:border-primary transition-all duration-300 flex flex-col gap-4 bg-white hover:shadow-lg h-full group">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Baby className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-manrope text-on-surface mb-2">
                  For Children & Teens
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                  Multi-disciplinary approach for neurodevelopmental differences, sensory processing, and speech articulation through play and INTER-NEEDS.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-surface-variant">
                <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-xs font-semibold">
                  Occupational (OT)
                </span>
                <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-xs font-semibold">
                  Speech & Language
                </span>
                <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-xs font-semibold">
                  INTER-NEEDS
                </span>
                <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-xs font-semibold">
                  Special Education
                </span>
              </div>

              <Link
                href="/services/child-care"
                className="text-xs font-bold text-primary hover:underline pt-2 flex items-center gap-1"
              >
                <span>Explore Child Interventions →</span>
              </Link>
            </div>
          </MotionWrapper>

          {/* Card 2: For Adults */}
          <MotionWrapper delay={0.2}>
            <div className="border border-outline-variant/50 rounded-3xl p-7 hover:border-secondary transition-all duration-300 flex flex-col gap-4 bg-white hover:shadow-lg h-full group">
              <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-manrope text-on-surface mb-2">
                  For Adults & Couples
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                  Evidence-based psychotherapies including Cognitive Behavior Therapy (CBT), Mindfulness (ACT & MBCT), and neuro-rehabilitation.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-surface-variant">
                <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-semibold">
                  Cognitive Behavior (CBT)
                </span>
                <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-semibold">
                  Mindfulness & ACT
                </span>
                <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-semibold">
                  Neuro Rehabilitation
                </span>
              </div>

              <Link
                href="/services/rehab-care"
                className="text-xs font-bold text-secondary hover:underline pt-2 flex items-center gap-1"
              >
                <span>Explore Adult Psychotherapy →</span>
              </Link>
            </div>
          </MotionWrapper>

          {/* Card 3: Online Sessions */}
          <MotionWrapper delay={0.3}>
            <div className="border border-outline-variant/50 rounded-3xl p-7 hover:border-tertiary transition-all duration-300 flex flex-col gap-4 bg-gradient-to-b from-white to-surface-container-low hover:shadow-lg h-full group">
              <div className="w-12 h-12 bg-tertiary/10 rounded-2xl flex items-center justify-center text-tertiary group-hover:bg-tertiary group-hover:text-white transition-colors">
                <Laptop className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-manrope text-on-surface mb-2">
                  Virtual & Teletherapy
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                  Effective, confidential online consultations and psychotherapies. We also train parents virtually to implement therapies in their natural home environment.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-surface-variant">
                <span className="bg-tertiary-container/15 text-tertiary px-3 py-1 rounded-full text-xs font-semibold">
                  Tele-Psychotherapy
                </span>
                <span className="bg-tertiary-container/15 text-tertiary px-3 py-1 rounded-full text-xs font-semibold">
                  Parent Home Coaching
                </span>
                <span className="bg-tertiary-container/15 text-tertiary px-3 py-1 rounded-full text-xs font-semibold">
                  Global Availability
                </span>
              </div>

              <button
                onClick={() => openModal({ defaultService: "Virtual / Teletherapy" })}
                className="text-xs font-bold text-tertiary underline decoration-2 underline-offset-4 hover:text-tertiary-container pt-2 text-left"
              >
                Book Virtual Consultation →
              </button>
            </div>
          </MotionWrapper>

        </div>
      </div>
    </section>
  );
}
