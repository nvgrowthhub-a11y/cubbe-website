export interface TeamMember {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  specialization: string;
  experience: string;
  bio: string;
  image: string;
  badge: string;
}

export const teamData: TeamMember[] = [
  {
    id: "tm-1",
    name: "Dr. Rahul Sharma",
    role: "Lead Clinical Psychologist & Co-Founder",
    qualifications: "M.Phil Clinical Psychology (RCI), Ph.D. Neuropsychology",
    specialization: "Neurodevelopmental Assessments, Adult CBT, Complex Diagnostics",
    experience: "14+ Years",
    bio: "Specializing in early childhood neurodevelopment and adult psychopathology, Dr. Sharma has overseen more than 3,500 clinical evaluations and pioneered the INTER-NEEDS integrated care model.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKnojuY7RTiN6xWJw9HubmVqBEt8dvL6WgwJ-WDtxKfElyfu_v4OViHG0JKUbUvigjquHMsA4fxV78oNKJyjW3P2OALASkHFqkvVzZC0sGtUyw9-hDbarUIilDKOMg8YDR6y36TNcRP9UT5IxTjn908qE2fCdq7AQ5wgupZvUFo1d7lxLMnKkKrg_bWBrDdLyFhtE-fWGuQZOuPfKjhSHEG_o18iUVNT9FbBcf1buMcQqLvXIl1DSY",
    badge: "Clinical Lead"
  },
  {
    id: "tm-2",
    name: "Priya Nair",
    role: "Senior Pediatric Occupational Therapist",
    qualifications: "MOT (Pediatrics), Certified Sensory Integration Specialist (USC/WPS)",
    specialization: "Sensory Integration, Bilateral Motor Planning, Feeding Therapy",
    experience: "11+ Years",
    bio: "Passionate about turning everyday clinical drills into joyful play, Priya guides children through sensory regulation challenges and fine-motor handwriting refinement with immense warmth.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCceIEayfY7wn9QfOAuLBoEIQTSyjUI45iR8NU2L-T4BXqw4H_-RpCrNNvy1Ppi1S6Pw37MTuOa7ih8uMZD00CRi03ahUgQsq4em9hLQS6KFZIJljDFTymFSSbYaMQam08Yir6pYlr_b5K74slsASvQDbwEOlhzf5WMc_nduXDT1tnaLVB4u8pE_tICtnwUutwAGZ3CNGo8Zur9UyX3wQYYWIIgreORZRRyNg52LQp8RIi7PSTXR0O",
    badge: "Sensory Specialist"
  },
  {
    id: "tm-3",
    name: "Ananya Sen",
    role: "Senior Psychotherapist & Mindfulness Lead",
    qualifications: "M.A. Applied Psychology, Certified ACT & MBCT Practitioner",
    specialization: "Workplace Burnout, Anxiety, Panic Disorders, Women's Mental Health",
    experience: "9+ Years",
    bio: "Ananya integrates third-wave behavioral science with somatic grounding techniques to help adults overcome crippling anxiety, perfectionism, and relational conflicts in a safe, non-judgmental space.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfS-5aLrI1cQCT59_CVfJCX_N2bV3ia8v__tUiNtzOBAMXnyG5XUKN7D6tuLrGNnyF091y40TLnQb027GO6gwBarv45A43kpZb_XamkxXeUdlDVotZms_1Pc3Bp-ZpSOUoW90qq0jN1WlFLueT3YWOkuR6JoxMuO5CbzvESbLTtLLyftZYFcKhcZVJ9aM0KPwaN815miiJv8NEwPsxFMFAyPtsuyWx_ezdD9E3vnCWe1B4EnZ9jGYj",
    badge: "Adult Rehab"
  },
  {
    id: "tm-4",
    name: "Meera Venkatesh",
    role: "Senior Speech & Language Pathologist",
    qualifications: "MASLP, Certified Hanen Instructor, PROMPT Certified",
    specialization: "Early Language Delay, Apraxia of Speech, Pragmatic Social Skills",
    experience: "10+ Years",
    bio: "Meera works with toddlers, children, and teenagers to unlock speech fluency, conversational rhythm, and functional communication using child-centric games and visual AAC tools.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtpvsYh7b9nkiail9GCwfzeFcF0R7SHabY1VQMhjRhz2QmLEiNjVUtU3MzYK7ZIZdmcACHuldhlibOZZ_1Q343k0sWQwF89tecyzVv3kh72gY3QP1qEAAHca7JW1ZuSsadAwHXzEgs_GNSpvhd6KyqLdkWOiyLlLL4p7-omwLLI3JTWKizvscdDps9w2mYGbn9JTr79plx8XnTuKFvOnc1r87S1_XGnLg_g0kF5C8WCa2ojmCsGaJH",
    badge: "Speech Pathologist"
  },
  {
    id: "tm-5",
    name: "Siddharth Verma",
    role: "Special Educator & Remedial Lead",
    qualifications: "B.Ed. Special Education (LD), Orton-Gillingham Certified",
    specialization: "Dyslexia Remediation, Academic Accommodations, Dyscalculia",
    experience: "8+ Years",
    bio: "Siddharth empowers neurodivergent learners with multi-sensory reading toolkits, memory strategies, and board exam advocacy so school becomes a place of achievement rather than struggle.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlbe3Oh0WmwHKz--R1N8GSAqlqaDZsWQeRCtZhcQGkjvSGiQKSTcwVR7GwvtkUZrztNYuK4hr13S_HDlxLuKGWjhikut6gGIeolaGajR5s4HOdbFYFmolkz6xN8oR8RJlt5dwdLQyipEOc-BeFFgNMFogP-UfePvq0zI0b7G4-vbPBl3vuZvyJv3ngA3lHvkxeC_qaFV3czCbXH3JAo3P_2OfUMFMxdnp23snWQ0YZlNhqXiG4Jgep",
    badge: "Remedial Lead"
  }
];
