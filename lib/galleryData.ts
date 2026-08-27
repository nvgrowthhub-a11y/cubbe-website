export interface GalleryItem {
  id: string;
  title: string;
  category: "Sensory Gym" | "Therapy Rooms" | "Clinic Spaces" | "Child Activities";
  image: string;
  description: string;
}

export const galleryData: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Multi-Sensory Pediatric Gym",
    category: "Sensory Gym",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDY3eIvJ2hUVat3-tXjezj_MISIkM8HMhFbRw2He_ajDEKtYiaRtT5WUOIbHLtNVKGyu0dJ96bD5qTqP0kbgWIZZRCRaVrjzL2V9x33_B6BeVbT2BMqRoI6Je4kbZnPDz4KdLCLhbDS6989Fl-ODJCU1gzJeQ9F1GIeZIirHpOlq7AjAKGTvmTDAk5kXD0PDbWCTJ_9DAyHQDIpjM_0J7aQjUpkuB6khmljLIYLdE-dZfFNjeeIbo7G",
    description: "Equipped with suspended vestibular swings, climbing walls, soft landing crash pads, and balance beams to support sensory integration."
  },
  {
    id: "gal-2",
    title: "Welcoming Clinical Reception & Lounge",
    category: "Clinic Spaces",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNlv6Rk2L0sC8F2_ya-YBwaSfVVX60KeG66VkRnA6UzFhagzBOelq7KpN2vyPkTGflkhcv_zU-kRa3x0u0T76Xkhh9WH-mJywDMqHLlcwoUw7YJtZc6rot_0Quy-6dMp26PMIDiLDOZo09qtW3HuElUAnTN2VYsjSzJQJoU7cnENz3TDLELFNVbU_eRLUwW34LyKPvl5lzxR_86KN-EhSnZ3C7UsQl3gQ16YHcgf8VxCM7fKpXIx--",
    description: "Warm, natural wood aesthetic designed to minimize clinical anxiety for children and parents alike."
  },
  {
    id: "gal-3",
    title: "One-on-One Pediatric Play Therapy Suite",
    category: "Therapy Rooms",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCPvBWbDPKuTlkjdYbAT2fZoFMPqoVaPWIg6yrusqx9Znv-6-SAhtxOqUEyeUTN8OV2jKAtzxmxHePx_XgHPyRk_DxYL5edblvc5BYJJRGnlKvMxdrgHz1oTFBnnIC_VqNdtHb7DXlMgMGrIHlxhLyFMVtnC6PitJkttkoDVv9FxvymNZnAf5fSbwzHBvAEN2YD8UPU7z8RcNv6ToLcQyq_s490QzyI11xsTCKytfbQ1uZ5scZyVeth",
    description: "A calming environment with low sensory distractions, specialized ergonomic seating, and multi-sensory learning aids."
  },
  {
    id: "gal-4",
    title: "Fine Motor & Cognitive Skill Station",
    category: "Child Activities",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtpvsYh7b9nkiail9GCwfzeFcF0R7SHabY1VQMhjRhz2QmLEiNjVUtU3MzYK7ZIZdmcACHuldhlibOZZ_1Q343k0sWQwF89tecyzVv3kh72gY3QP1qEAAHca7JW1ZuSsadAwHXzEgs_GNSpvhd6KyqLdkWOiyLlLL4p7-omwLLI3JTWKizvscdDps9w2mYGbn9JTr79plx8XnTuKFvOnc1r87S1_XGnLg_g0kF5C8WCa2ojmCsGaJH",
    description: "Structured fine-motor manipulation games building hand-eye coordination, pencil grip, and patience."
  },
  {
    id: "gal-5",
    title: "Speech & Language Articulation Room",
    category: "Therapy Rooms",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCceIEayfY7wn9QfOAuLBoEIQTSyjUI45iR8NU2L-T4BXqw4H_-RpCrNNvy1Ppi1S6Pw37MTuOa7ih8uMZD00CRi03ahUgQsq4em9hLQS6KFZIJljDFTymFSSbYaMQam08Yir6pYlr_b5K74slsASvQDbwEOlhzf5WMc_nduXDT1tnaLVB4u8pE_tICtnwUutwAGZ3CNGo8Zur9UyX3wQYYWIIgreORZRRyNg52LQp8RIi7PSTXR0O",
    description: "Equipped with interactive vocal mirrors, acoustic damping, flashcards, and AAC digital tablets."
  },
  {
    id: "gal-6",
    title: "Adult Psychotherapy & Consultation Suite",
    category: "Therapy Rooms",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKnojuY7RTiN6xWJw9HubmVqBEt8dvL6WgwJ-WDtxKfElyfu_v4OViHG0JKUbUvigjquHMsA4fxV78oNKJyjW3P2OALASkHFqkvVzZC0sGtUyw9-hDbarUIilDKOMg8YDR6y36TNcRP9UT5IxTjn908qE2fCdq7AQ5wgupZvUFo1d7lxLMnKkKrg_bWBrDdLyFhtE-fWGuQZOuPfKjhSHEG_o18iUVNT9FbBcf1buMcQqLvXIl1DSY",
    description: "Private, soundproof consultation rooms offering comfortable seating and serene ambient lighting for deep psychological work."
  },
  {
    id: "gal-7",
    title: "Collaborative Case Review Conference Room",
    category: "Clinic Spaces",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDpZzlooerE7cnVmsLXaEbW1K7e_i4WGZdVkFkMn4zZ6UtfwpTboblVvHvl5cHQqU4BNvZQbQgOeTSwGLrUdfLzT9J1f_xYyVOCHs3rc90ycvP40eTO8kQicKKZa0tZDYexqLCeMk3VybersrJ95u2tQYgfR5BQtJFvA0Uc0eQvghMRSCPzqXyDvORN3MPBnAdPDpv4BCNmvROzcEMDQ5OraWsg2UfEVZlKBezqUlmnt25I6tYgSAr",
    description: "Where our multidisciplinary team meets weekly to synchronize goals and analyze client progress across disciplines."
  },
  {
    id: "gal-8",
    title: "Sensory Construction & Building Zone",
    category: "Child Activities",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4qZoxcAZFHg6nNlot88e3zb1qVzItPpmv9gLrc_cWccaVzGSejeayD2nCVpLWMMld0AJwqtGh1NX6NBMM-FDwpVO_pTIULd4l4_2p-12QtDW0JMSfJz5QuJ1RxANjpPBmVWfDSn96CYe0_jqT2D3cmI8nHq25FhR7POK_3WjA5A_hWR-9N4muMx_DDziL9Os4Cc3AdL_lkG3pMsLjiDmi6PKzmBHUlhysDT1F3rHOL2wHG_9-LcjK",
    description: "Promoting spatial reasoning, frustration tolerance, and bilateral manipulation through tactile play."
  }
];
