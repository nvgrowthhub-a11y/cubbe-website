"use client";

import React from "react";
import Link from "next/link";
import { useAppointmentModal } from "../appointment/AppointmentModalContext";
import MotionWrapper from "../common/MotionWrapper";
import { ArrowRight, Laptop, HeartHandshake, Baby } from "lucide-react";

export default function TherapiesSection() {
  const { openModal } = useAppointmentModal();

  return (
    <section className="py-20 bg-[#00594F] text-white border-t border-b border-[#00483F]">
      <div className="max-w-container-max mx-auto px-gutter">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">

          <div className="max-w-xl">

            {/* Section Badge */}
            <span className="text-xs font-bold text-white uppercase tracking-wider bg-white/10 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-white/20">
              Targeted Interventions
            </span>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-bold font-manrope text-white mb-2">
              Therapies Across Ages
            </h2>

            {/* Description */}
            <p className="text-sm md:text-base text-white/80 leading-relaxed">
              Comprehensive approaches for children, adolescents, adults, and the elderly, including our specialized INTER-NEEDS programs and online consultations.
            </p>

          </div>

          {/* View All Button */}
          <Link
            href="/therapies"
            className="bg-white hover:bg-[#E8F1EF] text-[#00594F] font-bold text-xs md:text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap border border-white/30 flex items-center gap-1.5"
          >
            <span>View All 8 Therapies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

        </div>


        {/* 3 Main Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* =========================================
              CARD 1: FOR CHILDREN
              ========================================= */}

          <MotionWrapper delay={0.1}>
            <div className="border border-white/40 rounded-3xl p-7 hover:border-[#8FCFC5] transition-all duration-300 flex flex-col gap-4 bg-white hover:shadow-lg h-full group">

              <div className="w-12 h-12 bg-[#E8F1EF] rounded-2xl flex items-center justify-center text-[#00594F] group-hover:bg-[#00594F] group-hover:text-white transition-colors">
                <Baby className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-xl font-bold font-manrope text-[#12332F] mb-2">
                  For Children & Teens
                </h3>

                <p className="text-sm text-[#526763] leading-relaxed mb-4">
                  Multi-disciplinary approach for neurodevelopmental differences, sensory processing, and speech articulation through play and INTER-NEEDS.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[#E1EAE7]">

                <span className="bg-[#E8F1EF] text-[#00594F] border border-[#B9C9C5] px-3 py-1 rounded-full text-xs font-semibold">
                  Occupational (OT)
                </span>

                <span className="bg-[#E8F1EF] text-[#00594F] border border-[#B9C9C5] px-3 py-1 rounded-full text-xs font-semibold">
                  Speech & Language
                </span>

                <span className="bg-[#E8F1EF] text-[#00594F] border border-[#B9C9C5] px-3 py-1 rounded-full text-xs font-semibold">
                  INTER-NEEDS
                </span>

                <span className="bg-[#E8F1EF] text-[#00594F] border border-[#B9C9C5] px-3 py-1 rounded-full text-xs font-semibold">
                  Special Education
                </span>

              </div>

              <Link
                href="/services/child-care"
                className="text-xs font-bold text-[#00594F] hover:underline pt-2 flex items-center gap-1"
              >
                <span>Explore Child Interventions →</span>
              </Link>

            </div>
          </MotionWrapper>


          {/* =========================================
              CARD 2: FOR ADULTS
              ========================================= */}

          <MotionWrapper delay={0.2}>
            <div className="border border-white/40 rounded-3xl p-7 hover:border-[#8FCFC5] transition-all duration-300 flex flex-col gap-4 bg-white hover:shadow-lg h-full group">

              <div className="w-12 h-12 bg-[#E8F1EF] rounded-2xl flex items-center justify-center text-[#4F6964] group-hover:bg-[#4F6964] group-hover:text-white transition-colors">
                <HeartHandshake className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-xl font-bold font-manrope text-[#12332F] mb-2">
                  For Adults & Couples
                </h3>

                <p className="text-sm text-[#526763] leading-relaxed mb-4">
                  Evidence-based psychotherapies including Cognitive Behavior Therapy (CBT), Mindfulness (ACT & MBCT), and neuro-rehabilitation.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[#E1EAE7]">

                <span className="bg-[#E8F1EF] text-[#344B47] border border-[#B9C9C5] px-3 py-1 rounded-full text-xs font-semibold">
                  Cognitive Behavior (CBT)
                </span>

                <span className="bg-[#E8F1EF] text-[#344B47] border border-[#B9C9C5] px-3 py-1 rounded-full text-xs font-semibold">
                  Mindfulness & ACT
                </span>

                <span className="bg-[#E8F1EF] text-[#344B47] border border-[#B9C9C5] px-3 py-1 rounded-full text-xs font-semibold">
                  Neuro Rehabilitation
                </span>

              </div>

              <Link
                href="/services/rehab-care"
                className="text-xs font-bold text-[#00594F] hover:underline pt-2 flex items-center gap-1"
              >
                <span>Explore Adult Psychotherapy →</span>
              </Link>

            </div>
          </MotionWrapper>


          {/* =========================================
              CARD 3: ONLINE SESSIONS
              ========================================= */}

          <MotionWrapper delay={0.3}>
            <div className="border border-white/40 rounded-3xl p-7 hover:border-[#F5B8CB] transition-all duration-300 flex flex-col gap-4 bg-white hover:shadow-lg h-full group">

              <div className="w-12 h-12 bg-[#FFD9E5] rounded-2xl flex items-center justify-center text-[#7A1648] group-hover:bg-[#7A1648] group-hover:text-white transition-colors">
                <Laptop className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-xl font-bold font-manrope text-[#12332F] mb-2">
                  Virtual & Teletherapy
                </h3>

                <p className="text-sm text-[#526763] leading-relaxed mb-4">
                  Effective, confidential online consultations and psychotherapies. We also train parents virtually to implement therapies in their natural home environment.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[#E1EAE7]">

                <span className="bg-[#FFD9E5] text-[#7A1648] px-3 py-1 rounded-full text-xs font-semibold">
                  Tele-Psychotherapy
                </span>

                <span className="bg-[#FFD9E5] text-[#7A1648] px-3 py-1 rounded-full text-xs font-semibold">
                  Parent Home Coaching
                </span>

                <span className="bg-[#FFD9E5] text-[#7A1648] px-3 py-1 rounded-full text-xs font-semibold">
                  Global Availability
                </span>

              </div>

              <button
                onClick={() =>
                  openModal({
                    defaultService: "Virtual / Teletherapy",
                  })
                }
                className="text-xs font-bold text-[#7A1648] underline decoration-2 underline-offset-4 hover:text-[#92295C] pt-2 text-left"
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