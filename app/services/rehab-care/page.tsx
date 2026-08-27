import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/common/PageHero";
import MotionWrapper from "@/components/common/MotionWrapper";
import AppointmentCTAButton from "@/components/common/AppointmentCTAButton";
import { servicesData } from "@/lib/servicesData";
import { CheckCircle2, ArrowRight, ShieldCheck, HeartHandshake, Lock } from "lucide-react";

export const metadata: Metadata = {
  title: "Rehab Care - Adult Mental Health & Psychotherapy",
  description: "Specialized psycho-social therapies for adults experiencing mental health difficulties, anxiety, depression, OCD, and neurological rehabilitation in Delhi-NCR."
};

export default function RehabCarePage() {
  const service = servicesData.find((s) => s.slug === "rehab-care")!;

  return (
    <>
      <PageHero
        badge="Adult Mental Health & Psychotherapy"
        title={service.title}
        subtitle={service.headline}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Rehab Care" }
        ]}
      />

      {/* Main Overview Section */}
      <section className="pb-16 px-gutter max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold">
              <Lock className="w-3.5 h-3.5" /> 100% Confidential Clinical Care
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-manrope text-primary">
              Specialised care for the mind, at every stage of a struggle.
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
              {service.longDescription}
            </p>
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
              Our clinical psychologists utilize Cognitive Behavior Therapy (CBT), Acceptance and Commitment Therapy (ACT), and Mindfulness-Based Cognitive Therapy (MBCT) to equip you with lasting emotional coping tools.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <AppointmentCTAButton
                serviceName="CUBBE Rehab Care"
                text="Schedule Confidential Session"
                className="bg-secondary text-white hover:bg-on-secondary-fixed px-7 py-3.5 rounded-full font-bold text-sm shadow-md"
              />
              <Link
                href="/therapies/cbt"
                className="bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed-dim px-7 py-3.5 rounded-full font-bold text-sm transition-colors flex items-center gap-1.5"
              >
                <span>Learn About CBT</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-surface-container-highest">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={service.image}
                alt="Psychotherapy consultation suite at CUBBE"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-surface-container-low/50 border-t border-b border-outline-variant/20">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold font-manrope text-primary mb-2">
              Clinical Rehab Modalities
            </h2>
            <p className="text-sm text-on-surface-variant">
              Goal-oriented, third-wave psychological frameworks tailored to adult well-being.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.features.map((feature, idx) => (
              <MotionWrapper key={feature.title} delay={idx * 0.1}>
                <div className="glass-card rounded-2xl p-6 h-full flex flex-col justify-between border border-outline-variant/30">
                  <div>
                    <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-3 font-bold text-xs">
                      0{idx + 1}
                    </div>
                    <h3 className="font-bold text-base font-manrope text-on-surface mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* Therapies Included */}
      <section className="py-16 px-gutter max-w-container-max mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-bold font-manrope text-primary mb-2">
            Psychotherapies for Adults
          </h2>
          <p className="text-sm text-on-surface-variant">
            Explore therapeutic approaches practiced at CUBBE Rehab Care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.therapiesIncluded.map((therapyName) => (
            <div
              key={therapyName}
              className="border border-outline-variant/40 rounded-2xl p-5 bg-surface-container-lowest flex items-start gap-3.5 hover:border-secondary transition-colors"
            >
              <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-on-surface mb-1">{therapyName}</h3>
                <p className="text-xs text-on-surface-variant">
                  Evidence-based, structured psychological support tailored to your life goals.
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <AppointmentCTAButton
            serviceName="CUBBE Rehab Care"
            text="Schedule a Confidential Consultation"
            className="bg-secondary text-white hover:bg-on-secondary-fixed px-8 py-4 rounded-full font-bold text-sm shadow-md"
          />
        </div>
      </section>
    </>
  );
}
