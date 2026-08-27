export interface FAQItem {
  id: string;
  category: "General" | "Child Care" | "Adult Rehab" | "Insurance & Billing" | "Appointments";
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    id: "faq-1",
    category: "General",
    question: "What is CUBBE?",
    answer: "CUBBE Developmental Health is Delhi-NCR's premier comprehensive therapeutic center. We provide multidisciplinary care for neurodevelopmental conditions in children (such as ADHD, Autism, Learning Disabilities) as well as adult psychotherapy and psychological rehabilitation, all in a serene, supportive environment."
  },
  {
    id: "faq-2",
    category: "General",
    question: "Where are you located?",
    answer: "Our main flagship clinical facility is centrally located in South Extension II, New Delhi (Pin: 110049). The center features dedicated sensory integration gyms, soundproof speech therapy suites, adult psychotherapy consultation rooms, and comfortable parent lounges with ample parking and full wheelchair accessibility."
  },
  {
    id: "faq-3",
    category: "General",
    question: "Do you offer teletherapy / online sessions?",
    answer: "Yes, we offer secure, confidential virtual therapy sessions for adult psychotherapy, parent coaching, speech therapy, and behavioral guidance for clients across India and globally."
  },
  {
    id: "faq-4",
    category: "Appointments",
    question: "What should I expect during the first consultation?",
    answer: "During your initial consultation, our senior specialists conduct a thorough clinical intake. For children, this involves reviewing developmental milestones, observing naturalistic play interactions, and understanding parent concerns. For adults, it is a confidential discussion mapping your primary distress, symptom history, and personal treatment goals."
  },
  {
    id: "faq-5",
    category: "Appointments",
    question: "How long is a typical therapy session?",
    answer: "A standard clinical therapy session lasts 45 to 50 minutes. The remaining 10 minutes are dedicated to clinician documentation and providing actionable feedback and home practice strategies to parents or clients."
  },
  {
    id: "faq-6",
    category: "Child Care",
    question: "How do I know if my child needs an evaluation?",
    answer: "If you observe delays in speech or motor milestones, persistent difficulty making eye contact, frequent emotional meltdowns, intense sensory sensitivities (to sounds, textures, foods), or challenges with handwriting and classroom focus, a preliminary developmental assessment provides clear clarity."
  },
  {
    id: "faq-7",
    category: "Child Care",
    question: "What makes the INTER-NEEDS program different from isolated therapies?",
    answer: "Traditional care often requires visiting multiple separate clinics without cross-communication. INTER-NEEDS unites our clinical psychologists, occupational therapists, speech pathologists, and special educators under a singular treatment plan with weekly multi-specialist clinical case reviews."
  },
  {
    id: "faq-8",
    category: "Adult Rehab",
    question: "Is therapy completely confidential?",
    answer: "Yes, absolute clinical confidentiality is guaranteed. All records, notes, and discussions are protected in compliance with professional psychological codes of ethics and data protection regulations."
  },
  {
    id: "faq-9",
    category: "Adult Rehab",
    question: "How many sessions of CBT or psychotherapy will I need?",
    answer: "CBT is typically a short-to-medium term, goal-directed therapy ranging between 8 to 20 weekly sessions, depending on the severity and complexity of symptoms. Your psychologist will discuss an estimated timeline during your initial case formulation."
  },
  {
    id: "faq-10",
    category: "Insurance & Billing",
    question: "Do you accept insurance / provide reimbursement documents?",
    answer: "We provide comprehensive, itemized clinical receipts and medical superbills with diagnostic codes that you can directly submit to your private health insurance provider or corporate wellness reimbursement program."
  },
  {
    id: "faq-11",
    category: "Insurance & Billing",
    question: "What payment methods are accepted?",
    answer: "We accept all major credit/debit cards, UPI, net banking, and direct bank transfers. Flexible monthly package options are also available for multi-session therapeutic programs."
  }
];
