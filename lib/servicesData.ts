export interface ServiceDivision {
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  ageGroup: string;
  headline: string;
  description: string;
  longDescription: string;
  icon: string;
  accentColor: string;
  image: string;
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
  therapiesIncluded: string[];
  ctaText: string;
}

export const servicesData: ServiceDivision[] = [
  {
    slug: "child-care",
    title: "CUBBE Child Care",
    shortTitle: "Child Care",
    badge: "Pediatric & Adolescents",
    ageGroup: "0-20 Years",
    headline: "Support built around your child, not a label.",
    description: "Catering to ages 0-20. Standardized assessments, therapies for neurodevelopmental problems (ADHD, Autism, LD), and non-clinical well-being programs.",
    longDescription: "Every child develops on their own timeline. When differences in communication, sensory processing, learning, or emotional regulation emerge, early and comprehensive intervention changes life trajectories. We combine clinical rigor with playful, gentle environments so children thrive.",
    icon: "child_care",
    accentColor: "#004349",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDY3eIvJ2hUVat3-tXjezj_MISIkM8HMhFbRw2He_ajDEKtYiaRtT5WUOIbHLtNVKGyu0dJ96bD5qTqP0kbgWIZZRCRaVrjzL2V9x33_B6BeVbT2BMqRoI6Je4kbZnPDz4KdLCLhbDS6989Fl-ODJCU1gzJeQ9F1GIeZIirHpOlq7AjAKGTvmTDAk5kXD0PDbWCTJ_9DAyHQDIpjM_0J7aQjUpkuB6khmljLIYLdE-dZfFNjeeIbo7G",
    features: [
      {
        title: "Standardized Multi-Domain Assessments",
        description: "Gold-standard cognitive, language, sensory, and behavioral diagnostics tailored for developmental accuracy.",
        icon: "fact_check"
      },
      {
        title: "INTER-NEEDS Integrated Framework",
        description: "Coordinated care uniting speech, occupational therapy, and special education under one unified plan.",
        icon: "hub"
      },
      {
        title: "Parent Empowerment & Home Training",
        description: "Equipping caregivers with daily therapeutic routines so gains continue naturally outside the clinic.",
        icon: "family_restroom"
      },
      {
        title: "Child-Centric Sensory Gym",
        description: "State-of-the-art sensory integration equipment designed to soothe nervous systems and build motor mastery.",
        icon: "toys"
      }
    ],
    therapiesIncluded: [
      "Speech & Language Therapy",
      "Occupational & Sensory Integration Therapy",
      "Special Education & Remedial Teaching",
      "Applied Behavior Analysis (ABA)",
      "Feeding & Oral-Motor Therapy",
      "Social Skills Groups"
    ],
    ctaText: "Book Child Assessment"
  },
  {
    slug: "rehab-care",
    title: "CUBBE Rehab Care",
    shortTitle: "Rehab Care",
    badge: "Adult Mental Health",
    ageGroup: "Adults (20+)",
    headline: "Specialised care for the mind, at every stage of a struggle.",
    description: "Specialized psycho-social therapies for adults experiencing mental health issues or diagnosed illnesses including anxiety, depression, and neuro-rehabilitation.",
    longDescription: "Reaching out is often the hardest part. Whether navigating acute burnout, chronic depression, panic disorders, relationship strains, or adapting to post-neurological challenges, our licensed psychologists provide evidence-based, compassionate care in strict confidence.",
    icon: "psychology_alt",
    accentColor: "#516161",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfS-5aLrI1cQCT59_CVfJCX_N2bV3ia8v__tUiNtzOBAMXnyG5XUKN7D6tuLrGNnyF091y40TLnQb027GO6gwBarv45A43kpZb_XamkxXeUdlDVotZms_1Pc3Bp-ZpSOUoW90qq0jN1WlFLueT3YWOkuR6JoxMuO5CbzvESbLTtLLyftZYFcKhcZVJ9aM0KPwaN815miiJv8NEwPsxFMFAyPtsuyWx_ezdD9E3vnCWe1B4EnZ9jGYj",
    features: [
      {
        title: "Cognitive Behavior Therapy (CBT)",
        description: "Structured, goal-oriented restructuring of distressing thought patterns and unhelpful behavioral loops.",
        icon: "psychology"
      },
      {
        title: "Mindfulness, ACT & MBCT",
        description: "Third-wave acceptance and commitment therapy cultivating psychological flexibility and emotional calm.",
        icon: "self_improvement"
      },
      {
        title: "Neuropsychological Rehabilitation",
        description: "Targeted cognitive recovery programs for executive functioning, memory, and emotional balance.",
        icon: "neurology"
      },
      {
        title: "Confidential Couples & Family Therapy",
        description: "Systemic therapy resolving interpersonal impasses, caregiver fatigue, and relationship communication.",
        icon: "diversity_1"
      }
    ],
    therapiesIncluded: [
      "Individual Psychotherapy",
      "Cognitive Behavior Therapy (CBT)",
      "Mindfulness-Based Cognitive Therapy (MBCT)",
      "Acceptance and Commitment Therapy (ACT)",
      "Couple and Marital Counseling",
      "Neuropsychological Rehabilitation"
    ],
    ctaText: "Schedule Confidential Session"
  },
  {
    slug: "outreach",
    title: "CUBBE Outreach (Schools & Corporate)",
    shortTitle: "Outreach",
    badge: "Organizations & Schools",
    ageGroup: "Workplaces & Institutions",
    headline: "Mental health care that reaches where people already are.",
    description: "Improving well-being at scale through on-site workshops, preventive interventions, and leadership training programs for schools and corporations.",
    longDescription: "Mental health does not exist in isolation from work and education. We partner with forward-thinking schools and corporate organizations across Delhi-NCR to create environments where students and professionals feel psychologically safe, resilient, and valued.",
    icon: "domain",
    accentColor: "#5c310d",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEX88LSkXyIgcC6GMsMh4IYtWwovF3JJJgxinieEvNrItL1TnW4GJgDY2bIRdsTNWxrzyE9x4XIdoNYh1nmChS3qZETT54rjkIgAqMLozAEGs2lP6NzYLBE0-3MQAdEa59faziQiBHFpyMKY_J5T7W1Zi-tTmR_sHei_9D3EUDLJVCBKaGcP4zVGjW3W0U7mUokOA7LTKQoQwnY8BR5-aUXMju9OTl2oUf-JxCtGRcm8EhHTdjwb38",
    features: [
      {
        title: "Corporate Psychological Safety & EAP",
        description: "Onsite stress resilience workshops, crisis support, and executive coaching tailored for high-stakes teams.",
        icon: "business_center"
      },
      {
        title: "School-Wide Inclusive Education Training",
        description: "Educating teachers on identifying ADHD/LD early and implementing classroom accommodations without stigma.",
        icon: "school"
      },
      {
        title: "Student Emotional Well-Being Seminars",
        description: "Interactive peer resilience sessions on exam stress, digital overload, and adolescent emotional health.",
        icon: "emoji_objects"
      },
      {
        title: "Institutional Policy Advisory",
        description: "Auditing organizational mental health policies to meet modern wellness benchmarks.",
        icon: "policy"
      }
    ],
    therapiesIncluded: [
      "Corporate Wellness Workshops",
      "Executive Stress Management",
      "School Screening Camps",
      "Teacher Training Modules",
      "Student Life Skills Development",
      "Employee Assistance Counseling"
    ],
    ctaText: "Inquire for Organization"
  }
];
