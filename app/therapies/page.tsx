import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/common/PageHero";
import MotionWrapper from "@/components/common/MotionWrapper";
import { therapiesData } from "@/lib/therapiesData";
import { ArrowRight, Clock, CheckCircle, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Clinical Therapies & Programs",
  description: "Comprehensive evidence-based therapies for neurodevelopmental conditions, speech delays, sensory processing, and adult psychological rehabilitation."
};

export default function TherapiesPage() {
  return (
    <>
      <PageHero
        badge="Evidence-Based Clinical Care"
        title="Therapies Across Ages"
        subtitle="Explore our specialized therapeutic programs for children, adolescents, adults, and organizations. Every therapy is personalized according to standardized clinical assessments."
        breadcrumbs={[{ label: "Therapies" }]}
      />

      <section className="pb-20 px-gutter max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {therapiesData.map((therapy, idx) => (
            <MotionWrapper key={therapy.slug} delay={idx * 0.08}>
              <div className="glass-card rounded-3xl overflow-hidden flex flex-col h-full group hover:shadow-xl transition-all duration-300 border border-outline-variant/30 bg-surface-container-lowest">
                {/* Image */}
                <div className="h-48 relative overflow-hidden bg-surface-container-high">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={therapy.heroImage}
                    alt={therapy.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-sm text-primary text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                    {therapy.category}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-xl font-bold font-manrope text-primary mb-2 group-hover:text-primary-container transition-colors">
                      {therapy.title}
                    </h3>
                    <p className="text-xs md:text-sm text-on-surface-variant line-clamp-3 leading-relaxed mb-4">
                      {therapy.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-surface-variant flex items-center justify-between">
                    <Link
                      href={`/therapies/${therapy.slug}`}
                      className="text-xs font-bold text-primary flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                      <span>View Full Protocol</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <span className="text-[11px] text-outline font-semibold">
                      45-50 min
                    </span>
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
