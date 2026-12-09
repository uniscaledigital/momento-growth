import { useState } from "react";
import { BRAND } from "@/data/brandConfig";

type BrandLogoVariant = "nav" | "footer" | "preloader" | "drawer";

export default function BrandLogo({
  darkText = false,
  footer = false,
  onLight = false,
  variant,
}: {
  darkText?: boolean;
  footer?: boolean;
  onLight?: boolean;
  variant?: BrandLogoVariant;
}) {
  const [src, setSrc] = useState<string>(BRAND.logoSrc);
  const resolvedVariant: BrandLogoVariant = variant ?? (footer ? "footer" : "nav");
  const useDarkContainer = onLight || darkText;
  const isFallbackJpg = src === BRAND.logoFallbackSrc;

  return (
    <span
      className={`brand-logo brand-logo--${resolvedVariant} ${useDarkContainer ? "brand-logo--on-light" : ""}`}
    >
      <img
        src={src}
        alt={BRAND.name}
        className={`brand-logo-img ${isFallbackJpg ? "brand-logo-img--blend" : ""}`}
        decoding="async"
        onError={() => {
          if (src !== BRAND.logoFallbackSrc) {
            setSrc(BRAND.logoFallbackSrc);
          }
        }}
      />
    </span>
  );
}
