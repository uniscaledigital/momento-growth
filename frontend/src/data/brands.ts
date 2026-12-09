export type Brand = {
  slug: string;
  name: string;
  category: string;
  thumb: string;
  hero?: string;
  gallery?: string[];
};

/**
 * Editable portfolio showcase slots structured around Momento Growth's
 * six target industry verticals and creative capabilities.
 * No client partnerships are claimed unless verified and published.
 */
export const brands: Brand[] = [
  {
    slug: "case-study-01",
    name: "Healthcare Showcase",
    category: "Healthcare & Specialty Care · Editable Slot",
    thumb: "/assets/brand/shot-anil-ent-s.webp",
  },
  {
    slug: "case-study-02",
    name: "Hospitality Showcase",
    category: "Hospitality & Lifestyle · Editable Slot",
    thumb: "/assets/brand/shot-raaga-s.webp",
    hero: "/assets/brand/p/raaga-02-l.webp",
    gallery: ["/assets/brand/p/raaga-00-s.webp", "/assets/brand/p/raaga-01-s.webp"],
  },
  {
    slug: "case-study-03",
    name: "Boutique Café Showcase",
    category: "Hospitality & Lifestyle · Editable Slot",
    thumb: "/assets/brand/shot-kairo-s.webp",
  },
  {
    slug: "case-study-04",
    name: "Experiential Dining",
    category: "Hospitality & Lifestyle · Editable Slot",
    thumb: "/assets/brand/shot-bengaluru-bhavan-s.webp",
  },
  {
    slug: "case-study-05",
    name: "Dental Chain Concept",
    category: "Healthcare & Specialty Care · Editable Slot",
    thumb: "/assets/brand/shot-gottipati-s.webp",
  },
  {
    slug: "case-study-06",
    name: "Luxury Dining Lounge",
    category: "Hospitality & Lifestyle · Editable Slot",
    thumb: "/assets/brand/shot-trove-s.webp",
  },
  {
    slug: "case-study-07",
    name: "Specialty Clinic Concept",
    category: "Healthcare & Specialty Care · Editable Slot",
    thumb: "/assets/brand/shot-srikanth-spine-s.webp",
  },
  {
    slug: "case-study-08",
    name: "Retail Packaging System",
    category: "Retail & Auto Showrooms · Editable Slot",
    thumb: "/assets/brand/shot-kashmir-drizzle-s.webp",
  },
  {
    slug: "case-study-09",
    name: "Aesthetic Clinic Concept",
    category: "Wellness & Personal Care · Editable Slot",
    thumb: "/assets/brand/shot-vaishnavi-s.webp",
  },
  {
    slug: "case-study-10",
    name: "Lifestyle Lounge Concept",
    category: "Hospitality & Lifestyle · Editable Slot",
    thumb: "/assets/brand/shot-omnia-s.webp",
  },
  {
    slug: "case-study-11",
    name: "Diagnostic & Health Tech",
    category: "Healthcare & Specialty Care · Editable Slot",
    thumb: "/assets/brand/shot-medsdaily-s.webp",
  },
  {
    slug: "case-study-12",
    name: "Fine-Dining Concept",
    category: "Hospitality & Lifestyle · Editable Slot",
    thumb: "/assets/brand/shot-kranti-s.webp",
  },
  {
    slug: "case-study-13",
    name: "Specialist Practice",
    category: "Healthcare & Specialty Care · Editable Slot",
    thumb: "/assets/brand/shot-anil-vertigo-s.webp",
  },
  {
    slug: "case-study-14",
    name: "Wellness & Heritage",
    category: "Wellness & Personal Care · Editable Slot",
    thumb: "/assets/brand/shot-dr-raos-s.webp",
  },
];
