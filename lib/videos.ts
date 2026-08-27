export interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  type: "youtube" | "instagram" | "mp4";
  category: "Parent Tips" | "Therapy Sessions" | "Child Activities" | "Educational" | "Center Updates";
  date: string;
  duration?: string;
  featured?: boolean;
}

export const videosData: VideoItem[] = [
  {
    id: "vid-1",
    title: "Understanding Sensory Overload: Practical Calming Strategies at Home",
    description: "Our Senior Occupational Therapist demonstrates sensory grounding techniques and home modifications that help soothe overstimulated children.",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuDY3eIvJ2hUVat3-tXjezj_MISIkM8HMhFbRw2He_ajDEKtYiaRtT5WUOIbHLtNVKGyu0dJ96bD5qTqP0kbgWIZZRCRaVrjzL2V9x33_B6BeVbT2BMqRoI6Je4kbZnPDz4KdLCLhbDS6989Fl-ODJCU1gzJeQ9F1GIeZIirHpOlq7AjAKGTvmTDAk5kXD0PDbWCTJ_9DAyHQDIpjM_0J7aQjUpkuB6khmljLIYLdE-dZfFNjeeIbo7G",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    type: "youtube",
    category: "Parent Tips",
    date: "Oct 15, 2024",
    duration: "4:32",
    featured: true
  },
  {
    id: "vid-2",
    title: "Inside a Speech & Language Therapy Session at CUBBE",
    description: "A glimpse into articulation drills, expressive language games, and AAC device integration in our child-friendly therapy suite.",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCceIEayfY7wn9QfOAuLBoEIQTSyjUI45iR8NU2L-T4BXqw4H_-RpCrNNvy1Ppi1S6Pw37MTuOa7ih8uMZD00CRi03ahUgQsq4em9hLQS6KFZIJljDFTymFSSbYaMQam08Yir6pYlr_b5K74slsASvQDbwEOlhzf5WMc_nduXDT1tnaLVB4u8pE_tICtnwUutwAGZ3CNGo8Zur9UyX3wQYYWIIgreORZRRyNg52LQp8RIi7PSTXR0O",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    type: "youtube",
    category: "Therapy Sessions",
    date: "Oct 10, 2024",
    duration: "6:15",
    featured: true
  },
  {
    id: "vid-3",
    title: "5 Motor Skill Activities You Can Do with Everyday Objects",
    description: "Quick, fun, and evidence-based fine motor activities using clothespins, pasta, and playdough to build hand strength.",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtpvsYh7b9nkiail9GCwfzeFcF0R7SHabY1VQMhjRhz2QmLEiNjVUtU3MzYK7ZIZdmcACHuldhlibOZZ_1Q343k0sWQwF89tecyzVv3kh72gY3QP1qEAAHca7JW1ZuSsadAwHXzEgs_GNSpvhd6KyqLdkWOiyLlLL4p7-omwLLI3JTWKizvscdDps9w2mYGbn9JTr79plx8XnTuKFvOnc1r87S1_XGnLg_g0kF5C8WCa2ojmCsGaJH",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    type: "youtube",
    category: "Child Activities",
    date: "Sep 28, 2024",
    duration: "3:48",
    featured: false
  },
  {
    id: "vid-4",
    title: "What Happens During a Neurodevelopmental Evaluation?",
    description: "Clinical Psychologist Dr. Rahul Sharma explains how developmental markers are observed without putting undue pressure on the child.",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKnojuY7RTiN6xWJw9HubmVqBEt8dvL6WgwJ-WDtxKfElyfu_v4OViHG0JKUbUvigjquHMsA4fxV78oNKJyjW3P2OALASkHFqkvVzZC0sGtUyw9-hDbarUIilDKOMg8YDR6y36TNcRP9UT5IxTjn908qE2fCdq7AQ5wgupZvUFo1d7lxLMnKkKrg_bWBrDdLyFhtE-fWGuQZOuPfKjhSHEG_o18iUVNT9FbBcf1buMcQqLvXIl1DSY",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    type: "youtube",
    category: "Educational",
    date: "Sep 20, 2024",
    duration: "8:20",
    featured: false
  },
  {
    id: "vid-5",
    title: "Quick 2-Minute Breathing Drill for Panic & Work Anxiety [Reel]",
    description: "Box breathing and physiological sigh technique you can do discreetly at your desk to rapidly decrease cortisol and heart rate.",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfS-5aLrI1cQCT59_CVfJCX_N2bV3ia8v__tUiNtzOBAMXnyG5XUKN7D6tuLrGNnyF091y40TLnQb027GO6gwBarv45A43kpZb_XamkxXeUdlDVotZms_1Pc3Bp-ZpSOUoW90qq0jN1WlFLueT3YWOkuR6JoxMuO5CbzvESbLTtLLyftZYFcKhcZVJ9aM0KPwaN815miiJv8NEwPsxFMFAyPtsuyWx_ezdD9E3vnCWe1B4EnZ9jGYj",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    type: "instagram",
    category: "Educational",
    date: "Sep 15, 2024",
    duration: "1:15",
    featured: false
  },
  {
    id: "vid-6",
    title: "Touring Our New Multi-Sensory Gym in South Extension",
    description: "Take a virtual walkthrough of our newly expanded facility featuring suspended equipment, climbing walls, and calm lighting zones.",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNlv6Rk2L0sC8F2_ya-YBwaSfVVX60KeG66VkRnA6UzFhagzBOelq7KpN2vyPkTGflkhcv_zU-kRa3x0u0T76Xkhh9WH-mJywDMqHLlcwoUw7YJtZc6rot_0Quy-6dMp26PMIDiLDOZo09qtW3HuElUAnTN2VYsjSzJQJoU7cnENz3TDLELFNVbU_eRLUwW34LyKPvl5lzxR_86KN-EhSnZ3C7UsQl3gQ16YHcgf8VxCM7fKpXIx--",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    type: "youtube",
    category: "Center Updates",
    date: "Sep 02, 2024",
    duration: "5:10",
    featured: false
  }
];
