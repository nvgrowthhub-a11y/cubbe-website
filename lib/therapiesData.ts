export interface TherapyItem {
  slug: string;
  title: string;
  category: "Child Care" | "Adult Rehab" | "All Ages";
  shortDescription: string;
  fullDescription: string;
  icon: string;
  accentColor: string;
  heroImage: string;
  whoIsItFor: string[];
  expectedOutcomes: string[];
  methodology: {
    step: string;
    title: string;
    description: string;
  }[];
}

export const therapiesData: TherapyItem[] = [
  {
    slug: "speech-therapy",
    title: "Speech & Language Therapy",
    category: "Child Care",
    shortDescription: "Targeted clinical support for articulation, expressive language, fluency, social pragmatics, and AAC communication.",
    fullDescription: "Speech and language therapy at CUBBE focuses on helping children and adults find their voice and connect meaningfully with the world. Whether addressing delayed speech in toddlers, stuttering in adolescents, or receptive-expressive disorders in school-aged children, our certified speech-language pathologists create evidence-backed, play-infused protocols.",
    icon: "record_voice_over",
    accentColor: "#004349",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCceIEayfY7wn9QfOAuLBoEIQTSyjUI45iR8NU2L-T4BXqw4H_-RpCrNNvy1Ppi1S6Pw37MTuOa7ih8uMZD00CRi03ahUgQsq4em9hLQS6KFZIJljDFTymFSSbYaMQam08Yir6pYlr_b5K74slsASvQDbwEOlhzf5WMc_nduXDT1tnaLVB4u8pE_tICtnwUutwAGZ3CNGo8Zur9UyX3wQYYWIIgreORZRRyNg52LQp8RIi7PSTXR0O",
    whoIsItFor: [
      "Children with speech delay or non-verbal communication",
      "Stuttering, stammering, and fluency differences",
      "Articulation and phonological speech sound errors",
      "Social pragmatic communication difficulties (Autism Spectrum)",
      "Oral-motor feeding and swallowing challenges"
    ],
    expectedOutcomes: [
      "Clearer pronunciation and increased speech intelligibility",
      "Expanded expressive vocabulary and complex sentence structures",
      "Improved conversational turn-taking and social eye-gaze",
      "Confidence in school classroom participation",
      "Functional AAC device mastery when needed"
    ],
    methodology: [
      {
        step: "01",
        title: "Standardized Speech & Language Evaluation",
        description: "Assessing oral motor anatomy, phonetic inventory, auditory processing, and conversational pragmatics."
      },
      {
        step: "02",
        title: "Personalized Goal Hierarchy",
        description: "Defining specific, measurable 12-week milestones tailored to the individual's baseline."
      },
      {
        step: "03",
        title: "Multi-Sensory Interactive Practice",
        description: "Using interactive mirror work, play-based prompts, visual cues, and tactile feedback."
      },
      {
        step: "04",
        title: "Caregiver Training & Home Carryover",
        description: "Weekly coaching sessions so parents reinforce target words in daily routines."
      }
    ]
  },
  {
    slug: "occupational-therapy",
    title: "Occupational & Sensory Integration Therapy",
    category: "Child Care",
    shortDescription: "Sensory regulation, fine motor refinement, bilateral coordination, and independence in daily life activities.",
    fullDescription: "Occupational Therapy (OT) enables individuals to participate fully in everyday life. At CUBBE, our specialized sensory integration gym offers swinging, climbing, tactile exploration, and proprioceptive inputs that help calm overstimulated nervous systems and build motor planning for writing, dressing, and play.",
    icon: "pan_tool",
    accentColor: "#004349",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtpvsYh7b9nkiail9GCwfzeFcF0R7SHabY1VQMhjRhz2QmLEiNjVUtU3MzYK7ZIZdmcACHuldhlibOZZ_1Q343k0sWQwF89tecyzVv3kh72gY3QP1qEAAHca7JW1ZuSsadAwHXzEgs_GNSpvhd6KyqLdkWOiyLlLL4p7-omwLLI3JTWKizvscdDps9w2mYGbn9JTr79plx8XnTuKFvOnc1r87S1_XGnLg_g0kF5C8WCa2ojmCsGaJH",
    whoIsItFor: [
      "Sensory processing differences (hypersensitivity or seeking sensation)",
      "Difficulty holding pencils, using scissors, or tying shoelaces",
      "Clumsiness, balance issues, and poor postural stability",
      "Struggles with sitting still or sustaining attention",
      "Executive dysfunction in organizing personal belongings"
    ],
    expectedOutcomes: [
      "Effective self-regulation during loud or crowded environments",
      "Stronger tripod pencil grip and improved handwriting speed",
      "Mastery of self-care routines (eating, buttoning, grooming)",
      "Enhanced spatial awareness and body balance",
      "Reduced behavioral meltdowns triggered by sensory overload"
    ],
    methodology: [
      {
        step: "01",
        title: "Sensory Profile & Motor Assessment",
        description: "Detailed evaluation of vestibular, proprioceptive, tactile, and visual-motor integration."
      },
      {
        step: "02",
        title: "Therapeutic Sensory Diet Design",
        description: "Structuring customized calming and alerting sensory inputs throughout the day."
      },
      {
        step: "03",
        title: "Suspended Equipment & Gym Exercises",
        description: "Dynamic vestibular swings, climbing ropes, obstacle courses, and resistance work."
      },
      {
        step: "04",
        title: "Fine Motor & Functional Task Training",
        description: "Finger strengthening games, hand-eye coordination drills, and practical life tools."
      }
    ]
  },
  {
    slug: "behavioral-health",
    title: "Behavioral Health & ABA Therapy",
    category: "Child Care",
    shortDescription: "Evidence-based behavioral modification, positive reinforcement, and adaptive life skill development.",
    fullDescription: "Our behavioral health division utilizes positive behavioral support and contemporary Applied Behavior Analysis (ABA) principles. We focus on understanding the root cause (function) of challenging behaviors—whether escape, attention, sensory, or access—and teach proactive functional replacement behaviors with compassion.",
    icon: "psychology",
    accentColor: "#004349",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDY3eIvJ2hUVat3-tXjezj_MISIkM8HMhFbRw2He_ajDEKtYiaRtT5WUOIbHLtNVKGyu0dJ96bD5qTqP0kbgWIZZRCRaVrjzL2V9x33_B6BeVbT2BMqRoI6Je4kbZnPDz4KdLCLhbDS6989Fl-ODJCU1gzJeQ9F1GIeZIirHpOlq7AjAKGTvmTDAk5kXD0PDbWCTJ_9DAyHQDIpjM_0J7aQjUpkuB6khmljLIYLdE-dZfFNjeeIbo7G",
    whoIsItFor: [
      "Frequent emotional outbursts, aggression, or tantrums",
      "Difficulty tolerating changes in routine or transitions",
      "Self-injurious or disruptive classroom behaviors",
      "Social isolation and difficulty understanding social boundaries",
      "Children diagnosed with Autism Spectrum or ADHD"
    ],
    expectedOutcomes: [
      "Significant reduction in frequency and intensity of meltdowns",
      "Increased independent compliance with instructions",
      "Constructive emotional expression and communication of needs",
      "Smooth transitions between activities without distress",
      "Harmonious family home dynamics"
    ],
    methodology: [
      {
        step: "01",
        title: "Functional Behavior Assessment (FBA)",
        description: "Identifying antecedent triggers, behavioral topographies, and maintaining consequences."
      },
      {
        step: "02",
        title: "Positive Behavior Support Plan",
        description: "Establishing proactive environmental adjustments and positive reinforcement schedules."
      },
      {
        step: "03",
        title: "Skill Acquisition & Replacement Training",
        description: "Teaching communicative requests, waiting skills, and coping strategies."
      },
      {
        step: "04",
        title: "Parent & Teacher Consistency Coaching",
        description: "Aligning all caregivers on consistent, calm behavioral responses."
      }
    ]
  },
  {
    slug: "inter-needs",
    title: "The INTER-NEEDS Neurodevelopmental Program",
    category: "Child Care",
    shortDescription: "CUBBE's flagship unified multi-disciplinary framework for complex developmental and learning conditions.",
    fullDescription: "INTER-NEEDS is CUBBE's proprietary interdisciplinary intervention program. Rather than treating developmental domains in isolated silos, INTER-NEEDS brings together clinical psychologists, speech therapists, occupational therapists, and special educators under a singular, coordinated weekly review plan.",
    icon: "hub",
    accentColor: "#004349",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKnojuY7RTiN6xWJw9HubmVqBEt8dvL6WgwJ-WDtxKfElyfu_v4OViHG0JKUbUvigjquHMsA4fxV78oNKJyjW3P2OALASkHFqkvVzZC0sGtUyw9-hDbarUIilDKOMg8YDR6y36TNcRP9UT5IxTjn908qE2fCdq7AQ5wgupZvUFo1d7lxLMnKkKrg_bWBrDdLyFhtE-fWGuQZOuPfKjhSHEG_o18iUVNT9FbBcf1buMcQqLvXIl1DSY",
    whoIsItFor: [
      "Children with co-occurring diagnoses (e.g., Autism + Speech Delay + Sensory Issues)",
      "ADHD with associated Specific Learning Disabilities (Dyslexia, Dysgraphia)",
      "Global Developmental Delay requiring accelerated multidisciplinary input",
      "Children preparing for mainstream school integration",
      "Families seeking one unified clinical team rather than multiple clinics"
    ],
    expectedOutcomes: [
      "Accelerated developmental milestone catch-up",
      "Unified therapy goals that reinforce each other across sessions",
      "Clear, transparent monthly progress metrics for parents",
      "Seamless school accommodation letters and advocacy",
      "Holistic emotional, social, and physical independence"
    ],
    methodology: [
      {
        step: "01",
        title: "Holistic 360° Multi-Specialist Intake",
        description: "Joint observation session involving psychology, OT, speech, and remedial education."
      },
      {
        step: "02",
        title: "Harmonized Integrated Care Plan",
        description: "Designing a synchronized weekly schedule where all therapies target aligned core goals."
      },
      {
        step: "03",
        title: "Weekly Clinical Case Conferencing",
        description: "Specialists meet weekly to cross-analyze progress and refine protocols in real time."
      },
      {
        step: "04",
        title: "Monthly Family Milestone Reviews",
        description: "Video-supported progress presentations and objective milestone tracking with parents."
      }
    ]
  },
  {
    slug: "cbt",
    title: "Cognitive Behavior Therapy (CBT)",
    category: "Adult Rehab",
    shortDescription: "Structured, gold-standard psychotherapy for anxiety, depression, panic, OCD, and stress management.",
    fullDescription: "Cognitive Behavior Therapy is the premier evidence-based treatment for adult emotional difficulties. CBT helps individuals recognize how cognitive distortions (such as catastrophizing, mind-reading, and perfectionism) trigger distressing emotional states and counter-productive behaviors, equipping clients with lifelong psychological tools.",
    icon: "psychology_alt",
    accentColor: "#516161",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfS-5aLrI1cQCT59_CVfJCX_N2bV3ia8v__tUiNtzOBAMXnyG5XUKN7D6tuLrGNnyF091y40TLnQb027GO6gwBarv45A43kpZb_XamkxXeUdlDVotZms_1Pc3Bp-ZpSOUoW90qq0jN1WlFLueT3YWOkuR6JoxMuO5CbzvESbLTtLLyftZYFcKhcZVJ9aM0KPwaN815miiJv8NEwPsxFMFAyPtsuyWx_ezdD9E3vnCWe1B4EnZ9jGYj",
    whoIsItFor: [
      "Generalized anxiety disorder, health anxiety, and chronic worry",
      "Major depressive episodes, persistent low mood, and anhedonia",
      "Obsessive-Compulsive Disorder (OCD) and intrusive thoughts",
      "Social anxiety and fear of negative evaluation",
      "Burnout, workplace stress, and life transition overwhelm"
    ],
    expectedOutcomes: [
      "Mastery over automatic negative thought spirals",
      "Gradual elimination of safety and avoidance behaviors",
      "Restoration of sleep, appetite, and emotional vitality",
      "Practical behavioral activation routines for mood elevation",
      "Relapse prevention blueprint for long-term stability"
    ],
    methodology: [
      {
        step: "01",
        title: "Case Formulation & Symptom Mapping",
        description: "Identifying core beliefs, intermediate assumptions, and situational triggers."
      },
      {
        step: "02",
        title: "Cognitive Restructuring",
        description: "Socratic questioning and thought records to test objective reality against feared predictions."
      },
      {
        step: "03",
        title: "Behavioral Experiments & Exposure",
        description: "Graded in-vivo and imaginal exposure to dismantle anxiety habituation safely."
      },
      {
        step: "04",
        title: "Autonomous Coping Mastery",
        description: "Transitioning client from therapist-guided work to becoming their own internal therapist."
      }
    ]
  },
  {
    slug: "mindfulness-act-mbct",
    title: "Mindfulness, ACT & MBCT",
    category: "Adult Rehab",
    shortDescription: "Third-wave acceptance and commitment therapy cultivating deep psychological flexibility and emotional peace.",
    fullDescription: "Acceptance and Commitment Therapy (ACT) and Mindfulness-Based Cognitive Therapy (MBCT) represent the forefront of modern psychological science. Instead of attempting to suppress or debate uncomfortable emotions, clients learn to observe thoughts with gentle curiosity, accept physiological sensations, and take bold, committed action toward their core values.",
    icon: "self_improvement",
    accentColor: "#516161",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDpZzlooerE7cnVmsLXaEbW1K7e_i4WGZdVkFkMn4zZ6UtfwpTboblVvHvl5cHQqU4BNvZQbQgOeTSwGLrUdfLzT9J1f_xYyVOCHs3rc90ycvP40eTO8kQicKKZa0tZDYexqLCeMk3VybersrJ95u2tQYgfR5BQtJFvA0Uc0eQvghMRSCPzqXyDvORN3MPBnAdPDpv4BCNmvROzcEMDQ5OraWsg2UfEVZlKBezqUlmnt25I6tYgSAr",
    whoIsItFor: [
      "Chronic overthinking, rumination, and mental exhaustion",
      "Recurrent depression relapses despite previous therapies",
      "Struggles with perfectionism and emotional avoidance",
      "Existential crises and loss of personal direction",
      "High-pressure professionals seeking inner tranquility"
    ],
    expectedOutcomes: [
      "Psychological defusion from painful or intrusive mental chatter",
      "Capacity to remain grounded in the present moment amid turmoil",
      "Clarity on authentic personal values across career, relationships, and health",
      "Deep inner self-compassion replacing harsh self-criticism",
      "Sustained emotional resilience under pressure"
    ],
    methodology: [
      {
        step: "01",
        title: "Present-Moment Contact & Breath Awareness",
        description: "Training the attentional muscle to disengage from future worries and past regrets."
      },
      {
        step: "02",
        title: "Cognitive Defusion Exercises",
        description: "Learning to see thoughts simply as words rather than literal commands or truths."
      },
      {
        step: "03",
        title: "Values Clarification Matrix",
        description: "Deep exploration of what truly matters to the client's authentic self."
      },
      {
        step: "04",
        title: "Committed Action Blueprint",
        description: "Translating values into concrete daily behaviors despite presence of discomfort."
      }
    ]
  },
  {
    slug: "special-education",
    title: "Special Education & Remedial Teaching",
    category: "Child Care",
    shortDescription: "Multisensory instruction for Dyslexia, Dyscalculia, Dysgraphia, and academic skill gaps.",
    fullDescription: "Every mind processes written and numerical information uniquely. Our certified special educators utilize evidence-based Orton-Gillingham approaches and multi-sensory techniques to build foundational phonemic awareness, reading comprehension, writing fluency, and mathematical problem-solving without tears.",
    icon: "school",
    accentColor: "#004349",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4qZoxcAZFHg6nNlot88e3zb1qVzItPpmv9gLrc_cWccaVzGSejeayD2nCVpLWMMld0AJwqtGh1NX6NBMM-FDwpVO_pTIULd4l4_2p-12QtDW0JMSfJz5QuJ1RxANjpPBmVWfDSn96CYe0_jqT2D3cmI8nHq25FhR7POK_3WjA5A_hWR-9N4muMx_DDziL9Os4Cc3AdL_lkG3pMsLjiDmi6PKzmBHUlhysDT1F3rHOL2wHG_9-LcjK",
    whoIsItFor: [
      "Difficulty learning to read or decoding written words (Dyslexia)",
      "Struggles with handwriting, spacing, and sentence formation (Dysgraphia)",
      "Math anxiety and numerical confusion (Dyscalculia)",
      "Slow reading speed and poor recall of classroom concepts",
      "Executive dysfunction in completing homework independently"
    ],
    expectedOutcomes: [
      "Grade-level reading fluency and phonetic decoding mastery",
      "Legible handwriting and structured written expression",
      "Confidence in arithmetic concepts and word problems",
      "Effective study strategies and memory retention tools",
      "Re-ignited joy and curiosity for learning"
    ],
    methodology: [
      {
        step: "01",
        title: "Psychoeducational & Academic Assessment",
        description: "Evaluating phonological processing, reading speed, working memory, and math skills."
      },
      {
        step: "02",
        title: "Individualized Education Plan (IEP)",
        description: "Formulating precise quarterly educational targets aligned with school curriculum."
      },
      {
        step: "03",
        title: "Multi-Sensory Remedial Instruction",
        description: "Integrating visual, auditory, kinesthetic, and tactile modalities in every session."
      },
      {
        step: "04",
        title: "School Collaboration & Exam Accommodations",
        description: "Providing certified documentation for CBSE/ICSE/IB board accommodations."
      }
    ]
  },
  {
    slug: "online-counseling",
    title: "Virtual Consultations & Teletherapy",
    category: "All Ages",
    shortDescription: "Secure, confidential, and highly effective online psychological care and home parent training anywhere in the world.",
    fullDescription: "Distance and busy schedules should never be an obstacle to premier developmental and mental health care. CUBBE provides encrypted, HIPAA-compliant teletherapy sessions for adults, adolescents, and parents across India and internationally. Our clinicians are specially trained in virtual engagement strategies.",
    icon: "devices",
    accentColor: "#5c310d",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNlv6Rk2L0sC8F2_ya-YBwaSfVVX60KeG66VkRnA6UzFhagzBOelq7KpN2vyPkTGflkhcv_zU-kRa3x0u0T76Xkhh9WH-mJywDMqHLlcwoUw7YJtZc6rot_0Quy-6dMp26PMIDiLDOZo09qtW3HuElUAnTN2VYsjSzJQJoU7cnENz3TDLELFNVbU_eRLUwW34LyKPvl5lzxR_86KN-EhSnZ3C7UsQl3gQ16YHcgf8VxCM7fKpXIx--",
    whoIsItFor: [
      "Individuals seeking confidential individual adult psychotherapy from home",
      "Parents outside Delhi-NCR needing expert coaching for child therapies",
      "Expatriates and NRI families seeking culturally sensitive Indian specialists",
      "Busy working professionals needing flexible evening appointments",
      "Individuals with mobility or agoraphobic constraints"
    ],
    expectedOutcomes: [
      "Consistent, uninterrupted weekly therapeutic progress",
      "Real-time coaching in your natural home environment",
      "Direct digital sharing of therapy worksheets, exercises, and recordings",
      "Comfort and privacy of receiving therapy from your own safe space",
      "Seamless hybrid coordination if you visit our Delhi clinic later"
    ],
    methodology: [
      {
        step: "01",
        title: "Digital Intake & Tech Setup",
        description: "Seamless one-click secure video link sent via email and WhatsApp with preparation guidelines."
      },
      {
        step: "02",
        title: "Interactive Virtual Clinical Session",
        description: "Structured sessions utilizing digital whiteboards, screen-shared tools, and video feedback."
      },
      {
        step: "03",
        title: "Digital Homework & Toolkits",
        description: "Post-session summary PDFs, mindfulness audio tracks, and practical home action points."
      },
      {
        step: "04",
        title: "Continuous WhatsApp Clinical Coordinator Check-Ins",
        description: "Ongoing logistical support and scheduling ease between consultations."
      }
    ]
  }
];
