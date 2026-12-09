import { BRAND } from "@/data/brandConfig";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export default function WhatsAppFab() {
  return (
    <div className="fab-stack" aria-label="Quick contact actions">
      <a
        className="fab-pill fab-pill--ig"
        href={BRAND.instagramUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Follow Momento Growth on Instagram @momento_growth"
      >
        <InstagramIcon size={16} />
        <span>Instagram</span>
      </a>
      <a
        className="fab-pill fab-pill--call"
        href={BRAND.phoneHref}
        aria-label={`Call Us at ${BRAND.phoneDisplay}`}
      >
        <PhoneIcon size={16} />
        <span>Call Us</span>
      </a>
      <a
        className="fab-pill fab-pill--wa"
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Chat on WhatsApp ${BRAND.whatsappDisplay}`}
      >
        <WhatsAppIcon size={17} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
