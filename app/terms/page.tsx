import type { Metadata } from "next";
import PageHero from "@/components/common/PageHero";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service & Clinical Intake Guidelines",
  description: "Terms and conditions governing clinical appointments, cancellations, teletherapy sessions, and consultations at CUBBE."
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        badge="Legal & Clinical Standards"
        title="Terms of Service"
        subtitle="Important information regarding clinical appointments, cancellation policies, teletherapy consent, and center guidelines."
        breadcrumbs={[{ label: "Terms of Service" }]}
      />

      <section className="pb-20 px-gutter max-w-3xl mx-auto">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-outline-variant/30 bg-surface-container-lowest prose prose-teal max-w-none text-on-surface-variant text-sm leading-relaxed space-y-6">
          <p>
            Welcome to CUBBE. By scheduling an appointment, using our website, or receiving services at <strong>Center for Brain Behavior Emotion LLP</strong>, you agree to these clinical and operational terms.
          </p>

          <h2 className="text-xl font-bold font-manrope text-primary pt-2">1. Clinical Appointments & Punctuality</h2>
          <p>
            Therapy sessions are scheduled for 45 to 50 minutes of direct interaction followed by 10 minutes of clinician feedback. We request clients arrive 5 minutes prior to their scheduled slot to maximize therapeutic time.
          </p>

          <h2 className="text-xl font-bold font-manrope text-primary pt-2">2. Cancellation & Rescheduling Policy</h2>
          <p>
            Because clinician slots are reserved exclusively for your family, cancellations or rescheduling requests must be submitted at least 24 hours in advance via WhatsApp or phone.
          </p>

          <h2 className="text-xl font-bold font-manrope text-primary pt-2">3. Virtual Teletherapy Consent</h2>
          <p>
            Virtual consultations are conducted via encrypted video conferencing platforms. Clients are responsible for ensuring a private, quiet space and stable broadband connection during their scheduled teletherapy session.
          </p>

          <h2 className="text-xl font-bold font-manrope text-primary pt-2">4. Emergency Situations</h2>
          <p>
            CUBBE is an outpatient developmental and psychological center. We do not provide acute 24/7 psychiatric emergency or casualty inpatient services. In case of acute psychiatric emergencies, please contact local emergency helpline services (e.g., Vandrevala Foundation or nearest hospital).
          </p>

          <div className="pt-6 border-t border-surface-variant text-xs text-outline">
            Last updated: October 2024. For questions regarding terms, contact us at contact@cubbe.org.
          </div>
        </div>
      </section>
    </>
  );
}
