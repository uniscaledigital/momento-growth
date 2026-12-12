export type BrandReel = {
  id: string;
  /** Original Instagram Reel reference URL */
  instagramReelUrl: string;
  /** Organized target path inside public/assets/brand-reels/<folder>/<id>.mp4 */
  expectedMp4Path: string;
  /** Populated once the verified local MP4 file is stored in frontend/public/assets/brand-reels/ */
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
  options?: { video?: string | true; thumbnail?: string },
): BrandReel {
  const expectedMp4Path = `/assets/brand-reels/${folder}/${id}.mp4`;
  return {
    id,
    instagramReelUrl: `https://www.instagram.com/reel/${id}/`,
    expectedMp4Path,
    video: options?.video === true ? expectedMp4Path : options?.video,
    thumbnail: options?.thumbnail,
  };
}

/**
 * Centralized brand and Instagram Reels configuration for Momento Growth.
 * Set `video: true` once the verified MP4 is present at the expected path.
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
      reelRef("netha-vastra", "Dgt_mmsSpA4", { video: "/assets/brand-reels/netha-vastra/Dgt_mmsSpA4.mp4" }),
      reelRef("netha-vastra", "DgoxHGdSWQi", { video: "/assets/brand-reels/netha-vastra/DgoxHGdSWQi.mp4" }),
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
      reelRef("sunshine-dental-clinic", "DfzeO3mxVpL", { video: "/assets/brand-reels/sunshine-dental-clinic/DfzeO3mxVpL.mp4" }),
      reelRef("sunshine-dental-clinic", "DfSJrnrx3Xt", { video: "/assets/brand-reels/sunshine-dental-clinic/DfSJrnrx3Xt.mp4" }),
      reelRef("sunshine-dental-clinic", "De60N0VxrbJ", { video: "/assets/brand-reels/sunshine-dental-clinic/De60N0VxrbJ.mp4" }),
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
      reelRef("srasthu-swagruha-foods", "DfeRcVRBdsP", { video: "/assets/brand-reels/srasthu-swagruha-foods/DfeRcVRBdsP.mp4" }),
      reelRef("srasthu-swagruha-foods", "DeRs8VIBYAq", { video: "/assets/brand-reels/srasthu-swagruha-foods/DeRs8VIBYAq.mp4" }),
      reelRef("srasthu-swagruha-foods", "DgKhTD8vUa6", { video: "/assets/brand-reels/srasthu-swagruha-foods/DgKhTD8vUa6.mp4" }),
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
      reelRef("kakatiya-tyres", "DfcY89mBO9K", { video: "/assets/brand-reels/kakatiya-tyres/DfcY89mBO9K.mp4" }),
      reelRef("kakatiya-tyres", "Df197VhhEHe", { video: "/assets/brand-reels/kakatiya-tyres/Df197VhhEHe.mp4" }),
      reelRef("kakatiya-tyres", "DfuaOrFNb9P", { video: "/assets/brand-reels/kakatiya-tyres/DfuaOrFNb9P.mp4" }),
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
      reelRef("vara-siddhi-silks", "DeMnXjRPo6Z", { video: "/assets/brand-reels/vara-siddhi-silks/DeMnXjRPo6Z.mp4" }),
      reelRef("vara-siddhi-silks", "DgFgkghvH7h", { video: "/assets/brand-reels/vara-siddhi-silks/DgFgkghvH7h.mp4" }),
      reelRef("vara-siddhi-silks", "DfpAJtgvWa3", { video: "/assets/brand-reels/vara-siddhi-silks/DfpAJtgvWa3.mp4" }),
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
      reelRef("connect-global-consultants", "DfuR1gbvNLW", { video: "/assets/brand-reels/connect-global-consultants/DfuR1gbvNLW.mp4" }),
      reelRef("connect-global-consultants", "DdeB5povMFD", { video: "/assets/brand-reels/connect-global-consultants/DdeB5povMFD.mp4" }),
      reelRef("connect-global-consultants", "DfMpopXvCmI", { video: "/assets/brand-reels/connect-global-consultants/DfMpopXvCmI.mp4" }),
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
    reels: [reelRef("ishwan-projects", "DeqYa-8z8Xx", { video: "/assets/brand-reels/ishwan-projects/DeqYa-8z8Xx.mp4" })],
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
    reels: [reelRef("prince-autocrafts", "DgSP-s_P55c", { video: "/assets/brand-reels/prince-autocrafts/DgSP-s_P55c.mp4" })],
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
    reels: [reelRef("aqua-me", "DgxGB9MS2UO", { video: true })],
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
    reels: [reelRef("laggam-by-abhiram", "DgP9J64ThL_", { video: true })],
  },
];
