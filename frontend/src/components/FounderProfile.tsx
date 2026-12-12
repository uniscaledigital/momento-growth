import { InstagramIcon } from "./Icons";
import "./FounderProfile.css";

const founderInstagramUrl = "https://www.instagram.com/___sathwik_varma?jplx=OGFyd21kaHY5Mzd3";

const highlights = [
  ["8+ Years", "Experience"],
  ["20+ Brands", "India · US · UK"],
  ["30+ Influencers", "Handled"],
  ["700K+", "Audience"],
];

export default function FounderProfile() {
  return (
    <section className="founder-profile" id="founder" aria-labelledby="founder-name">
      <div className="founder-profile__layout">
        <figure className="founder-profile__portrait scroll-reveal">
          <div className="founder-profile__frame">
            <img src="/assets/img/founder-sathwik-varma.png" alt="Sathwik Varma" loading="lazy" decoding="async" />
          </div>
          <figcaption>
            <span>Founder &amp; CEO</span>
            <img src="/assets/img/founder-signature.png" alt="Sathwik Varma signature" width="190" height="48" loading="lazy" />
          </figcaption>
        </figure>
        <div className="founder-profile__copy scroll-reveal">
          <p className="founder-profile__label"><span>03 ·</span> Founder Profile</p>
          <h2 id="founder-name">Sathwik Varma</h2>
          <p className="founder-profile__role">Founder &amp; CEO, Momento Growth</p>
          <p>8+ Years · India | US | UK</p>
          <blockquote>“Turning attention into undeniable brand authority.”</blockquote>
          <p>8+ years scaling global brands and creator accounts. Managing strategy for 20+ businesses across India, the US, and the UK, alongside 30+ top influencers and 700K+ organic followers.</p>
          <ul className="founder-profile__stats">
            {highlights.map(([value, label]) => (
              <li key={value}><strong>{value}</strong><small>{label}</small></li>
            ))}
          </ul>
          <div className="founder-profile__links">
            <a className="founder-profile__contact" href="#contact">Let’s Work Together <span aria-hidden="true">↗</span></a>
            <a className="founder-profile__icon" href={founderInstagramUrl} aria-label="Sathwik Varma on Instagram"><InstagramIcon size={18} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
