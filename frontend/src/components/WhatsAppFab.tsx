import { BRAND } from "@/data/brandConfig";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export default function WhatsAppFab({ placement = "site" }: { placement?: "site" | "hero" | "desktop" }) {
  return (
    <div className={`fab-stack fab-stack--${placement}`} role="group" aria-label="Quick contact actions">
      <a
        className="fab-button"
        href={BRAND.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Momento Growth on Instagram @momento_growth"
      >
        <InstagramIcon size={22} />
      </a>
      <a
        className="fab-button"
        href={BRAND.phoneHref}
        aria-label={`Call Us at ${BRAND.phoneDisplay}`}
      >
        <PhoneIcon size={22} />
      </a>
      <a
        className="fab-button"
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp ${BRAND.whatsappDisplay}`}
      >
        <WhatsAppIcon size={22} />
      </a>
    </div>
  );
}
