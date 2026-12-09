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
    path: "performancemarketing",
    name: "Performance marketing",
    menuSubtitle: "Google Ads & Meta Ads that pay back",
    previewKicker: "GOOGLE ADS · BOSCH",
    previewStat: "4.5x",
    previewText: "Return on ad spend for a Bosch showroom",
    kicker: "Google Ads & Meta Ads agency",
    title: "Ads that pay for themselves.",
    lead: "Search, YouTube, Facebook and Instagram ads, tuned every week against cost per lead and revenue. Every rupee is tracked.",
    hero: "/assets/img/hero-ads.webp",
    card: "/assets/img/svc-ads.webp",
    cardTitle: "Stop paying for clicks that never call.",
    cardText: "Google Ads, Meta Ads and lead generation, tuned every week against cost per lead.",
    result: "Spend less to win more. Every rupee tracked.",
    section: "Every ad channel your buyers use. Run by one team.",
    items: [
      ["Show up when they search.", "Ads on the exact words your buyers type, like the treatment, the product or near me."],
      ["Google’s full network, one budget.", "Search, Maps, YouTube and Display, steered by your conversion data."],
      ["Lead ads that fill the calendar.", "Meta lead forms and Reels ads for people likely to need you."],
      ["Know what every lead cost.", "Calls, forms and WhatsApp clicks tracked back to the ad that won them."],
    ],
  },
  {
    path: "seo",
    name: "SEO & local SEO",
    menuSubtitle: "Top rankings on Google & Maps",
    previewKicker: "LOCAL SEO · CLINICS",
    previewStat: "#1",
    previewText: "Map pack rankings across Vijayawada & Vizag",
    kicker: "SEO services in Vijayawada & Visakhapatnam",
    title: "Page one. Then the top. Then the calls.",
    lead: "Google Business Profile, Maps rankings and local pages that bring calls, direction requests and walk-ins.",
    hero: "/assets/img/hero-seo.webp",
    card: "/assets/img/svc-seo.webp",
    cardTitle: "Your competitors are on page one. Are you?",
    cardText: "Local SEO, Google Business and content that ranks for what your buyers search.",
    result: "Found first. Chosen first.",
    section: "Everything Google needs to rank you. Done in-house.",
    items: [
      ["Win the map pack.", "Categories, services, photos, posts and Q&A kept current every month."],
      ["Rank where your buyers are.", "Pages and signals for Vijayawada, Visakhapatnam and the areas you serve."],
      ["Fix what blocks rankings.", "Speed, mobile layout, indexing and structured data, fixed first."],
      ["Numbers, not vibes.", "Keyword positions, Google Business views, calls and enquiries."],
    ],
  },
  {
    path: "websitedesign",
    name: "Website design",
    menuSubtitle: "Fast sites that bring enquiries",
    previewKicker: "WEB DESIGN · CONVERSION",
    previewStat: "3.2x",
    previewText: "More enquiry calls after site relaunch",
    kicker: "Website design & development",
    title: "Websites built to bring enquiries.",
    lead: "Fast, mobile-first websites and landing pages that turn visits into calls, forms and WhatsApp chats.",
    hero: "/assets/img/hero-web.webp",
    card: "/assets/img/svc-web.webp",
    cardTitle: "A website that answers the phone for you.",
    cardText: "Fast, mobile-first websites and landing pages that turn visits into enquiries.",
    result: "Built to be found. Built to be chosen.",
    section: "Everything a site needs to sell. Made in-house.",
    items: [
      ["Your best salesperson, online.", "Service, about, team and contact pages that answer buyers’ questions."],
      ["One page, one action.", "Pages for ads and campaigns, built to turn clicks into enquiries."],
      ["Pages that load fast.", "Light code and compressed images, so visitors don’t wait."],
      ["Every way to say yes.", "Enquiry forms, click-to-call and WhatsApp buttons, all tracked."],
    ],
  },
  {
    path: "branding",
    name: "Branding",
    menuSubtitle: "Logo, colours and voice in one system",
    previewKicker: "BRANDING · LAUNCHES",
    previewStat: "14+",
    previewText: "Restaurants, cafés and clinics ready on day one",
    kicker: "Branding agency in Vijayawada & Visakhapatnam",
    title: "Be remembered, not compared.",
    lead: "Positioning, logo, colours and voice in one system your team can use.",
    hero: "/assets/brand/shot-raaga-s.webp",
    card: "/assets/img/svc-brand.webp",
    cardTitle: "Be remembered, not compared.",
    cardText: "Positioning, logo, colours and voice in one system your team can use.",
    result: "Doors open. Brand ready.",
    section: "Everything with your name on it.",
    items: [
      ["Logo & identity", "The mark, colours and type, ready for every size."],
      ["Menus & packaging", "Menus, bags, boxes, cups and labels."],
      ["Signage & spaces", "Shop boards, reception walls and wayfinding."],
      ["Social & guidelines", "Post templates and one guide your team can follow."],
    ],
  },
  {
    path: "videoproduction",
    name: "Video production",
    menuSubtitle: "Ad films, Reels and doctor videos",
    previewKicker: "VIDEO · PRODUCTION",
    previewStat: "100%",
    previewText: "Scripted, shot and edited by our in-house crew",
    kicker: "Video production company",
    title: "Videos that sell while you sleep.",
    lead: "Brand films, ad films, Reels, YouTube and doctor videos, scripted, shot and edited in-house.",
    hero: "/assets/img/hero-video.webp",
    card: "/assets/img/svc-video.webp",
    cardTitle: "Stop the scroll in the first second.",
    cardText: "Brand films, ads, Reels and product videos, shot and edited in-house.",
    result: "Scripted to hold attention. Shot to sell.",
    section: "Every video your brand needs. Shot in-house.",
    items: [
      ["Your story, told well.", "Films about your business, your people and why customers choose you."],
      ["Ads people watch to the end.", "Video ads for YouTube, Instagram and Facebook, made to sell."],
      ["A hook in second one.", "Vertical videos scripted for retention on Instagram and YouTube."],
      ["Cut for attention.", "Captions, music and pacing that keep people watching."],
    ],
  },
  {
    path: "contentmarketing",
    name: "Content creation",
    menuSubtitle: "Reels, posts and shoots every month",
    previewKicker: "CONTENT · SOCIAL",
    previewStat: "30/mo",
    previewText: "Planned shoots, Reels and carousels shipped monthly",
    kicker: "Content creation agency",
    title: "From scrolled past to can’t stop watching.",
    lead: "Reels, Shorts, YouTube and posts, planned, shot and edited by one team.",
    hero: "/assets/img/hero-content.webp",
    card: "/assets/img/svc-content.webp",
    cardTitle: "Show up every day without lifting a finger.",
    cardText: "Photos, carousels, blogs and short videos, made to a monthly calendar.",
    result: "Posting and hoping? Or planning and growing.",
    section: "Every month, a little sharper.",
    items: [
      ["Who’s watching?", "We study your buyers, your competitors and what already works in your niche."],
      ["What should you be known for?", "Content pillars, a voice and a monthly calendar."],
      ["How do you stop the thumb?", "A hook that lands in the first second, then one clear idea per video."],
      ["What’s working next?", "Reach, followers, watch time and enquiries in one monthly report."],
    ],
  },
];
