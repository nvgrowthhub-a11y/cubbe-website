import type { Metadata } from "next";
import PageHero from "@/components/common/PageHero";
import MotionWrapper from "@/components/common/MotionWrapper";
import AppointmentCTAButton from "@/components/common/AppointmentCTAButton";
import { teamData } from "@/lib/teamData";
import { Award, Sparkles, Calendar, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Clinicians & Specialists",
  description: "Meet our licensed clinical psychologists, pediatric occupational therapists, speech-language pathologists, and remedial educators in Delhi-NCR."
};

export default function CliniciansPage() {
  return (
    <>
      <PageHero
        badge="Multidisciplinary Faculty"
        title="Our Clinical Specialists"
        subtitle="Compassionate, licensed clinicians committed to evidence-based interventions for neurodevelopmental conditions and adult psychological wellness."
        breadcrumbs={[{ label: "Clinicians" }]}
      />

      <section className="pb-20 px-gutter max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamData.map((member, idx) => (
            <MotionWrapper key={member.id} delay={idx * 0.1}>
              <div className="glass-card rounded-3xl overflow-hidden flex flex-col h-full group hover:shadow-xl transition-all duration-300 border border-outline-variant/30 bg-surface-container-lowest">
                {/* Photo Header */}
                <div className="h-64 relative overflow-hidden bg-surface-container-high">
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

                {/* Details */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-xl font-bold font-manrope text-on-surface mb-1 group-hover:text-primary transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-xs font-bold text-primary mb-2 font-jakarta">
                      {member.role}
                    </p>
                    <p className="text-xs text-outline mb-4 font-semibold">
                      {member.qualifications}
                    </p>
                    <p className="text-xs text-on-surface-variant leading-relaxed mb-5">
                      {member.bio}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-surface-variant flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold text-secondary-container bg-primary px-3 py-1 rounded-md text-white">
                      {member.specialization.split(",")[0]}
                    </span>
                    <AppointmentCTAButton
                      serviceName={member.role}
                      text="Consult"
                      className="bg-primary hover:bg-primary-container text-white text-xs font-bold px-4 py-2 rounded-full transition-all shadow-sm flex items-center gap-1"
                    />
                  </div>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </section>
    </>
  );
}
