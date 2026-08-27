import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/common/PageHero";
import MotionWrapper from "@/components/common/MotionWrapper";
import AppointmentCTAButton from "@/components/common/AppointmentCTAButton";
import { therapiesData } from "@/lib/therapiesData";
import { CheckCircle2, ArrowRight, ArrowLeft, Clock, ShieldCheck, Sparkles } from "lucide-react";

interface TherapyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return therapiesData.map((therapy) => ({
    slug: therapy.slug,
  }));
}

export async function generateMetadata({ params }: TherapyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const therapy = therapiesData.find((t) => t.slug === slug);
  if (!therapy) return { title: "Therapy Not Found" };

  return {
    title: `${therapy.title} - CUBBE Clinical Therapy`,
    description: therapy.shortDescription,
  };
}

export default async function TherapyDetailPage({ params }: TherapyPageProps) {
  const { slug } = await params;
  const therapy = therapiesData.find((t) => t.slug === slug);

  if (!therapy) {
    notFound();
  }

  return (
    <>
      <PageHero
        badge={therapy.category}
        title={therapy.title}
        subtitle={therapy.shortDescription}
        breadcrumbs={[
          { label: "Therapies", href: "/therapies" },
          { label: therapy.title },
        ]}
      />

      {/* Main Clinical Details */}
      <section className="pb-16 px-gutter max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Full Protocol */}
          <div className="lg:col-span-8 space-y-10">
            {/* Overview Image */}
            <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-md border border-outline-variant/30 relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={therapy.heroImage}
                alt={therapy.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-manrope text-primary">
                About this Clinical Modality
              </h2>
              <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                {therapy.fullDescription}
              </p>
            </div>

            {/* Who is it for */}
            <div className="glass-card rounded-3xl p-8 border border-outline-variant/30 bg-surface-container-low/40">
              <h3 className="text-xl font-bold font-manrope text-primary mb-4">
                Who Can Benefit From {therapy.title}?
              </h3>
              <ul className="space-y-3">
                {therapy.whoIsItFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-on-surface-variant">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step-by-Step Clinical Methodology */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-manrope text-primary">
                Our 4-Step Clinical Methodology
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {therapy.methodology.map((m) => (
                  <div
                    key={m.step}
                    className="border border-outline-variant/40 rounded-2xl p-6 bg-surface-container-lowest flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md mb-3 inline-block">
                        Step {m.step}
                      </span>
                      <h4 className="font-bold text-base text-on-surface mb-2 font-manrope">
                        {m.title}
                      </h4>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        {m.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Expected Outcomes */}
            <div className="border border-primary/20 rounded-3xl p-8 bg-primary/5">
              <h3 className="text-xl font-bold font-manrope text-primary mb-4">
                Targeted Clinical Outcomes
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {therapy.expectedOutcomes.map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-on-surface">
                    <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation back */}
            <div className="pt-4 flex items-center justify-between border-t border-surface-variant">
              <Link
                href="/therapies"
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to All Therapies</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Sticky Booking Widget */}
          <div className="lg:col-span-4 sticky top-28 space-y-6">
            <div className="glass-card rounded-3xl p-7 border border-outline-variant/40 shadow-lg bg-surface-container-lowest">
              <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">
                Start Therapy
              </span>
              <h3 className="text-xl font-bold font-manrope text-on-surface mb-2">
                Book a Session
              </h3>
              <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">
                Connect with our clinical intake team to schedule your initial consultation or baseline assessment for {therapy.title}.
              </p>

              <div className="space-y-3 mb-6 text-xs text-on-surface-variant border-y border-surface-variant py-4">
                <div className="flex justify-between">
                  <span className="font-semibold text-outline">Session Duration:</span>
                  <span className="font-bold text-on-surface">45-50 Minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-outline">Format:</span>
                  <span className="font-bold text-on-surface">In-Clinic or Virtual</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-outline">Location:</span>
                  <span className="font-bold text-on-surface">South Extension II</span>
                </div>
              </div>

              <AppointmentCTAButton
                therapyName={therapy.title}
                serviceName={therapy.category}
                text="Book Consultation Now"
                className="w-full bg-primary hover:bg-primary-container text-white py-3.5 px-6 rounded-full font-bold text-sm text-center shadow-md transition-all block"
              />
            </div>

            {/* Quick Assistance Box */}
            <div className="bg-secondary-container/50 rounded-2xl p-6 text-xs text-on-secondary-container space-y-2 border border-secondary-container">
              <p className="font-bold text-sm">Need help choosing a therapy?</p>
              <p className="leading-relaxed">
                Our care coordinators can recommend the right assessment based on your child&apos;s or personal situation.
              </p>
              <Link href="/contact" className="font-bold text-primary hover:underline block pt-1">
                Contact Care Team →
              </Link>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
