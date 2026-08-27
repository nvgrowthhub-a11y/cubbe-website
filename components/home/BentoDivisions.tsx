"use client";

import React from "react";
import Link from "next/link";
import MotionWrapper from "../common/MotionWrapper";
import { Baby, Brain, School, Building2, ArrowRight } from "lucide-react";

export default function BentoDivisions() {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-container-max mx-auto px-gutter flex flex-col gap-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
          <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1.5 rounded-full w-max mx-auto border border-primary/15">
            Integrated Framework
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-manrope text-on-surface">
            Our Major Divisions
          </h2>
          <p className="text-base text-on-surface-variant">
            Comprehensive care spanning early childhood interventions to adult rehabilitation and institutional wellness.
          </p>
        </div>

        {/* Bento Grid (Matching Stitch code.html layout) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* 1. Child Care (col-span-8) */}
          <MotionWrapper delay={0.1} className="md:col-span-8">
            <div className="glass-card rounded-3xl p-8 relative overflow-hidden group hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between min-h-[320px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed/20 via-transparent to-transparent z-0 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col h-full justify-between max-w-md">
                <div>
                  <div className="w-12 h-12 bg-primary text-on-primary rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                    <Baby className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                    Ages 0 - 20
                  </span>
                  <h3 className="text-2xl font-bold font-manrope text-primary mb-2">
                    CUBBE Child Care
                  </h3>
                  <p className="text-sm md:text-base text-on-surface-variant leading-relaxed mb-4">
                    Standardized assessments, evidence-based therapies for neurodevelopmental differences (ADHD, Autism, Specific Learning Disabilities), and our specialized INTER-NEEDS program.
                  </p>
                </div>

                <Link
                  href="/services/child-care"
                  className="font-bold text-sm text-primary flex items-center gap-1.5 group-hover:gap-3 transition-all pt-2"
                >
                  <span>Learn More About Child Care</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Background Decorative Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4qZoxcAZFHg6nNlot88e3zb1qVzItPpmv9gLrc_cWccaVzGSejeayD2nCVpLWMMld0AJwqtGh1NX6NBMM-FDwpVO_pTIULd4l4_2p-12QtDW0JMSfJz5QuJ1RxANjpPBmVWfDSn96CYe0_jqT2D3cmI8nHq25FhR7POK_3WjA5A_hWR-9N4muMx_DDziL9Os4Cc3AdL_lkG3pMsLjiDmi6PKzmBHUlhysDT1F3rHOL2wHG_9-LcjK"
                alt="Pediatric therapy blocks"
                className="absolute right-0 bottom-0 w-1/2 h-full object-cover mix-blend-luminosity opacity-30 group-hover:opacity-50 transition-opacity duration-300 rounded-br-3xl pointer-events-none hidden sm:block"
              />
            </div>
          </MotionWrapper>

          {/* 2. Rehab Care (col-span-4) */}
          <MotionWrapper delay={0.2} className="md:col-span-4">
            <div className="bg-surface-container-high rounded-3xl p-8 relative overflow-hidden group hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between min-h-[320px] border border-outline-variant/30">
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="w-12 h-12 bg-secondary text-on-secondary rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                    <Brain className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-secondary bg-secondary/10 px-2.5 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                    Adults 20+
                  </span>
                  <h3 className="text-2xl font-bold font-manrope text-on-surface mb-2">
                    Rehab Care
                  </h3>
                  <p className="text-sm md:text-base text-on-surface-variant leading-relaxed mb-4">
                    Specialized psycho-social therapies (CBT, ACT, MBCT) for adults experiencing anxiety, depression, mood difficulties, or post-neurological recovery.
                  </p>
                </div>

                <Link
                  href="/services/rehab-care"
                  className="font-bold text-sm text-secondary flex items-center gap-1.5 group-hover:gap-3 transition-all pt-2"
                >
                  <span>Explore Adult Therapies</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </MotionWrapper>

          {/* 3. Schools (col-span-4) */}
          <MotionWrapper delay={0.3} className="md:col-span-4">
            <div className="bg-surface-container rounded-3xl p-8 relative overflow-hidden group hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between min-h-[320px] border border-outline-variant/30">
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="w-12 h-12 bg-tertiary text-on-tertiary rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                    <School className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-tertiary bg-tertiary/10 px-2.5 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                    Institutions
                  </span>
                  <h3 className="text-2xl font-bold font-manrope text-on-surface mb-2">
                    CUBBE Schools
                  </h3>
                  <p className="text-sm md:text-base text-on-surface-variant leading-relaxed mb-4">
                    Onsite clinical consultation, developmental screenings, teacher training modules, and school-wide preventive interventions to enhance student well-being.
                  </p>
                </div>

                <Link
                  href="/services/outreach"
                  className="font-bold text-sm text-tertiary flex items-center gap-1.5 group-hover:gap-3 transition-all pt-2"
                >
                  <span>View School Programs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </MotionWrapper>

          {/* 4. Corporate (col-span-8) */}
          <MotionWrapper delay={0.4} className="md:col-span-8">
            <div className="glass-card rounded-3xl p-8 relative overflow-hidden group hover:shadow-xl transition-all duration-300 bg-secondary-container/40 h-full flex flex-col justify-between min-h-[320px]">
              <div className="relative z-10 flex flex-col h-full justify-between max-w-md">
                <div>
                  <div className="w-12 h-12 bg-secondary text-on-secondary rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-secondary bg-secondary/10 px-2.5 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                    Organizations
                  </span>
                  <h3 className="text-2xl font-bold font-manrope text-on-secondary-container mb-2">
                    CUBBE Corporate
                  </h3>
                  <p className="text-sm md:text-base text-on-surface-variant leading-relaxed mb-4">
                    Workplace mental health and psychological safety programs. On-site interactive workshops, executive burnout management, and employee assistance counseling.
                  </p>
                </div>

                <Link
                  href="/services/outreach"
                  className="font-bold text-sm text-secondary flex items-center gap-1.5 group-hover:gap-3 transition-all pt-2"
                >
                  <span>Corporate Wellness Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Background Decorative Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-dRCY_2uY1Z_KUMsRdYRfJfMNkie4U2Wy9rdWfBBF8EcLvRQJdMeXG2vKb4kaVI6ivF-1qUcx1XmsF5xG6Fz7u3iVfNk_3mxyzLTBnlFTdbyacPLDywz0vnppujQe7j-FFICwa25xRS46HeI4WOZDGd8Wct1R_0OHDMSMZexfNBDisuEylZo7vwjj15HOr_IctQ2KtoSt1-8CX87cvMdcZ5REk27uVmHdXSFdeO6jwQ6iLDhhaaDa"
                alt="Corporate wellness workshop"
                className="absolute right-0 bottom-0 w-1/2 h-full object-cover mix-blend-luminosity opacity-30 group-hover:opacity-50 transition-opacity duration-300 rounded-br-3xl pointer-events-none hidden sm:block"
              />
            </div>
          </MotionWrapper>

        </div>
      </div>
    </section>
  );
}
