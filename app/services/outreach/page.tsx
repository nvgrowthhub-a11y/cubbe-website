import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/common/PageHero";
import MotionWrapper from "@/components/common/MotionWrapper";
import AppointmentCTAButton from "@/components/common/AppointmentCTAButton";
import { servicesData } from "@/lib/servicesData";
import { CheckCircle2, ArrowRight, Building2, School, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "CUBBE Outreach - Corporate Wellness & School Programs",
  description: "Organizational mental health consulting, employee assistance programs (EAP), and school-wide inclusive education and screening camps."
};

export default function OutreachPage() {
  const service = servicesData.find((s) => s.slug === "outreach")!;

  return (
    <>
      <PageHero
        badge="Institutions & Organizations"
        title={service.title}
        subtitle={service.headline}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Outreach" }
        ]}
      />

      {/* Main Overview Section */}
      <section className="pb-16 px-gutter max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold font-manrope text-primary">
              Mental health care that reaches where people already are.
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
              {service.longDescription}
            </p>
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
              We provide tailored solutions for both corporate environments (burnout prevention, psychological safety, leadership coaching) and schools (developmental screenings, inclusive education teacher training, and student life-skills workshops).
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <AppointmentCTAButton
                serviceName="CUBBE Outreach (Corporate/Schools)"
                text="Inquire for Organization"
                className="bg-tertiary text-white hover:bg-tertiary-container px-7 py-3.5 rounded-full font-bold text-sm shadow-md"
              />
              <Link
                href="/contact"
                className="bg-surface-container-high text-on-surface hover:bg-surface-container-highest px-7 py-3.5 rounded-full font-bold text-sm transition-colors"
              >
                Contact Outreach Coordinator
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-surface-container-highest">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={service.image}
                alt="Corporate wellness and school training session"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Corporate vs Schools Two-Column Deep Dive */}
      <section className="py-16 bg-surface-container-low/50 border-t border-b border-outline-variant/20">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* CUBBE Corporate */}
            <div className="glass-card rounded-3xl p-8 flex flex-col justify-between border border-outline-variant/30">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-manrope text-on-surface mb-3">
                  CUBBE Corporate Wellness
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                  Designed for modern enterprises seeking to cultivate psychological safety, reduce absenteeism, and support team members through high-pressure sprints.
                </p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-on-surface-variant mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>Executive Stress & Burnout De-escalation Workshops</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>Managerial Empathy & Crisis Intervention Training</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" />
                    <span>Confidential Employee Assistance Counseling (EAP)</span>
                  </li>
                </ul>
              </div>
              <AppointmentCTAButton
                serviceName="CUBBE Corporate"
                text="Request Corporate Proposal"
                className="bg-secondary text-white hover:bg-on-secondary-fixed font-bold text-xs px-6 py-3 rounded-full text-center"
              />
            </div>

            {/* CUBBE Schools */}
            <div className="glass-card rounded-3xl p-8 flex flex-col justify-between border border-outline-variant/30">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <School className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-manrope text-primary mb-3">
                  CUBBE Schools Program
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                  Partnering with schools across Delhi-NCR to create neuro-inclusive classrooms and identify developmental delays or learning difficulties before academic frustration sets in.
                </p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-on-surface-variant mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Onsite Speech, Motor, and Developmental Screenings</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Inclusive Classroom Teacher Training (ADHD/Dyslexia)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Parent Awareness Seminars on Child Emotional Health</span>
                  </li>
                </ul>
              </div>
              <AppointmentCTAButton
                serviceName="CUBBE Schools"
                text="Inquire for School Partnership"
                className="bg-primary text-white hover:bg-primary-container font-bold text-xs px-6 py-3 rounded-full text-center"
              />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
