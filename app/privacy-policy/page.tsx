import type { Metadata } from "next";
import PageHero from "@/components/common/PageHero";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy & Clinical Confidentiality",
  description: "CUBBE Developmental Health's privacy and data protection standards governing clinical notes, diagnostic evaluations, and patient records."
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        badge="Legal & Ethics"
        title="Privacy Policy"
        subtitle="Our commitment to maintaining strict clinical confidentiality and safeguarding your personal health data."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="pb-20 px-gutter max-w-3xl mx-auto">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-outline-variant/30 bg-surface-container-lowest prose prose-teal max-w-none text-on-surface-variant text-sm leading-relaxed space-y-6">
          <p>
            At <strong>Center for Brain Behavior Emotion LLP (&quot;CUBBE&quot;)</strong>, we treat the confidentiality of our patients, children, and families with utmost clinical seriousness. This Privacy Policy details how we collect, store, protect, and handle medical and personal information.
          </p>

          <h2 className="text-xl font-bold font-manrope text-primary pt-2">1. Clinical Confidentiality</h2>
          <p>
            All consultations, diagnostic assessment reports, therapy notes, and personal communications are strictly confidential. No clinical notes or evaluation data are shared with third parties, schools, or employers without explicit written consent from the adult patient or legal parent/guardian, except where required by law (such as imminent risk of self-harm or harm to others).
          </p>

          <h2 className="text-xl font-bold font-manrope text-primary pt-2">2. Information We Collect</h2>
          <p>We collect information necessary to deliver clinical healthcare services, including:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Contact details (Name, email address, phone number, residential address).</li>
            <li>Developmental history, medical records, teacher feedback, and milestone charts.</li>
            <li>Standardized assessment response protocols and therapist session notes.</li>
          </ul>

          <h2 className="text-xl font-bold font-manrope text-primary pt-2">3. Storage & Data Security</h2>
          <p>
            Digital patient records are stored on encrypted, HIPAA-aligned servers with restricted clinician-only access. Physical documentation at our South Extension clinic is safeguarded under strict keycard-access archiving protocols.
          </p>

          <h2 className="text-xl font-bold font-manrope text-primary pt-2">4. Your Rights</h2>
          <p>
            Patients and guardians have the right to request copies of official diagnostic summaries, request updates to demographic data, and revoke consent for marketing communications at any time.
          </p>

          <div className="pt-6 border-t border-surface-variant text-xs text-outline">
            Last updated: October 2024. For questions regarding our privacy practices, contact us at hello@cubbedevelopmental.com.
          </div>
        </div>
      </section>
    </>
  );
}
