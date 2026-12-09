export type Service = {
  path: string;
  name: string;
  menuSubtitle: string;
  previewKicker: string;
  previewStat: string;
  previewText: string;
  kicker: string;
  title: string;
  lead: string;
  hero: string;
  card: string;
  cardTitle: string;
  cardText: string;
  result: string;
  section: string;
  items: [string, string][];
};

export const services: Service[] = [
  {
    path: "videoproduction",
    name: "Cinematography & Video Production",
    menuSubtitle: "On-site cinema shoots, lighting & dynamic edits",
    previewKicker: "SERVICE 01 · CINEMA GRADE",
    previewStat: "01",
    previewText: "Directed lighting, gimbal stabilization, dynamic pacing & colour grading",
    kicker: "Service 01 • Commercial-Grade Production",
    title: "Cinematography & video production.",
    lead: "Professional on-site camera shoots with directed lighting, gimbal stabilization and cinema-grade equipment paired with dynamic post-production.",
    hero: "/assets/img/hero-video.webp",
    card: "/assets/img/svc-video.webp",
    cardTitle: "Commercial-grade visual storytelling.",
    cardText: "On-site cinema shoots, directed lighting, gimbal stabilization, motion text and colour grading.",
    result: "Scripted to hold attention. Graded to command authority.",
    section: "Cinema production & dynamic post-production.",
    items: [
      ["On-site cinema shoots.", "Directed lighting, gimbal stabilization and cinema-grade camera workflows on location."],
      ["Dynamic pacing & editing.", "Sharp cuts engineered for retention across Reels, YouTube and brand films."],
      ["Trending audio & motion text.", "Kinetic typography and sound design tailored to stop the scroll."],
      ["Commercial colour grading.", "Rich, high-contrast visual finishing that matches a premium brand identity."],
    ],
  },
  {
    path: "contentmarketing",
    name: "Content Strategy & Copywriting",
    menuSubtitle: "Narratives, short-form scripts & persuasive copy",
    previewKicker: "SERVICE 02 · NARRATIVE",
    previewStat: "02",
    previewText: "Targeted content planning, video scripts & persuasive ad copy",
    kicker: "Service 02 • Strategy & Storytelling",
    title: "Content strategy & copywriting.",
    lead: "Tired of slow social media growth? We build targeted content planning, social media narratives, short-form video scripts and persuasive advertising copy.",
    hero: "/assets/img/hero-content.webp",
    card: "/assets/img/svc-content.webp",
    cardTitle: "Narratives built for memory, not noise.",
    cardText: "Targeted content planning, short-form video scripts, persuasive ad copy and brand storytelling.",
    result: "Clear positioning. Unmistakable brand voice.",
    section: "Every word engineered for recall and action.",
    items: [
      ["Targeted content planning.", "Diagnostic topic architecture aligned with audience intent and business goals."],
      ["Social media narrative.", "Cohesive storytelling that differentiates your brand from generic competitors."],
      ["Short-form video scripts.", "Hook-first scripts designed specifically for on-camera authority and retention."],
      ["Persuasive ad copywriting.", "Conversion-focused headlines and brand storytelling built to drive enquiries."],
    ],
  },
  {
    path: "socialmediamanagement",
    name: "Social Media Management",
    menuSubtitle: "End-to-end Instagram & Facebook management",
    previewKicker: "SERVICE 03 · @momento_growth",
    previewStat: "03",
    previewText: "Grid aesthetic curation, scheduling, community & monthly analytics",
    kicker: "Service 03 • Instagram & Facebook",
    title: "Social media management.",
    lead: "End-to-end Instagram and Facebook management covering grid aesthetic curation, content scheduling, community management and monthly analytics reporting.",
    hero: "/assets/img/hero-content.webp",
    card: "/assets/img/svc-brand.webp",
    cardTitle: "End-to-end presence that builds trust.",
    cardText: "Grid aesthetic curation, consistent scheduling, active community care and monthly reporting.",
    result: "No generic posting packages. Strategic brand growth.",
    section: "Disciplined channel management under one creative roof.",
    items: [
      ["Grid aesthetic curation.", "High-contrast visual grids curated to project immediate brand authority."],
      ["Consistent scheduling.", "Strategic publishing cadence across Instagram and Facebook formats."],
      ["Community management.", "Thoughtful engagement across comments and messages to nurture buyer trust."],
      ["Monthly analytics reporting.", "Clear performance insights tracking reach, retention and audience growth."],
    ],
  },
  {
    path: "performancemarketing",
    name: "Performance Ads",
    menuSubtitle: "Meta & Google Ads focused on leads, footfall & ROAS",
    previewKicker: "SERVICE 04 · DISTRIBUTION",
    previewStat: "04",
    previewText: "Qualified leads, verified footfall, A/B testing & ROAS optimisation",
    kicker: "Service 04 • Meta & Google Ads",
    title: "Performance ads built for ROI.",
    lead: "Meta and Google advertising campaigns focused on qualified leads, verified footfall, continuous optimisation, A/B testing and Return on Ad Spend (ROAS).",
    hero: "/assets/img/hero-ads.webp",
    card: "/assets/img/svc-ads.webp",
    cardTitle: "Turn creative attention into revenue.",
    cardText: "Meta and Google campaigns tuned for qualified leads, verified footfall, A/B testing and ROAS.",
    result: "Every campaign tested. Every conversion tracked.",
    section: "Performance distribution powered by commercial-grade creative.",
    items: [
      ["Qualified lead generation.", "Meta and Google funnels structured to attract high-intent local buyers."],
      ["Verified store & clinic footfall.", "Geo-targeted regional campaigns engineered to bring customers through your doors."],
      ["Structured A/B testing.", "Continuous testing of creative hooks, audiences and offers to lower acquisition cost."],
      ["ROAS & campaign optimisation.", "Ongoing budget steering focused on Return on Ad Spend and real revenue."],
    ],
  },
  {
    path: "seo",
    name: "Local SEO & Search Visibility",
    menuSubtitle: "Google Maps, on-page SEO & Tri-Cities search",
    previewKicker: "SERVICE 05 · TRI-CITIES",
    previewStat: "05",
    previewText: "On-page SEO, Google Maps & high-intent regional keywords",
    kicker: "Service 05 • Warangal, Hanamkonda & Kazipet",
    title: "Local SEO & search visibility.",
    lead: "On-page SEO, local SEO, Google Maps optimisation and high-intent regional keyword targeting across Warangal, Hanamkonda, Kazipet and Telangana.",
    hero: "/assets/img/hero-seo.webp",
    card: "/assets/img/svc-seo.webp",
    cardTitle: "Own high-intent regional search.",
    cardText: "On-page SEO, Google Maps optimisation and local search visibility across the Tri-Cities.",
    result: "Found first locally. Chosen with confidence.",
    section: "Regional search visibility built for lasting authority.",
    items: [
      ["Google Maps optimisation.", "Profile completeness, service categories, updates and local trust signals."],
      ["High-intent regional keywords.", "Targeted search rankings across Warangal, Hanamkonda and Kazipet."],
      ["On-page SEO foundations.", "Clean metadata, semantic headings, speed and crawlable page architecture."],
      ["Diagnostic rank tracking.", "Transparent visibility reporting tied to calls, direction clicks and enquiries."],
    ],
  },
  {
    path: "websitedesign",
    name: "Brand Development & Digital Assets",
    menuSubtitle: "Visual identity, logo architecture, websites & apps",
    previewKicker: "SERVICE 06 · AUTHORITY",
    previewStat: "06",
    previewText: "Visual identity, logo architecture, websites & application builds",
    kicker: "Service 06 • Identity, Web & Applications",
    title: "Brand development & digital assets.",
    lead: "Visual identity, logo architecture, brand positioning, website development, application development and complete digital brand authority.",
    hero: "/assets/img/hero-web.webp",
    card: "/assets/img/svc-web.webp",
    cardTitle: "Unforgettable digital brand authority.",
    cardText: "Visual identity, logo architecture, positioning, website development and application builds.",
    result: "Compete on memory, never on price.",
    section: "Complete identity and digital engineering under one roof.",
    items: [
      ["Visual identity & logo architecture.", "Distinctive marks, colour systems and typography designed for lasting recall."],
      ["Strategic brand positioning.", "Clear market differentiation backed by our single-client-per-sector model."],
      ["Website development.", "Fast, responsive websites engineered to convert attention into direct enquiries."],
      ["Application & digital assets.", "Custom digital products and cohesive brand systems built for scale."],
    ],
  },
];
