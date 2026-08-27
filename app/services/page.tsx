import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/common/PageHero";
import MotionWrapper from "@/components/common/MotionWrapper";
import FindUsMap from "@/components/home/FindUsMap";
import { Baby, Brain, Users, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Comprehensive Care Divisions & Services",
  description: "Explore CUBBE's specialized divisions: Child Care (0-20 years), Adult Rehab Care, and Community Outreach for Schools and Corporations."
};

export default function ServicesOverviewPage() {
  return (
    <>
      <PageHero
        badge="Our Care Divisions"
        title="Comprehensive Care Divisions"
        subtitle="Specialized developmental and mental health services tailored for every stage of life. From early childhood interventions to adult rehabilitation."
        breadcrumbs={[{ label: "Services Overview" }]}
      />

      {/* Bento Grid matching Stitch Services Overview (code.html (2)) */}
      <section className="pb-20 px-gutter max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Child Care Card (Span 8) */}
          <MotionWrapper delay={0.1} className="md:col-span-8">
            <div className="glass-card rounded-3xl p-8 sm:p-10 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 h-full flex flex-col justify-between border border-outline-variant/30">
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary-fixed/30 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className="bg-primary/10 p-3.5 rounded-2xl text-primary">
                      <Baby className="w-8 h-8" />
                    </div>
                    <span className="bg-primary/10 text-primary font-bold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                      0 - 20 Years
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold font-manrope text-primary mb-3">
                    CUBBE Child Care
                  </h2>
                  <p className="text-sm md:text-base text-on-surface-variant mb-6 leading-relaxed">
                    Standardized diagnostic assessments and multidisciplinary therapies for neurodevelopmental differences including ADHD, Autism Spectrum, and Specific Learning Disabilities.
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="bg-primary/5 text-primary border border-primary/20 px-3 py-1 rounded-lg text-xs font-semibold">
                      Assessments
                    </span>
                    <span className="bg-primary/5 text-primary border border-primary/20 px-3 py-1 rounded-lg text-xs font-semibold">
                      Speech Therapy
                    </span>
                    <span className="bg-primary/5 text-primary border border-primary/20 px-3 py-1 rounded-lg text-xs font-semibold">
                      Occupational Therapy (OT)
                    </span>
                    <span className="bg-primary/5 text-primary border border-primary/20 px-3 py-1 rounded-lg text-xs font-semibold">
                      Special Education
                    </span>
                    <span className="bg-primary/5 text-primary border border-primary/20 px-3 py-1 rounded-lg text-xs font-semibold">
                      INTER-NEEDS Program
                    </span>
                  </div>

                  <Link
                    href="/services/child-care"
                    className="inline-flex items-center gap-2 bg-primary hover:bg-primary-container text-white font-bold text-xs md:text-sm px-6 py-3 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <span>Explore Child Care Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Child Image Card (Span 4) */}
          <MotionWrapper delay={0.2} className="md:col-span-4">
            <div className="rounded-3xl overflow-hidden h-full min-h-[300px] relative shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtpvsYh7b9nkiail9GCwfzeFcF0R7SHabY1VQMhjRhz2QmLEiNjVUtU3MzYK7ZIZdmcACHuldhlibOZZ_1Q343k0sWQwF89tecyzVv3kh72gY3QP1qEAAHca7JW1ZuSsadAwHXzEgs_GNSpvhd6KyqLdkWOiyLlLL4p7-omwLLI3JTWKizvscdDps9w2mYGbn9JTr79plx8XnTuKFvOnc1r87S1_XGnLg_g0kF5C8WCa2ojmCsGaJH"
                alt="Child building blocks in therapy"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </MotionWrapper>

          {/* Rehab Care Card (Span 6) */}
          <MotionWrapper delay={0.3} className="md:col-span-6">
            <div className="glass-card rounded-3xl p-8 sm:p-10 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 h-full flex flex-col justify-between border border-outline-variant/30">
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className="bg-secondary/10 p-3.5 rounded-2xl text-secondary">
                      <Brain className="w-8 h-8" />
                    </div>
                    <span className="bg-secondary/10 text-secondary font-bold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                      Adults 20+
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold font-manrope text-primary mb-3">
                    CUBBE Rehab Care
                  </h2>
                  <p className="text-sm md:text-base text-on-surface-variant mb-6 leading-relaxed">
                    Specialized psycho-social therapies for adults experiencing mental health issues, including anxiety, depression, panic, OCD, and neurological conditions.
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="bg-secondary/10 text-secondary border border-secondary/20 px-3 py-1 rounded-lg text-xs font-semibold">
                      Cognitive Behavior Therapy (CBT)
                    </span>
                    <span className="bg-secondary/10 text-secondary border border-secondary/20 px-3 py-1 rounded-lg text-xs font-semibold">
                      Mindfulness (ACT / MBCT)
                    </span>
                    <span className="bg-secondary/10 text-secondary border border-secondary/20 px-3 py-1 rounded-lg text-xs font-semibold">
                      Couples Counseling
                    </span>
                  </div>

                  <Link
                    href="/services/rehab-care"
                    className="inline-flex items-center gap-2 bg-secondary hover:bg-on-secondary-fixed text-white font-bold text-xs md:text-sm px-6 py-3 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <span>Explore Adult Rehab</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </MotionWrapper>

          {/* Outreach Card (Span 6) */}
          <MotionWrapper delay={0.4} className="md:col-span-6">
            <div className="glass-card rounded-3xl p-8 sm:p-10 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 h-full flex flex-col justify-between border border-outline-variant/30">
              <div className="absolute top-0 left-0 w-56 h-56 bg-tertiary-fixed/20 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className="bg-tertiary-container/15 p-3.5 rounded-2xl text-tertiary">
                      <Users className="w-8 h-8" />
                    </div>
                    <span className="bg-tertiary-container/15 text-tertiary font-bold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                      Organizations
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold font-manrope text-primary mb-3">
                    CUBBE Outreach
                  </h2>
                  <p className="text-sm md:text-base text-on-surface-variant mb-6 leading-relaxed">
                    Improving well-being at scale through specialized programs for schools, corporate environments, and institutional educator training.
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="bg-tertiary/10 text-tertiary border border-tertiary/20 px-3 py-1 rounded-lg text-xs font-semibold">
                      Corporate Workshops
                    </span>
                    <span className="bg-tertiary/10 text-tertiary border border-tertiary/20 px-3 py-1 rounded-lg text-xs font-semibold">
                      School Interventions
                    </span>
                    <span className="bg-tertiary/10 text-tertiary border border-tertiary/20 px-3 py-1 rounded-lg text-xs font-semibold">
                      Onsite Consultations
                    </span>
                  </div>

                  <Link
                    href="/services/outreach"
                    className="inline-flex items-center gap-2 bg-tertiary hover:bg-tertiary-container text-white font-bold text-xs md:text-sm px-6 py-3 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <span>Explore Outreach Programs</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </MotionWrapper>

        </div>
      </section>

      {/* Map Section */}
      <FindUsMap />
    </>
  );
}
