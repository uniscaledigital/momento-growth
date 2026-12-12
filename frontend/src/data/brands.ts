export type BrandReel = {
  id: string;
  /** Original Instagram Reel reference URL */
  instagramReelUrl: string;
  /** Organized target path inside public/assets/brand-reels/<folder>/<id>.mp4 */
  expectedMp4Path: string;
  /** Browser-compatible rendition, or the original when it is already H.264. */
  video?: string;
  /** Optional vertical 9:16 poster image path */
  thumbnail?: string;
};

export type Brand = {
  slug: string;
  name: string;
  category: string;
  logo: string;
  thumb: string;
  isLogo?: boolean;
  reelsFolder: string;
  instagramUsername: string;
  instagramUrl: string;
  reels: BrandReel[];
};

/**
 * Build a centralized Reel entry tied to a specific brand folder under
 * `frontend/public/assets/brand-reels/<folder>/`.
 */
function reelRef(
  folder: string,
  id: string,
  format?: "original" | "compatible",
): BrandReel {
  const mediaPath = `/assets/brand-reels/${folder}/${id}`;
  const expectedMp4Path = `${mediaPath}.mp4`;
  return {
    id,
    instagramReelUrl: `https://www.instagram.com/reel/${id}/`,
    expectedMp4Path,
    video: format && (format === "compatible" ? `${mediaPath}.h264.mp4` : expectedMp4Path),
    thumbnail: format && `${mediaPath}.poster.webp`,
  };
}

/**
 * Centralized brand and Instagram Reels configuration for Momento Growth.
 * Use "compatible" when the original needs a separate H.264 rendition.
 */
export const brands: Brand[] = [
  {
    slug: "netha-vastra",
    name: "Netha Vastra",
    category: "Handloom & Apparel",
    logo: "/assets/brand/netha-vastra.png",
    thumb: "/assets/brand/netha-vastra.png",
    isLogo: true,
    reelsFolder: "netha-vastra",
    instagramUsername: "netha_vastra",
    instagramUrl: "https://www.instagram.com/netha_vastra/",
    reels: [
      reelRef("netha-vastra", "Dgt_mmsSpA4", "compatible"),
      reelRef("netha-vastra", "DgoxHGdSWQi", "compatible"),
    ],
  },
  {
    slug: "sunshine-dental-clinic",
    name: "Sunshine Dental Clinic",
    category: "Healthcare & Dental Care",
    logo: "/assets/brand/sunshine-dental-clinic.png",
    thumb: "/assets/brand/sunshine-dental-clinic.png",
    isLogo: true,
    reelsFolder: "sunshine-dental-clinic",
    instagramUsername: "sunshinedental.hanmakonda",
    instagramUrl: "https://www.instagram.com/sunshinedental.hanmakonda/",
    reels: [
      reelRef("sunshine-dental-clinic", "DfzeO3mxVpL", "compatible"),
      reelRef("sunshine-dental-clinic", "DfSJrnrx3Xt", "compatible"),
      reelRef("sunshine-dental-clinic", "De60N0VxrbJ", "compatible"),
    ],
  },
  {
    slug: "srasthu-swagruha-foods",
    name: "Srasthu Swagruha Foods",
    category: "Heritage Foods & Hospitality",
    logo: "/assets/brand/srasthu-swagruha-foods.png",
    thumb: "/assets/brand/srasthu-swagruha-foods.png",
    isLogo: true,
    reelsFolder: "srasthu-swagruha-foods",
    instagramUsername: "srirasthu_swagruhafoods",
    instagramUrl: "https://www.instagram.com/srirasthu_swagruhafoods/",
    reels: [
      reelRef("srasthu-swagruha-foods", "DfeRcVRBdsP", "compatible"),
      reelRef("srasthu-swagruha-foods", "DeRs8VIBYAq", "compatible"),
      reelRef("srasthu-swagruha-foods", "DgKhTD8vUa6", "compatible"),
    ],
  },
  {
    slug: "kakatiya-tyres",
    name: "Kakatiya Tyres",
    category: "Automotive & Tyres",
    logo: "/assets/brand/kakatiya-tyres.png",
    thumb: "/assets/brand/kakatiya-tyres.png",
    isLogo: true,
    reelsFolder: "kakatiya-tyres",
    instagramUsername: "kakatiya__tyres_hnk",
    instagramUrl: "https://www.instagram.com/kakatiya__tyres_hnk/",
    reels: [
      reelRef("kakatiya-tyres", "DfcY89mBO9K", "compatible"),
      reelRef("kakatiya-tyres", "Df197VhhEHe", "compatible"),
      reelRef("kakatiya-tyres", "DfuaOrFNb9P", "compatible"),
    ],
  },
  {
    slug: "vara-siddhi-silks",
    name: "Vara Siddhi Silks",
    category: "Silk Sarees & Couture",
    logo: "/assets/brand/vara-siddhi-silks-clean.png",
    thumb: "/assets/brand/vara-siddhi-silks-clean.png",
    isLogo: true,
    reelsFolder: "vara-siddhi-silks",
    instagramUsername: "varasiddisilksofficial",
    instagramUrl: "https://www.instagram.com/varasiddisilksofficial/",
    reels: [
      reelRef("vara-siddhi-silks", "DeMnXjRPo6Z", "compatible"),
      reelRef("vara-siddhi-silks", "DgFgkghvH7h", "compatible"),
      reelRef("vara-siddhi-silks", "DfpAJtgvWa3", "compatible"),
    ],
  },
  {
    slug: "connect-global-consultants",
    name: "Connect Global Consultants",
    category: "Overseas Education & Visa Consulting",
    logo: "/assets/brand/connect-global-consultants-clean.png",
    thumb: "/assets/brand/connect-global-consultants-clean.png",
    isLogo: true,
    reelsFolder: "connect-global-consultants",
    instagramUsername: "connectglobalconsultants",
    instagramUrl: "https://www.instagram.com/connectglobalconsultants/",
    reels: [
      reelRef("connect-global-consultants", "DfuR1gbvNLW", "compatible"),
      reelRef("connect-global-consultants", "DdeB5povMFD", "compatible"),
      reelRef("connect-global-consultants", "DfMpopXvCmI", "compatible"),
    ],
  },
  {
    slug: "ishwan-projects",
    name: "Ishwan Projects",
    category: "Real Estate & Infrastructure",
    logo: "/assets/brand/ishwan-projects-clean.png",
    thumb: "/assets/brand/ishwan-projects-clean.png",
    isLogo: true,
    reelsFolder: "ishwan-projects",
    instagramUsername: "santhoshporika",
    instagramUrl: "https://www.instagram.com/santhoshporika/",
    reels: [reelRef("ishwan-projects", "DeqYa-8z8Xx", "compatible")],
  },
  {
    slug: "prince-autocrafts-warangal",
    name: "Prince Autocrafts Warangal",
    category: "Two-Wheeler Dealership • Vespa & Aprilia",
    logo: "/assets/brand/prince-autocrafts-warangal-clean.png",
    thumb: "/assets/brand/prince-autocrafts-warangal-clean.png",
    isLogo: true,
    reelsFolder: "prince-autocrafts",
    instagramUsername: "vespa_aprilia_warangal",
    instagramUrl: "https://www.instagram.com/vespa_aprilia_warangal/",
    reels: [reelRef("prince-autocrafts", "DgSP-s_P55c", "compatible")],
  },
  {
    slug: "aqua-me",
    name: "Aqua Me",
    category: "Packaged Drinking Water & Beverages",
    logo: "/assets/brand/aqua-me-clean.png",
    thumb: "/assets/brand/aqua-me-clean.png",
    isLogo: true,
    reelsFolder: "aqua-me",
    instagramUsername: "aquame.official",
    instagramUrl: "https://www.instagram.com/aquame.official/",
    reels: [reelRef("aqua-me", "DgxGB9MS2UO", "original")],
  },
  {
    slug: "laggam-by-abhiram",
    name: "Laggam by Abhiram Eventzz",
    category: "Weddings & Event Management",
    logo: "/assets/brand/laggam-by-abhiram-clean.png",
    thumb: "/assets/brand/laggam-by-abhiram-clean.png",
    isLogo: true,
    reelsFolder: "laggam-by-abhiram",
    instagramUsername: "abhiram_ar__",
    instagramUrl: "https://www.instagram.com/abhiram_ar__/",
    reels: [reelRef("laggam-by-abhiram", "DgP9J64ThL_", "original")],
  },
];
