import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/common/PageHero";
import MotionWrapper from "@/components/common/MotionWrapper";
import FindUsMap from "@/components/home/FindUsMap";
import { Handshake, Sparkles, Users, HeartHandshake, Baby, Brain, Building2, School, ArrowRight, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Who We Are & Our Philosophy",
  description: "Learn about CUBBE's clinical mission, vision, multidisciplinary care team, and evidence-based therapeutic philosophy."
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section (Matching Stitch code.html (4)) */}
      <section className="relative pt-16 pb-20 px-gutter overflow-hidden bg-gradient-to-b from-secondary-fixed/20 to-transparent">
        <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 flex flex-col gap-5 z-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full w-max text-xs font-bold uppercase tracking-wider border border-primary/15">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Mission & Core Philosophy</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold font-manrope text-primary tracking-tight leading-[1.15]">
              Understanding Brain, Behavior, and Emotion.
            </h1>

            <p className="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
              CUBBE is Delhi-NCR&apos;s most trusted center for developmental disabilities and mental health. We respond to emergent needs to enhance emotional, psychological, and social well-being across all ages.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/clinicians"
                className="bg-primary hover:bg-primary-container text-on-primary font-bold text-sm px-7 py-3.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
              >
                Meet Our Multidisciplinary Team
              </Link>
              <Link
                href="/services"
                className="bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed-dim font-bold text-sm px-7 py-3.5 rounded-full transition-all duration-300"
              >
                Explore Divisions
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative z-10 hidden lg:block">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-surface-container-highest relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNlv6Rk2L0sC8F2_ya-YBwaSfVVX60KeG66VkRnA6UzFhagzBOelq7KpN2vyPkTGflkhcv_zU-kRa3x0u0T76Xkhh9WH-mJywDMqHLlcwoUw7YJtZc6rot_0Quy-6dMp26PMIDiLDOZo09qtW3HuElUAnTN2VYsjSzJQJoU7cnENz3TDLELFNVbU_eRLUwW34LyKPvl5lzxR_86KN-EhSnZ3C7UsQl3gQ16YHcgf8VxCM7fKpXIx--"
                alt="CUBBE Clinical Reception Area"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay pointer-events-none" />
            </div>

            {/* Decorative Floating Pill */}
            <div className="absolute -bottom-6 -left-6 bg-surface-container-lowest p-5 rounded-2xl shadow-xl border border-surface-container-low max-w-[220px]">
              <ShieldCheck className="w-8 h-8 text-primary mb-1" />
              <p className="font-bold text-sm text-primary font-manrope">Evidence-Based</p>
              <p className="text-xs text-on-surface-variant">Empathetic Family Care</p>
            </div>
          </div>

        </div>
      </section>

      {/* Mission & Vision Bento Grid (Matching Stitch) */}
      <section className="py-20 px-gutter bg-surface-container-low/50 border-t border-outline-variant/20">
        <div className="max-w-container-max mx-auto">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold font-manrope text-primary mb-3">
              Our Philosophy
            </h2>
            <p className="text-base text-on-surface-variant leading-relaxed">
              We believe in a holistic, bio-psycho-social approach—tailoring our clinical protocols to the unique strengths of every individual, from early childhood through adulthood.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Who We Are (Span 2) */}
            <MotionWrapper delay={0.1} className="md:col-span-2">
              <div className="glass-card rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden group h-full">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Handshake className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-manrope text-primary mb-2">
                  Who We Are
                </h3>
                <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                  CUBBE is a dedicated team of licensed clinical psychologists, occupational therapists, speech-language pathologists, and remedial educators committed to helping you overcome obstacles that diminish everyday functioning.
                </p>
              </div>
            </MotionWrapper>

            {/* Card 2: Our Vision (Span 1) */}
            <MotionWrapper delay={0.2} className="md:col-span-1">
              <div className="glass-card rounded-3xl p-8 flex flex-col justify-center bg-secondary-container border-none shadow-none h-full">
                <div className="w-12 h-12 rounded-2xl bg-white/40 flex items-center justify-center text-on-secondary-container mb-4">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-manrope text-on-secondary-container mb-2">
                  Our Vision
                </h3>
                <p className="text-sm text-on-secondary-container/90 leading-relaxed">
                  To create a supportive ecosystem where individuals achieve optimal psychological, cognitive, and social well-being through evidence-based, compassionate care.
                </p>
              </div>
            </MotionWrapper>

            {/* Card 3: Collaborative Care (Span 1) */}
            <MotionWrapper delay={0.3} className="md:col-span-1">
              <div className="glass-card rounded-3xl p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-tertiary-container/15 flex items-center justify-center text-tertiary mb-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold font-manrope text-primary mb-2">
                    Collaborative Care
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    We train parents and caregivers to implement therapeutic strategies at home, ensuring continuous support in natural environments.
                  </p>
                </div>
              </div>
            </MotionWrapper>

            {/* Card 4: Wide Team Image (Span 2) */}
            <MotionWrapper delay={0.4} className="md:col-span-2">
              <div className="rounded-3xl overflow-hidden relative min-h-[300px] h-full shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDpZzlooerE7cnVmsLXaEbW1K7e_i4WGZdVkFkMn4zZ6UtfwpTboblVvHvl5cHQqU4BNvZQbQgOeTSwGLrUdfLzT9J1f_xYyVOCHs3rc90ycvP40eTO8kQicKKZa0tZDYexqLCeMk3VybersrJ95u2tQYgfR5BQtJFvA0Uc0eQvghMRSCPzqXyDvORN3MPBnAdPDpv4BCNmvROzcEMDQ5OraWsg2UfEVZlKBezqUlmnt25I6tYgSAr"
                  alt="CUBBE Multidisciplinary Case Review"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-bold font-manrope text-white mb-1">
                    Experienced Multidisciplinary Team
                  </h3>
                  <p className="text-xs sm:text-sm text-white/90 max-w-xl leading-relaxed">
                    Our team meets weekly for cross-discipline case conferencing to calibrate therapy strategies and guarantee holistic progress for every client.
                  </p>
                </div>
              </div>
            </MotionWrapper>

          </div>
        </div>
      </section>

      {/* Major Divisions Section (Matching Stitch code.html (4)) */}
      <section className="py-20 px-gutter bg-surface">
        <div className="max-w-container-max mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-manrope text-primary mb-12 text-center">
            Our Major Care Divisions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Division 1: Child Care */}
            <div className="glass-card rounded-3xl p-8 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                  <Baby className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-manrope text-primary">
                    CUBBE Child Care
                  </h3>
                  <span className="text-xs font-bold text-outline">Ages 0 - 20</span>
                </div>
              </div>
              <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                Consultation, standardized diagnostic assessments, and therapies for neurodevelopmental problems including AD/HD, Autism Spectrum, and Specific Learning Disabilities.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-cube-blue/10 text-primary rounded-full text-xs font-bold">
                  Assessments
                </span>
                <span className="px-3 py-1 bg-cube-green/10 text-primary rounded-full text-xs font-bold">
                  Speech Therapy
                </span>
                <span className="px-3 py-1 bg-cube-red/10 text-primary rounded-full text-xs font-bold">
                  INTER-NEEDS
                </span>
              </div>
              <Link href="/services/child-care" className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                <span>View Child Care Details →</span>
              </Link>
            </div>

            {/* Division 2: Rehab Care */}
            <div className="glass-card rounded-3xl p-8 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-secondary/10 rounded-2xl text-secondary">
                  <Brain className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-manrope text-on-surface">
                    CUBBE Rehab Care
                  </h3>
                  <span className="text-xs font-bold text-outline">Adults 20+</span>
                </div>
              </div>
              <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                Specialized psycho-social therapies for adults experiencing mental health issues such as anxiety, depression, OCD, or neurological disorders. Includes CBT, ACT, and MBCT.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-surface-variant text-on-surface rounded-full text-xs font-bold">
                  Psychotherapies
                </span>
                <span className="px-3 py-1 bg-surface-variant text-on-surface rounded-full text-xs font-bold">
                  CBT & ACT
                </span>
                <span className="px-3 py-1 bg-surface-variant text-on-surface rounded-full text-xs font-bold">
                  Neuro Rehabilitation
                </span>
              </div>
              <Link href="/services/rehab-care" className="text-xs font-bold text-secondary flex items-center gap-1 hover:underline">
                <span>View Rehab Care Details →</span>
              </Link>
            </div>

            {/* Division 3: Corporate */}
            <div className="glass-card rounded-3xl p-8 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-tertiary-container/15 rounded-2xl text-tertiary">
                  <Building2 className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-manrope text-on-surface">
                    CUBBE Corporate
                  </h3>
                  <span className="text-xs font-bold text-outline">Workplace Wellness</span>
                </div>
              </div>
              <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                Outreach services focusing on well-being at the workplace. On-site workshops, executive burnout training, and employee assistance support.
              </p>
              <Link href="/services/outreach" className="text-xs font-bold text-tertiary flex items-center gap-1 hover:underline">
                <span>Explore Corporate Solutions →</span>
              </Link>
            </div>

            {/* Division 4: Schools */}
            <div className="glass-card rounded-3xl p-8 hover:-translate-y-1 transition-transform duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary-container/15 rounded-2xl text-primary">
                  <School className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-manrope text-on-surface">
                    CUBBE Schools
                  </h3>
                  <span className="text-xs font-bold text-outline">Inclusive Education</span>
                </div>
              </div>
              <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
                Onsite consultation, student screenings, and school-wide interventions. Preventive programs to enhance child well-being and train educators.
              </p>
              <Link href="/services/outreach" className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                <span>Explore School Programs →</span>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Find Us */}
      <FindUsMap />
    </>
  );
}
