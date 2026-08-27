export const siteConfig = {
  clinicName: "CUBBE - Center for Brain Behavior Emotion",
  shortName: "CUBBE",
  tagline: "Delhi-NCR's Most Trusted Center for Developmental Health and Mental Wellness",
  description: "CUBBE provides comprehensive interventions, standardized assessments, and evidence-based therapies for neurodevelopmental conditions in children and adult psychological rehabilitation.",
  phone: "+91 95403 53123",
  phoneSecondary: "+91 98765 43210",
  phoneRaw: "919540353123",
  email: "hello@cubbedevelopmental.com",
  emailSecondary: "contact@cubbe.org",
  address: {
    line1: "South Extension II, Medical Enclave",
    line2: "South Extension",
    city: "New Delhi",
    state: "Delhi",
    postalCode: "110049",
    country: "India",
    full: "South Extension II, New Delhi, Delhi 110049, India",
  },
  whatsappUrl: "https://wa.me/919540353123?text=Hi%20CUBBE%2C%20I%20would%20like%20to%20book%20a%20consultation%20or%20inquire%20about%20your%20services.",
  googleMapsUrl: "https://maps.google.com/?q=CUBBE+Center+for+Brain+Behavior+Emotion+South+Extension+New+Delhi",
  workingHours: "Monday - Saturday: 9:00 AM - 7:00 PM (Sunday by appointment)",
  socials: {
    instagram: "https://instagram.com/cubbedevelopmental",
    facebook: "https://facebook.com/cubbedevelopmental",
    linkedin: "https://linkedin.com/company/cubbe-developmental",
    twitter: "https://twitter.com/cubbe_health",
    youtube: "https://youtube.com/@cubbe_health",
  },
  logo: "https://lh3.googleusercontent.com/aida/AEtjO1X7Pc7UYBodS35-YnQ_DHgBv5yhpH7FAORqNNiSqtQqRdd3Q1zcP_D4WhRvvNT4b_kKK8hYbhFcYioSi94ck0lxPK4jMjC4QlmfGLU-OaU_3-DrZRtUXBcG5ufMcLs5VyR0d-NRRSllEmCuR7XmkbvmGNUlJLKObdbySiFWdkdFNf8gQNH2YhmqA-NkJz2X9e9yAWIhx1X9zjY5sdIf13kw3XxfiuElQ_Gqn02rTHr8LfoEZqrsmztuxg",
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { 
      label: "What We Offer", 
      href: "/services",
      dropdown: [
        { label: "Overview", href: "/services" },
        { label: "Child Care (0-20 yrs)", href: "/services/child-care" },
        { label: "Rehab Care (Adults)", href: "/services/rehab-care" },
        { label: "Schools & Corporate", href: "/services/outreach" },
      ]
    },
    { 
      label: "Therapies", 
      href: "/therapies",
      dropdown: [
        { label: "All Therapies", href: "/therapies" },
        { label: "Speech Therapy", href: "/therapies/speech-therapy" },
        { label: "Occupational Therapy", href: "/therapies/occupational-therapy" },
        { label: "Behavioral Health", href: "/therapies/behavioral-health" },
        { label: "INTER-NEEDS Program", href: "/therapies/inter-needs" },
        { label: "Cognitive Behavior Therapy", href: "/therapies/cbt" },
        { label: "Mindfulness (ACT & MBCT)", href: "/therapies/mindfulness-act-mbct" },
      ]
    },
    { label: "Clinicians", href: "/clinicians" },
    { label: "Gallery", href: "/gallery" },
    { label: "Videos / Reels", href: "/videos" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ]
};
