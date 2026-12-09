/**
 * Official Momento Growth brand data, Tri-Cities positioning,
 * three differentiators, four-step framework, six target industries,
 * and verified contact endpoints.
 */
export const BRAND = {
  name: "MOMENTO GROWTH",
  shortName: "Momento Growth",
  tagline: "The 1st Dedicated Creative Growth & Brand Marketing Agency in Tri-Cities.",
  regions: "Warangal | Hanamkonda | Kazipet | Telangana",
  regionsShort: "Warangal • Hanamkonda • Kazipet",
  description:
    "Momento Growth is a full-service creative growth and brand scaling venture combining commercial-grade visual production, diagnostic marketing strategy and performance distribution to build brand authority and revenue growth.",
  consultativeNote:
    "We follow a consultative and diagnostic approach rather than offering generic social media posting packages.",
  positioning: "Most businesses compete on price. Unforgettable brands compete on memory.",
  heroHook: "Tired of slow social media growth?",
  heroSubHook: "Your brand needs creative marketing.",
  fivePillarsSummary:
    "Building unforgettable brands through visual identity, brand voice, customer experience, trust and reputation.",
  fivePillars: [
    "Visual Identity",
    "Brand Voice",
    "Customer Experience",
    "Trust",
    "Reputation",
  ] as const,
  logoSrc: "/assets/brand/momento-growth-logo.png",
  logoFallbackSrc: "/assets/brand/momento-growth-logo.jpg",
  instagramHandle: "momento_growth",
  instagramUrl: "https://www.instagram.com/momento_growth?bqrl=Ym9zd3EwNDc0NXQ5",
  whatsappDisplay: "+91 75691 02251",
  whatsappUrl: "https://wa.me/917569102251",
  /* Easily configurable voice call destination */
  phoneDisplay: "+91 75691 02251",
  phoneHref: "tel:+917569102251",
  copyright: "© 2026 MOMENTO GROWTH. Creative Growth & Brand Marketing Agency — Tri-Cities, Telangana.",
} as const;

export const DIFFERENTIATORS = [
  {
    number: "01",
    title: "Client Per Sector — Category Exclusivity",
    description:
      "A single-client-per-industry exclusivity model within the Tri-Cities, providing dedicated strategic attention without managing competing brands in the same sector.",
  },
  {
    number: "02",
    title: "Diagnostic & Need-Based Approach",
    description:
      "No rigid, fixed bundles. Every business receives a focused diagnostic assessment and is recommended only the services needed to achieve its objectives.",
  },
  {
    number: "03",
    title: "Commercial-Grade Visual Production",
    description:
      "Professional cinematography, directed lighting, scripted narratives, dynamic editing and colour grading built to command authority.",
  },
] as const;

export const OPERATIONAL_FRAMEWORK = [
  {
    stage: "STAGE 01",
    title: "Analyze",
    description:
      "A 360-degree diagnostic audit evaluating your current social media footprint, competitor positioning, local search rankings and visual content quality.",
  },
  {
    stage: "STAGE 02",
    title: "Diagnose",
    description:
      "Identify the exact bottlenecks holding growth back across content retention, brand strategy, local visibility and conversion pipelines.",
  },
  {
    stage: "STAGE 03",
    title: "Plan",
    description:
      "Develop an exclusive creative roadmap recommending the high-impact services required to achieve your target KPIs.",
  },
  {
    stage: "STAGE 04",
    title: "Custom Price",
    description:
      "Create value-driven pricing calibrated to execution scope and expected ROI instead of arbitrary fixed packages.",
  },
] as const;

export const TARGET_INDUSTRIES = [
  {
    number: "01",
    title: "Healthcare & Specialty Care",
    description:
      "Multi-specialty hospitals, diagnostic clinics, fertility centres, dental chains and specialist doctors.",
  },
  {
    number: "02",
    title: "Retail & Auto Showrooms",
    description:
      "Automobile dealerships, commercial two-wheeler showrooms, jewellery boutiques and shopping malls.",
  },
  {
    number: "03",
    title: "Hospitality & Lifestyle",
    description:
      "Fine-dining restaurants, boutique cafes, luxury hotels, premium resorts and experiential dining.",
  },
  {
    number: "04",
    title: "Wellness & Personal Care",
    description:
      "Premium salons, luxury spas, fitness studios, aesthetic wellness clinics and strength gyms.",
  },
  {
    number: "05",
    title: "Real Estate & Infrastructure",
    description:
      "Residential township developers, commercial projects, interior architecture firms and luxury living brands.",
  },
  {
    number: "06",
    title: "Institutions & Professional",
    description:
      "Higher education academies, corporate event organisers, fashion labels and professional B2B services.",
  },
] as const;

export const EXCLUSIVITY_POLICY = {
  kicker: "CATEGORY EXCLUSIVITY",
  headline: "One partner per industry in the Tri-Cities.",
  description:
    "Momento Growth aims to partner with a single business per industry across Warangal, Hanamkonda and Kazipet — ensuring undivided creative focus without representing competing brands. Sector availability is confirmed during your diagnostic consultation.",
} as const;
